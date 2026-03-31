import { useState, useEffect } from "react"
import "./style.css"
import { getScraperForUrl } from "./lib/scraper-factory"
import { scanReviews, checkHealth, fetchTruthSummary } from "./lib/api"
import type { TrustResult, StrictnessLevel } from "./lib/types"

function Popup() {
  const [status, setStatus] = useState<"idle" | "scanning" | "done" | "error">("idle")
  const [backendOnline, setBackendOnline] = useState(false)
  const [currentSite, setCurrentSite] = useState("")
  const [scanResults, setScanResults] = useState<TrustResult[]>([])
  const [progress, setProgress] = useState("")
  const [error, setError] = useState("")
  const [fadeEnabled, setFadeEnabled] = useState(true)
  const [truthSummary, setTruthSummary] = useState("")
  const [summaryLoading, setSummaryLoading] = useState(false)
  const [strictness, setStrictness] = useState<StrictnessLevel>("normal")

  useEffect(() => {
    // Check backend health and current tab
    checkHealth().then(setBackendOnline)
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]?.url) {
        const url = new URL(tabs[0].url)
        setCurrentSite(url.hostname)
      }
    })
    // Load preferences
    chrome.storage?.local?.get(["fadeMode", "strictnessLevel"], (result) => {
      setFadeEnabled(result.fadeMode !== false)
      setStrictness(result.strictnessLevel || "normal")
    })
  }, [])

  const toggleFadeMode = () => {
    const newVal = !fadeEnabled
    setFadeEnabled(newVal)
    chrome.storage?.local?.set({ fadeMode: newVal })
  }

  const handleStrictnessChange = (level: StrictnessLevel) => {
    setStrictness(level)
    chrome.storage?.local?.set({ strictnessLevel: level })
  }

  const handleScan = async () => {
    setStatus("scanning")
    setError("")
    setScanResults([])
    setTruthSummary("")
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

      const { reviews, productInfo } = scraperOutput as { reviews: any[]; productInfo: any }
      if (!reviews || reviews.length === 0) {
        throw new Error("No reviews found on this page")
      }

      setProgress(`Analyzing ${reviews.length} reviews with AI (${strictness} mode)...`)

      // Send to backend for ML analysis — pass strictness
      const response = await scanReviews(
        productInfo.name,
        productInfo.platform,
        productInfo.url,
        reviews as any,
        strictness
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

      // Fetch and inject truth summary
      if (response.product_id) {
        setSummaryLoading(true)
        try {
          const summaryData = await fetchTruthSummary(response.product_id)
          setTruthSummary(summaryData.summary)
          
          // Inject summary into the page
          await chrome.tabs.sendMessage(tab.id, {
            type: "INJECT_TRUTH_SUMMARY",
            data: summaryData,
          })
        } catch (err) {
          console.error("Truth summary failed:", err)
        } finally {
          setSummaryLoading(false)
        }
      }
    } catch (err: any) {
      setError(err.message || "Scan failed")
      setStatus("error")
      setProgress("")
    }
  }

  const suspiciousCount = scanResults.filter((r) => r.is_suspicious).length
  const templateBots = scanResults.filter((r) => r.is_template_bot).length
  const burstFlagged = scanResults.filter((r) => r.is_burst_flagged).length
  const imgDupes = scanResults.filter((r) => r.image_duplicate_flag).length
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
            <p className="subtitle">AI-Powered Review Detection v3.0</p>
          </div>
        </div>
        <div className={`status-dot ${backendOnline ? "online" : "offline"}`} title={backendOnline ? "Backend Online" : "Backend Offline"} />
      </div>

      {/* Site Info */}
      <div className="site-info">
        <span className="site-label">Current Site:</span>
        <span className="site-name">{currentSite || "—"}</span>
      </div>

      {/* Strictness Selector (v3.0) */}
      <div className="strictness-selector">
        <span className="strictness-label">Strictness:</span>
        <div className="strictness-options">
          {(["lenient", "normal", "strict"] as StrictnessLevel[]).map((level) => (
            <button
              key={level}
              className={`strictness-btn ${strictness === level ? `active ${level}` : ""}`}
              onClick={() => handleStrictnessChange(level)}
            >
              {level === "lenient" && "🟢"}
              {level === "normal" && "🟡"}
              {level === "strict" && "🔴"}
              {" "}{level.charAt(0).toUpperCase() + level.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Controls Row */}
      <div className="controls-row">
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

        {/* Fade Mode Toggle */}
        <label className="fade-toggle" title="Visual Fade Mode: dims suspicious reviews on the page">
          <input
            type="checkbox"
            checked={fadeEnabled}
            onChange={toggleFadeMode}
          />
          <span className="fade-toggle-slider"></span>
          <span className="fade-toggle-label">Fade</span>
        </label>
      </div>

      {/* Auto-scan indicator */}
      <div className="auto-scan-note">
        ⚡ Auto-scan enabled — new reviews detected automatically
      </div>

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

          {/* v2.0+ Detection tags */}
          {(templateBots > 0 || burstFlagged > 0 || imgDupes > 0) && (
            <div className="detection-tags">
              {templateBots > 0 && (
                <span className="tag tag-amber">🔄 {templateBots} Template Bots</span>
              )}
              {burstFlagged > 0 && (
                <span className="tag tag-purple">⚡ {burstFlagged} Burst Flagged</span>
              )}
              {imgDupes > 0 && (
                <span className="tag tag-orange">📷 {imgDupes} Image Dupes</span>
              )}
            </div>
          )}

          {/* Truth Summary */}
          {summaryLoading && (
            <div className="truth-summary loading">
              <span className="spinner" /> Generating AI summary...
            </div>
          )}
          {truthSummary && !summaryLoading && (
            <div className="truth-summary">
              <div className="truth-header">🛡️ AI Truth Summary</div>
              <p className="truth-text">{truthSummary}</p>
            </div>
          )}

          {/* Mini results list */}
          <div className="results-list">
            {scanResults.slice(0, 5).map((r, i) => (
              <div key={i} className={`result-item ${r.is_suspicious ? "sus" : "gen"}`}>
                <span className="result-author">
                  {r.author}
                  {r.is_template_bot && <span className="mini-tag amber">BOT</span>}
                  {r.is_burst_flagged && <span className="mini-tag purple">BURST</span>}
                  {r.image_duplicate_flag && <span className="mini-tag orange">IMG</span>}
                </span>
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
        <span>v3.0 • Ensemble AI • {strictness.toUpperCase()} mode • Auto-scan enabled</span>
      </div>
    </div>
  )
}

/**
 * This function runs in the PAGE context (via chrome.scripting.executeScript).
 * It performs the actual DOM scraping.
 *
 * v3.0 CONSOLIDATED: Uses the exact same multi-tier selector cascades as
 * the Strategy pattern scrapers in lib/scrapers/*.ts.  Previously this
 * function duplicated (and drifted from) those selectors — causing broken
 * Flipkart / Myntra / Meesho scraping.
 */
function scrapeCurrentPage() {
  const url = window.location.href

  // ── Platform detection ────────────────────────────────────────────────────
  let platform = ""
  let productName = ""

  if (/amazon\.(com|in|co\.uk|de|fr|ca|co\.jp)/.test(url)) {
    platform = "amazon"
    productName =
      document.querySelector("#productTitle")?.textContent?.trim() ||
      document.querySelector(".product-title-word-break")?.textContent?.trim() ||
      document.title.split(":")[0].trim()
  } else if (/flipkart\.com/.test(url)) {
    platform = "flipkart"
    productName =
      document.querySelector("h1 span[class]")?.textContent?.trim() ||
      document.querySelector('[class*="VU-ZEz"]')?.textContent?.trim() ||
      document.querySelector('[class*="B_NuCI"]')?.textContent?.trim() ||
      document.querySelector("h1")?.textContent?.trim() ||
      document.title.split("-")[0].trim()
  } else if (/myntra\.com/.test(url)) {
    platform = "myntra"
    productName =
      document.querySelector(".pdp-name")?.textContent?.trim() ||
      document.querySelector("h1.pdp-title")?.textContent?.trim() ||
      document.querySelector('[class*="pdp-name"]')?.textContent?.trim() ||
      document.querySelector("h1")?.textContent?.trim() ||
      document.title.split("-")[0].trim()
  } else if (/meesho\.com/.test(url)) {
    platform = "meesho"
    productName =
      document.querySelector('[class*="ProductDescription"] h1')?.textContent?.trim() ||
      document.querySelector('[class*="product-title"]')?.textContent?.trim() ||
      document.querySelector("h1 span")?.textContent?.trim() ||
      document.querySelector("h1")?.textContent?.trim() ||
      document.title.split("-")[0].trim()
  } else {
    return { error: "Unsupported site. Works on Amazon, Flipkart, Myntra, and Meesho." }
  }

  const reviews: any[] = []

  // ── Shared helpers ────────────────────────────────────────────────────────

  /** Extract non-avatar/icon image URLs from a container. */
  function extractImageUrls(container: Element): string[] {
    const urls: string[] = []
    container.querySelectorAll("img").forEach((img) => {
      const src = (img as HTMLImageElement).src || (img as HTMLImageElement).dataset?.src
      if (
        src && !src.includes("avatar") && !src.includes("icon") &&
        !src.includes("profile") && !src.includes("sprite") &&
        !src.includes("star") && !src.includes("logo")
      ) urls.push(src)
    })
    return urls
  }

  /** Find a numeric rating (1-5) in an element's small children. */
  function findNumericRating(el: Element): number | null {
    for (const c of el.querySelectorAll("span, div")) {
      const t = c.textContent?.trim() || ""
      if (/^[1-5](\.\d)?$/.test(t) && c.children.length <= 1) return parseFloat(t)
    }
    return null
  }

  /** Extract longest meaningful text block from an element. */
  function extractLongestText(el: Element, minLen = 15): string {
    return Array.from(el.querySelectorAll("div, p, span"))
      .filter((e) => e.children.length < 3)
      .map((e) => e.textContent?.trim() || "")
      .filter((t) => t.length > minLen && t.length < 3000)
      .sort((a, b) => b.length - a.length)[0] || ""
  }

  /** Count filled star SVGs/icons to infer rating. */
  function countFilledStars(el: Element): number | null {
    const stars = el.querySelectorAll(
      '[class*="star"][class*="filled"], [class*="Star"][class*="active"],' +
      'svg[fill="currentColor"], [class*="star"][class*="full"]'
    )
    return stars.length > 0 && stars.length <= 5 ? stars.length : null
  }

  /**
   * Structural heuristic: check if a div looks like a review card.
   * Used by Flipkart / Myntra / Meesho when class selectors fail.
   */
  function isReviewCard(el: Element, ratingSelectors: string[]): boolean {
    const text = el.textContent?.trim() || ""
    if (text.length < 20 || text.length > 8000) return false
    if (el.children.length < 2 || el.children.length > 20) return false
    const hasRating = ratingSelectors.some((s) => !!el.querySelector(s)) || findNumericRating(el) !== null
    const hasText = Array.from(el.querySelectorAll("div, p, span"))
      .some((c) => { const t = c.textContent?.trim() || ""; return t.length > 20 && t.length < 3000 && c.children.length < 3 })
    return hasRating && hasText
  }

  /** Find a section heading matching a pattern (e.g. "Ratings & Reviews"). */
  function findSectionByHeading(pattern: RegExp, tags = "h1, h2, h3, div[class] > span"): Element | null {
    for (const h of document.querySelectorAll(tags)) {
      if (pattern.test(h.textContent?.trim() || "")) {
        let parent = h.closest("div[class]")?.parentElement || h.parentElement
        // Walk up until we find a container with multiple children
        for (let i = 0; i < 3 && parent; i++) {
          if (parent.children.length > 3) return parent
          parent = parent.parentElement
        }
        return h.parentElement
      }
    }
    return null
  }

  /** Remove ancestor duplicates from a candidate list. */
  function dedupeAncestors(candidates: Element[]): Element[] {
    return candidates.filter((c) => !candidates.some((other) => c !== other && c.contains(other)))
  }

  // ── AMAZON ────────────────────────────────────────────────────────────────
  if (platform === "amazon") {
    document.querySelectorAll('[data-hook="review"]').forEach((el, i) => {
      const id = `te-review-${i}-${Date.now()}`
      el.setAttribute("data-trust-engine-id", id)
      const text = el.querySelector('[data-hook="review-body"]')?.textContent?.trim() || ""
      const author = el.querySelector(".a-profile-name")?.textContent?.trim() || "Anonymous"
      const starsText = el.querySelector('[data-hook="review-star-rating"], [data-hook="cmps-review-star-rating"]')?.textContent || "3"
      const starRating = parseFloat(starsText.match(/[\d.]+/)?.[0] || "3")
      const isVerified = !!el.querySelector('[data-hook="avp-badge"], .a-color-state')?.textContent?.toLowerCase().includes("verified")
      const imageUrls = extractImageUrls(el)
      if (text) reviews.push({ text, author, starRating, isVerified, elementId: id, imageUrls })
    })
  }

  // ── FLIPKART (mirrors lib/scrapers/flipkart.ts) ──────────────────────────
  else if (platform === "flipkart") {
    const FK_CARD_SELECTORS = [
      '[data-testid="review-container"]',
      'div[class*="EPCmJX"]', 'div[class*="EKFha-"]', 'div[class*="_27M-vq"]',
    ]
    const FK_TEXT_SELECTORS = [
      '[class*="ZmyHeo"]', 'div[class*="t-ZTKy"]', '[class*="qwjRop"]',
      '[class*="_6K-7Co"]', 'div[class=""]',
    ]
    const FK_RATING_SELECTORS = [
      '[class*="XQDdHH"]', '[class*="_3LWZlK"]',
      'div[class*="Gc-"] span', '[class*="hGSR34"]',
    ]
    const FK_AUTHOR_SELECTORS = [
      '[class*="_2sc7ZR"]', 'p[class*="_2sc7ZR"]', '[class*="_2NsLpG"]',
    ]

    let reviewEls: Element[] = []
    // Strategy 1: known selectors
    for (const sel of FK_CARD_SELECTORS) {
      const els = document.querySelectorAll(sel)
      if (els.length > 0) { reviewEls = Array.from(els); break }
    }
    // Strategy 2: heading landmark
    if (reviewEls.length === 0) {
      const section = findSectionByHeading(/ratings?\s*[&]\s*reviews?/i)
      if (section) {
        reviewEls = Array.from(section.querySelectorAll(":scope > div"))
          .filter((el) => isReviewCard(el, FK_RATING_SELECTORS))
        if (reviewEls.length === 0) {
          reviewEls = Array.from(section.querySelectorAll(":scope > div > div"))
            .filter((el) => isReviewCard(el, FK_RATING_SELECTORS))
        }
      }
    }
    // Strategy 3: DOM-wide structural heuristic
    if (reviewEls.length === 0) {
      const candidates: Element[] = []
      document.querySelectorAll("div[class]").forEach((div) => {
        if (isReviewCard(div, FK_RATING_SELECTORS)) candidates.push(div)
      })
      reviewEls = dedupeAncestors(candidates)
    }

    reviewEls.forEach((el, i) => {
      const id = `te-review-${i}-${Date.now()}`
      el.setAttribute("data-trust-engine-id", id)

      // Text
      let text = ""
      for (const sel of FK_TEXT_SELECTORS) {
        const t = el.querySelector(sel)?.textContent?.trim()
        if (t && t.length > 10) { text = t; break }
      }
      if (!text) text = extractLongestText(el, 20)

      // Rating
      let starRating = 3
      for (const sel of FK_RATING_SELECTORS) {
        const rt = el.querySelector(sel)?.textContent?.trim()
        if (rt && /^\d/.test(rt)) { starRating = parseFloat(rt); break }
      }
      if (starRating === 3) starRating = findNumericRating(el) ?? 3

      // Author
      let author = "Anonymous"
      for (const sel of FK_AUTHOR_SELECTORS) {
        const at = el.querySelector(sel)?.textContent?.trim()
        if (at && at.length < 60 && !/^\d/.test(at)) { author = at; break }
      }
      if (author === "Anonymous") {
        for (const s of el.querySelectorAll("p, span")) {
          const t = s.textContent?.trim() || ""
          if (t.length > 2 && t.length < 40 && !/^\d/.test(t) &&
              !/^(READ|Helpful|Report|Yes|No|ago|day|month)/i.test(t) &&
              (s.parentElement?.textContent?.trim() || "").length < 80) {
            author = t; break
          }
        }
      }

      const isVerified = !!el.querySelector('[class*="o9Xx3p"], [class*="certified"], [class*="Certified"], [class*="Verified"]')
      const imageUrls = extractImageUrls(el)
      if (text) reviews.push({ text, author, starRating, isVerified, elementId: id, imageUrls })
    })
  }

  // ── MYNTRA (mirrors lib/scrapers/myntra.ts) ───────────────────────────────
  else if (platform === "myntra") {
    const MY_CARD_SELECTORS = [
      ".user-review", ".detailed-reviews-userReview",
      '[class*="userReview"]', '[class*="reviewDetails"]',
      '[class*="review-details"]', '[class*="ReviewCard"]',
    ]
    const MY_TEXT_SELECTORS = [
      ".user-review-body", ".user-review-reviewTextWrapper",
      '[class*="reviewText"]', '[class*="review-body"]', '[class*="reviewBody"]',
    ]
    const MY_RATING_SELECTORS = [
      ".user-review-starRating", '[class*="starRating"]',
      '[class*="star-rating"]', '[class*="ratingStar"]',
      '[class*="ratingCount"]',
    ]
    const MY_AUTHOR_SELECTORS = [
      ".user-review-left .user-review-userInfo",
      '[class*="userName"]', '[class*="user-name"]',
      '[class*="reviewerName"]', '[class*="userInfo"]',
    ]

    let reviewEls: Element[] = []
    for (const sel of MY_CARD_SELECTORS) {
      const els = document.querySelectorAll(sel)
      if (els.length > 0) { reviewEls = Array.from(els); break }
    }
    // Structural fallback: find review section heading
    if (reviewEls.length === 0) {
      const section = findSectionByHeading(/customer\s*reviews?|ratings?\s*[&]\s*reviews?/i, "h2, h3, div[class*='detailed-reviews']") ||
        document.querySelector(".detailed-reviews") ||
        document.querySelector('[class*="detailed-reviews"]')
      if (section) {
        const candidates: Element[] = []
        section.querySelectorAll("div").forEach((div) => {
          const hasRating = MY_RATING_SELECTORS.some((s) => !!div.querySelector(s))
          const hasText = !!div.querySelector('[class*="reviewText"], [class*="review-body"], [class*="reviewBody"], p')
          if (hasRating && hasText && div.children.length >= 2 && div.children.length <= 20)
            candidates.push(div)
        })
        reviewEls = dedupeAncestors(candidates)
      }
    }
    // Broadest structural heuristic
    if (reviewEls.length === 0) {
      const candidates: Element[] = []
      document.querySelectorAll("div").forEach((div) => {
        const hasRating = MY_RATING_SELECTORS.some((s) => !!div.querySelector(s))
        const text = div.textContent?.trim() || ""
        if (hasRating && text.length > 30 && text.length < 5000 && div.children.length >= 2 && div.children.length <= 20)
          candidates.push(div)
      })
      reviewEls = dedupeAncestors(candidates)
    }

    reviewEls.forEach((el, i) => {
      const id = `te-review-${i}-${Date.now()}`
      el.setAttribute("data-trust-engine-id", id)
      let text = ""
      for (const sel of MY_TEXT_SELECTORS) {
        const t = el.querySelector(sel)?.textContent?.trim()
        if (t && t.length > 5) { text = t; break }
      }
      if (!text) text = extractLongestText(el)

      let starRating = 3
      for (const sel of MY_RATING_SELECTORS) {
        const rt = el.querySelector(sel)?.textContent?.trim()
        if (rt && /[\d.]/.test(rt)) {
          const p = parseFloat(rt.match(/[\d.]+/)?.[0] || "3")
          if (p >= 1 && p <= 5) { starRating = p; break }
        }
      }

      let author = "Anonymous"
      for (const sel of MY_AUTHOR_SELECTORS) {
        const at = el.querySelector(sel)?.textContent?.trim()
        if (at && at.length < 60) { author = at; break }
      }

      const imageUrls = extractImageUrls(el)
      if (text) reviews.push({ text, author, starRating, isVerified: false, elementId: id, imageUrls })
    })
  }

  // ── MEESHO (mirrors lib/scrapers/meesho.ts) ───────────────────────────────
  else if (platform === "meesho") {
    const ME_CARD_SELECTORS = [
      '[class*="ReviewCard"]', '[class*="review-card"]',
      '[class*="ProductReview"] > div', '[class*="reviewContent"]',
      '[class*="ReviewList"] > div',
    ]
    const ME_TEXT_SELECTORS = [
      '[class*="ReviewText"]', '[class*="review-text"]',
      '[class*="Comment"]', '[class*="comment"]',
      '[class*="reviewContent"] p', 'p[class*="Text"]',
    ]
    const ME_RATING_SELECTORS = [
      '[class*="RatingCount"]', '[class*="star-rating"]',
      '[class*="StarRating"]', '[class*="Badge"]',
      '[class*="rating"] span:first-child',
    ]
    const ME_RATING_STRUCTURAL = [
      '[class*="star"]', '[class*="Star"]', '[class*="rating"]',
      '[class*="Rating"]', '[class*="Badge"]',
    ]
    const ME_AUTHOR_SELECTORS = [
      '[class*="ReviewerName"]', '[class*="reviewer-name"]',
      '[class*="userName"]', '[class*="UserName"]',
      '[class*="Name"]', '[class*="name"]',
    ]

    let reviewEls: Element[] = []
    for (const sel of ME_CARD_SELECTORS) {
      const els = document.querySelectorAll(sel)
      if (els.length > 0) {
        reviewEls = Array.from(els).filter((el) => {
          const t = el.textContent?.trim() || ""
          return t.length > 10 && el.children.length >= 2
        })
        if (reviewEls.length > 0) break
      }
    }
    // Structural fallback: find "Product Reviews" heading
    if (reviewEls.length === 0) {
      const section = findSectionByHeading(/^product\s*reviews?$|^customer\s*reviews?$/i, "h2, h3, p, span, div")
      if (section) {
        reviewEls = Array.from(section.querySelectorAll(":scope > div"))
          .filter((el) => isReviewCard(el, ME_RATING_STRUCTURAL))
        if (reviewEls.length === 0) {
          reviewEls = Array.from(section.querySelectorAll(":scope > div > div"))
            .filter((el) => isReviewCard(el, ME_RATING_STRUCTURAL))
        }
      }
    }
    // DOM-wide structural heuristic
    if (reviewEls.length === 0) {
      const candidates: Element[] = []
      document.querySelectorAll("div[class]").forEach((div) => {
        if (isReviewCard(div, ME_RATING_STRUCTURAL)) candidates.push(div)
      })
      reviewEls = dedupeAncestors(candidates)
    }

    reviewEls.forEach((el, i) => {
      const id = `te-review-${i}-${Date.now()}`
      el.setAttribute("data-trust-engine-id", id)

      // Text
      let text = ""
      for (const sel of ME_TEXT_SELECTORS) {
        const t = el.querySelector(sel)?.textContent?.trim()
        if (t && t.length > 5) { text = t; break }
      }
      if (!text) text = extractLongestText(el, 10)

      // Rating
      let starRating = 3
      for (const sel of ME_RATING_SELECTORS) {
        const rt = el.querySelector(sel)?.textContent?.trim()
        if (rt && /^\d/.test(rt)) {
          const p = parseFloat(rt)
          if (p >= 1 && p <= 5) { starRating = p; break }
        }
      }
      if (starRating === 3) starRating = findNumericRating(el) ?? 3
      if (starRating === 3) starRating = countFilledStars(el) ?? 3

      // Author
      let author = "Anonymous"
      for (const sel of ME_AUTHOR_SELECTORS) {
        const at = el.querySelector(sel)?.textContent?.trim()
        if (at && at.length > 1 && at.length < 50 &&
            !/^\d/.test(at) && !/^(Helpful|Report|Product)/i.test(at)) {
          author = at; break
        }
      }

      const imageUrls = extractImageUrls(el)
      if (text) reviews.push({ text, author, starRating, isVerified: false, elementId: id, imageUrls })
    })
  }

  return {
    reviews,
    productInfo: { name: productName, platform, url: window.location.href.split("?")[0] },
  }
}

export default Popup
