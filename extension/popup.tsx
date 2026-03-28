import { useState, useEffect } from "react"
import "./style.css"
import { getScraperForUrl } from "./lib/scraper-factory"
import { scanReviews, checkHealth } from "./lib/api"
import type { TrustResult } from "./lib/types"

function Popup() {
  const [status, setStatus] = useState<"idle" | "scanning" | "done" | "error">("idle")
  const [backendOnline, setBackendOnline] = useState(false)
  const [currentSite, setCurrentSite] = useState("")
  const [scanResults, setScanResults] = useState<TrustResult[]>([])
  const [progress, setProgress] = useState("")
  const [error, setError] = useState("")

  useEffect(() => {
    // Check backend health and current tab
    checkHealth().then(setBackendOnline)
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]?.url) {
        const url = new URL(tabs[0].url)
        setCurrentSite(url.hostname)
      }
    })
  }, [])

  const handleScan = async () => {
    setStatus("scanning")
    setError("")
    setScanResults([])
    setProgress("Initializing scan...")

    try {
      // Get current tab
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })
      if (!tab?.id || !tab?.url) {
        throw new Error("No active tab found")
      }

      setProgress("Scraping reviews from page...")

      // Inject and execute scraper in the page context
      const results = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: scrapeCurrentPage,
      })

      const scraperOutput = results?.[0]?.result
      if (!scraperOutput || scraperOutput.error) {
        throw new Error(scraperOutput?.error || "Scraping failed — unsupported site")
      }

      const { reviews, productInfo } = scraperOutput
      if (reviews.length === 0) {
        throw new Error("No reviews found on this page")
      }

      setProgress(`Analyzing ${reviews.length} reviews with AI...`)

      // Send to backend for ML analysis
      const response = await scanReviews(
        productInfo.name,
        productInfo.platform,
        productInfo.url,
        reviews
      )

      setScanResults(response.results)
      setStatus("done")
      setProgress("")

      // Send results back to content script for badge injection
      await chrome.tabs.sendMessage(tab.id, {
        type: "INJECT_BADGES",
        results: response.results,
        reviews: reviews,
      })
    } catch (err: any) {
      setError(err.message || "Scan failed")
      setStatus("error")
      setProgress("")
    }
  }

  const suspiciousCount = scanResults.filter((r) => r.is_suspicious).length
  const avgTrust = scanResults.length
    ? (scanResults.reduce((sum, r) => sum + r.trust_score, 0) / scanResults.length)
    : 0

  return (
    <div className="popup-container">
      {/* Header */}
      <div className="header">
        <div className="logo">
          <div className="shield-icon">🛡️</div>
          <div>
            <h1>The Trust Engine</h1>
            <p className="subtitle">AI-Powered Review Detection</p>
          </div>
        </div>
        <div className={`status-dot ${backendOnline ? "online" : "offline"}`} title={backendOnline ? "Backend Online" : "Backend Offline"} />
      </div>

      {/* Site Info */}
      <div className="site-info">
        <span className="site-label">Current Site:</span>
        <span className="site-name">{currentSite || "—"}</span>
      </div>

      {/* Scan Button */}
      <button
        className={`scan-button ${status === "scanning" ? "scanning" : ""}`}
        onClick={handleScan}
        disabled={status === "scanning" || !backendOnline}
      >
        {status === "scanning" ? (
          <>
            <span className="spinner" />
            Scanning...
          </>
        ) : (
          <>🔍 Start Scan</>
        )}
      </button>

      {/* Progress */}
      {progress && <div className="progress-text">{progress}</div>}

      {/* Error */}
      {error && <div className="error-box">⚠️ {error}</div>}

      {/* Results Summary */}
      {status === "done" && scanResults.length > 0 && (
        <div className="results-summary">
          <div className="metric-row">
            <div className="metric">
              <span className="metric-value">{scanResults.length}</span>
              <span className="metric-label">Reviews</span>
            </div>
            <div className="metric suspicious">
              <span className="metric-value">{suspiciousCount}</span>
              <span className="metric-label">Suspicious</span>
            </div>
            <div className="metric">
              <span className="metric-value">{(avgTrust * 100).toFixed(0)}%</span>
              <span className="metric-label">Avg Trust</span>
            </div>
          </div>

          {/* Mini results list */}
          <div className="results-list">
            {scanResults.slice(0, 5).map((r, i) => (
              <div key={i} className={`result-item ${r.is_suspicious ? "sus" : "gen"}`}>
                <span className="result-author">{r.author}</span>
                <span className={`result-badge ${r.is_suspicious ? "badge-red" : "badge-green"}`}>
                  {r.is_suspicious ? "⚠️" : "✓"} {(r.trust_score * 100).toFixed(0)}%
                </span>
              </div>
            ))}
            {scanResults.length > 5 && (
              <div className="results-more">+{scanResults.length - 5} more results</div>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="footer">
        <span>Badges injected on page • Check dashboard for details</span>
      </div>
    </div>
  )
}

/**
 * This function runs in the PAGE context (via chrome.scripting.executeScript).
 * It performs the actual DOM scraping.
 */
function scrapeCurrentPage() {
  const url = window.location.href

  // Detect platform
  let platform: string = ""
  let productName: string = ""

  if (/amazon\.(com|in|co\.uk)/.test(url)) {
    platform = "amazon"
    productName =
      document.querySelector("#productTitle")?.textContent?.trim() ||
      document.title.split(":")[0].trim()
  } else if (/flipkart\.com/.test(url)) {
    platform = "flipkart"
    productName =
      document.querySelector(".VU-ZEz")?.textContent?.trim() ||
      document.querySelector("h1 span")?.textContent?.trim() ||
      document.title.split("-")[0].trim()
  } else if (/myntra\.com/.test(url)) {
    platform = "myntra"
    productName =
      document.querySelector(".pdp-name")?.textContent?.trim() ||
      document.title.split("-")[0].trim()
  } else {
    return { error: "Unsupported site. Works on Amazon, Flipkart, and Myntra." }
  }

  const reviews: any[] = []

  if (platform === "amazon") {
    document.querySelectorAll('[data-hook="review"]').forEach((el, i) => {
      const id = `te-review-${i}-${Date.now()}`
      el.setAttribute("data-trust-engine-id", id)
      const text = el.querySelector('[data-hook="review-body"]')?.textContent?.trim() || ""
      const author = el.querySelector(".a-profile-name")?.textContent?.trim() || "Anonymous"
      const starsText = el.querySelector('[data-hook="review-star-rating"], [data-hook="cmps-review-star-rating"]')?.textContent || "3"
      const starRating = parseFloat(starsText.match(/[\d.]+/)?.[0] || "3")
      const isVerified = !!el.querySelector('[data-hook="avp-badge"]')?.textContent?.toLowerCase().includes("verified")
      if (text) reviews.push({ text, author, starRating, isVerified, elementId: id })
    })
  } else if (platform === "flipkart") {
    const containers = document.querySelectorAll(".col.EPCmJX, div.EKFha-, .col._2wzgFH")
    const els = containers.length > 0 ? containers : document.querySelectorAll('[class*="review"]')
    els.forEach((el, i) => {
      const id = `te-review-${i}-${Date.now()}`
      el.setAttribute("data-trust-engine-id", id)
      let text = ""
      for (const sel of [".ZmyHeo", "div.t-ZTKy", ".qwjRop"]) {
        text = el.querySelector(sel)?.textContent?.trim() || ""
        if (text) break
      }
      const ratingEl = el.querySelector("._3LWZlK, .XQDdHH")
      const starRating = parseFloat(ratingEl?.textContent?.trim() || "3")
      const author = el.querySelector("._2sc7ZR, p._2sc7ZR")?.textContent?.trim() || "Anonymous"
      const isVerified = !!el.querySelector(".o9Xx3p")
      if (text) reviews.push({ text, author, starRating, isVerified, elementId: id })
    })
  } else if (platform === "myntra") {
    document.querySelectorAll(".user-review, .detailed-reviews-userReview").forEach((el, i) => {
      const id = `te-review-${i}-${Date.now()}`
      el.setAttribute("data-trust-engine-id", id)
      const text = el.querySelector(".user-review-body, [class*='reviewText']")?.textContent?.trim() || ""
      const ratingText = el.querySelector(".user-review-starRating")?.textContent?.trim() || "3"
      const starRating = parseFloat(ratingText.match(/[\d.]+/)?.[0] || "3")
      const author = el.querySelector("[class*='userName']")?.textContent?.trim() || "Anonymous"
      if (text) reviews.push({ text, author, starRating, isVerified: false, elementId: id })
    })
  }

  return {
    reviews,
    productInfo: { name: productName, platform, url: window.location.href.split("?")[0] },
  }
}

export default Popup
