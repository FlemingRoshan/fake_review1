import type { PlasmoCSConfig } from "plasmo"

export const config: PlasmoCSConfig = {
  matches: [
    "https://*.amazon.com/*",
    "https://*.amazon.in/*",
    "https://*.amazon.co.uk/*",
    "https://*.flipkart.com/*",
    "https://*.myntra.com/*",
    "https://*.meesho.com/*",
  ],
  run_at: "document_idle",
}

/**
 * Trust Badge Content Script v3.0
 * - Trust badges for genuine reviews
 * - "The Fade" visual mode for suspicious reviews
 * - SHAP explanation injection
 * - Truth Summary banner injection
 * - MutationObserver auto-scan on pagination / "Load More"
 * - Image duplicate badges
 * - SPA navigation detection via popstate
 */

interface BadgeData {
  elementId: string
  trust_score: number
  is_suspicious: boolean
  flag_reason: string
  detailed_reason: string
  review_id: string
  similarity_score: number
  is_template_bot: boolean
  is_burst_flagged: boolean
  model_confidence: number
  image_duplicate_flag?: boolean
}

interface TruthSummaryData {
  summary: string
  total_reviews: number
  genuine_count: number
  suspicious_count: number
}

let fadeMode = true // Default to enabled
let strictnessLevel: "lenient" | "normal" | "strict" = "normal"

// Track already-scanned elements to avoid duplicates
const scannedElementIds = new Set<string>()
let autoScanDebounceTimer: ReturnType<typeof setTimeout> | null = null
let mutationObserver: MutationObserver | null = null
let lastUrl = window.location.href

// Load preferences
chrome.storage?.local?.get(["fadeMode", "strictnessLevel"], (result) => {
  fadeMode = result.fadeMode !== false // Default true
  strictnessLevel = result.strictnessLevel || "normal"
})

// Listen for preference changes
chrome.storage?.onChanged?.addListener((changes) => {
  if (changes.fadeMode) {
    fadeMode = changes.fadeMode.newValue !== false
    // Re-apply all badges with new mode
    document.querySelectorAll("[data-trust-engine-id]").forEach((el) => {
      const htmlEl = el as HTMLElement
      if (fadeMode) {
        if (htmlEl.dataset.teSuspicious === "true") {
          htmlEl.style.opacity = "0.3"
        }
      } else {
        htmlEl.style.opacity = "1"
      }
    })
  }
  if (changes.strictnessLevel) {
    strictnessLevel = changes.strictnessLevel.newValue || "normal"
  }
})

// ─── Global Styles ──────────────────────────────────────────────────────────

function injectGlobalStyles() {
  if (document.getElementById("te-global-styles")) return

  const style = document.createElement("style")
  style.id = "te-global-styles"
  style.textContent = `
    @keyframes teBadgeFadeIn {
      from { opacity: 0; transform: translateX(-10px); }
      to { opacity: 1; transform: translateX(0); }
    }
    @keyframes tePulseGlow {
      0%, 100% { box-shadow: 0 0 4px rgba(0,255,136,0.2); }
      50% { box-shadow: 0 0 12px rgba(0,255,136,0.4); }
    }
    @keyframes teSummarySlide {
      from { opacity: 0; transform: translateY(-20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes teAutoScanPulse {
      0%, 100% { border-color: rgba(0,212,255,0.2); }
      50% { border-color: rgba(0,212,255,0.6); }
    }
    .te-fade-transition {
      transition: opacity 0.6s ease, max-height 0.4s ease, padding 0.4s ease;
    }
    .te-collapsed {
      max-height: 60px !important;
      overflow: hidden !important;
      position: relative;
    }
    .te-collapsed::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 30px;
      background: linear-gradient(transparent, rgba(20,20,30,0.8));
      pointer-events: none;
    }
    .te-auto-scanning {
      animation: teAutoScanPulse 1.5s ease-in-out infinite;
      border: 1px dashed rgba(0,212,255,0.3);
      border-radius: 4px;
    }
  `
  document.head.appendChild(style)
}

// ─── Message Listeners ────────────────────────────────────────────────────────

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "INJECT_BADGES") {
    injectGlobalStyles()
    const { results, reviews } = message

    results.forEach((result: any, index: number) => {
      const review = reviews[index]
      if (!review) return

      const targetEl = document.querySelector(
        `[data-trust-engine-id="${review.elementId}"]`
      ) as HTMLElement
      if (!targetEl) return

      // Track scanned element
      scannedElementIds.add(review.elementId)

      // Remove existing badge if re-scanning
      const existingBadge = targetEl.querySelector(".te-trust-badge")
      if (existingBadge) existingBadge.remove()
      const existingCollapse = targetEl.querySelector(".te-collapse-toggle")
      if (existingCollapse) existingCollapse.remove()

      // Create and inject badge
      const badge = createBadge({
        elementId: review.elementId,
        trust_score: result.trust_score,
        is_suspicious: result.is_suspicious,
        flag_reason: result.flag_reason,
        detailed_reason: result.detailed_reason || "",
        review_id: result.review_id,
        similarity_score: result.similarity_score || 0,
        is_template_bot: result.is_template_bot || false,
        is_burst_flagged: result.is_burst_flagged || false,
        model_confidence: result.model_confidence || 0,
        image_duplicate_flag: result.image_duplicate_flag || false,
      })

      targetEl.style.position = "relative"
      targetEl.classList.add("te-fade-transition")
      targetEl.dataset.teSuspicious = String(result.is_suspicious)
      targetEl.insertBefore(badge, targetEl.firstChild)

      // ── "The Fade" ── Visual Diff Mode for Suspicious Reviews
      if (result.is_suspicious && fadeMode) {
        targetEl.style.opacity = "0.3"
        targetEl.classList.add("te-collapsed")

        // Add collapse toggle
        const toggle = document.createElement("div")
        toggle.className = "te-collapse-toggle"
        toggle.style.cssText = `
          position: absolute;
          bottom: 4px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 100;
          background: rgba(255,51,102,0.9);
          color: #fff;
          padding: 4px 14px;
          border-radius: 12px;
          font-size: 11px;
          font-family: 'Inter', -apple-system, sans-serif;
          cursor: pointer;
          font-weight: 600;
          letter-spacing: 0.3px;
          backdrop-filter: blur(8px);
          transition: all 0.2s;
        `
        toggle.textContent = "⚠ Flagged — Show anyway"
        toggle.addEventListener("click", (e) => {
          e.stopPropagation()
          if (targetEl.style.opacity === "0.3") {
            targetEl.style.opacity = "1"
            targetEl.classList.remove("te-collapsed")
            toggle.textContent = "⚠ Collapse flagged review"
            toggle.style.background = "rgba(255,51,102,0.5)"
          } else {
            targetEl.style.opacity = "0.3"
            targetEl.classList.add("te-collapsed")
            toggle.textContent = "⚠ Flagged — Show anyway"
            toggle.style.background = "rgba(255,51,102,0.9)"
          }
        })
        targetEl.appendChild(toggle)
      } else if (!result.is_suspicious) {
        // Genuine review: subtle green glow
        targetEl.style.borderLeft = "3px solid #00ff88"
        targetEl.style.opacity = "1"
      }
    })

    sendResponse({ success: true, injected: results.length })
  }

  if (message.type === "INJECT_TRUTH_SUMMARY") {
    injectGlobalStyles()
    injectTruthSummary(message.data)
    sendResponse({ success: true })
  }

  // v3.0: Start/stop auto-scan observer
  if (message.type === "START_AUTO_SCAN") {
    startMutationObserver()
    sendResponse({ success: true })
  }

  if (message.type === "STOP_AUTO_SCAN") {
    stopMutationObserver()
    sendResponse({ success: true })
  }

  return true
})


// ─── Platform Detection Helpers ─────────────────────────────────────────────

/**
 * Detect current platform from URL.
 */
function detectPlatform(): { platform: string; productName: string } {
  const url = window.location.href

  if (/amazon\.(com|in|co\.uk)/.test(url)) {
    return {
      platform: "amazon",
      productName: document.querySelector("#productTitle")?.textContent?.trim() ||
        document.title.split(":")[0].trim(),
    }
  } else if (/flipkart\.com/.test(url)) {
    return {
      platform: "flipkart",
      productName:
        document.querySelector("h1 span[class]")?.textContent?.trim() ||
        document.querySelector('[class*="VU-ZEz"]')?.textContent?.trim() ||
        document.querySelector("h1")?.textContent?.trim() ||
        document.title.split("-")[0].trim(),
    }
  } else if (/myntra\.com/.test(url)) {
    return {
      platform: "myntra",
      productName: document.querySelector(".pdp-name")?.textContent?.trim() ||
        document.title.split("-")[0].trim(),
    }
  } else if (/meesho\.com/.test(url)) {
    return {
      platform: "meesho",
      productName:
        document.querySelector('[class*="ProductDescription"] h1')?.textContent?.trim() ||
        document.querySelector("h1")?.textContent?.trim() ||
        document.title.split("-")[0].trim(),
    }
  }
  return { platform: "", productName: document.title }
}


// ─── MutationObserver Auto-Scan (v3.0) ─────────────────────────────────────

/**
 * Detects the platform-specific review container to observe for mutations.
 */
function getReviewContainerSelector(): string {
  const url = window.location.href

  if (/amazon\.(com|in|co\.uk)/.test(url)) {
    return '#cm-cr-dp-review-list, #reviewsMedley, [data-hook="top-customer-reviews-widget"]'
  } else if (/flipkart\.com/.test(url)) {
    // Flipkart: observe the review list parent or use broad selectors
    return '[class*="review"], [class*="Review"], [class*="col-9"], [class*="lQLKCP"]'
  } else if (/myntra\.com/.test(url)) {
    return '[class*="detailed-reviews"], [class*="user-review"], [class*="reviewList"]'
  } else if (/meesho\.com/.test(url)) {
    return '[class*="ProductReview"], [class*="review-section"], [class*="ReviewList"]'
  }
  return "main, body"
}

/**
 * Detects new, unscanned review elements using structural matching.
 * v3.0: Uses the exact same multi-tier selector cascades as
 * popup.tsx > scrapeCurrentPage() and lib/scrapers/*.ts.
 */
function findNewReviewElements(): Element[] {
  const url = window.location.href
  let allReviewEls: Element[] = []

  /** Structural heuristic: check if a div looks like a review card. */
  function isReviewCard(el: Element, ratingSelectors: string[]): boolean {
    const text = el.textContent?.trim() || ""
    if (text.length < 20 || text.length > 8000) return false
    if (el.children.length < 2 || el.children.length > 20) return false
    const hasRating = ratingSelectors.some(s => !!el.querySelector(s)) ||
      Array.from(el.querySelectorAll("span, div")).some(c => /^[1-5](\.\d)?$/.test(c.textContent?.trim() || "") && c.children.length <= 1)
    const hasText = Array.from(el.querySelectorAll("div, p, span"))
      .some(c => { const t = c.textContent?.trim() || ""; return t.length > 20 && t.length < 3000 && c.children.length < 3 })
    return hasRating && hasText
  }

  function dedupeAncestors(candidates: Element[]): Element[] {
    return candidates.filter(c => !candidates.some(other => c !== other && c.contains(other)))
  }

  /** Find a section heading matching a pattern. */
  function findSectionByHeading(pattern: RegExp, tags = "h1, h2, h3, div[class] > span"): Element | null {
    for (const h of document.querySelectorAll(tags)) {
      if (pattern.test(h.textContent?.trim() || "")) {
        let parent = h.closest("div[class]")?.parentElement || h.parentElement
        for (let i = 0; i < 3 && parent; i++) {
          if (parent.children.length > 3) return parent
          parent = parent.parentElement
        }
        return h.parentElement
      }
    }
    return null
  }

  if (/amazon\.(com|in|co\.uk|de|fr|ca|co\.jp)/.test(url)) {
    allReviewEls = Array.from(document.querySelectorAll('[data-hook="review"]'))

  } else if (/flipkart\.com/.test(url)) {
    const FK_CARD = ['[data-testid="review-container"]', 'div[class*="EPCmJX"]', 'div[class*="EKFha-"]', 'div[class*="_27M-vq"]']
    const FK_RATING = ['[class*="XQDdHH"]', '[class*="_3LWZlK"]', 'div[class*="Gc-"] span', '[class*="hGSR34"]']

    for (const sel of FK_CARD) {
      const els = document.querySelectorAll(sel)
      if (els.length > 0) { allReviewEls = Array.from(els); break }
    }
    if (allReviewEls.length === 0) {
      const section = findSectionByHeading(/ratings?\s*[&]\s*reviews?/i)
      if (section) {
        allReviewEls = Array.from(section.querySelectorAll(":scope > div")).filter(el => isReviewCard(el, FK_RATING))
        if (allReviewEls.length === 0) {
          allReviewEls = Array.from(section.querySelectorAll(":scope > div > div")).filter(el => isReviewCard(el, FK_RATING))
        }
      }
    }
    if (allReviewEls.length === 0) {
      const candidates: Element[] = []
      document.querySelectorAll("div[class]").forEach(div => { if (isReviewCard(div, FK_RATING)) candidates.push(div) })
      allReviewEls = dedupeAncestors(candidates)
    }

  } else if (/myntra\.com/.test(url)) {
    const MY_CARD = ['.user-review', '.detailed-reviews-userReview', '[class*="userReview"]', '[class*="reviewDetails"]', '[class*="review-details"]', '[class*="ReviewCard"]']
    const MY_RATING = ['.user-review-starRating', '[class*="starRating"]', '[class*="star-rating"]', '[class*="ratingStar"]']

    for (const sel of MY_CARD) {
      const els = document.querySelectorAll(sel)
      if (els.length > 0) { allReviewEls = Array.from(els); break }
    }
    if (allReviewEls.length === 0) {
      const section = findSectionByHeading(/customer\s*reviews?|ratings?\s*[&]\s*reviews?/i, "h2, h3, div[class*='detailed-reviews']") ||
        document.querySelector(".detailed-reviews") || document.querySelector('[class*="detailed-reviews"]')
      if (section) {
        const candidates: Element[] = []
        section.querySelectorAll("div").forEach(div => {
          const hasRating = MY_RATING.some(s => !!div.querySelector(s))
          const hasText = !!div.querySelector('[class*="reviewText"], [class*="review-body"], [class*="reviewBody"], p')
          if (hasRating && hasText && div.children.length >= 2 && div.children.length <= 20) candidates.push(div)
        })
        allReviewEls = dedupeAncestors(candidates)
      }
    }

  } else if (/meesho\.com/.test(url)) {
    const ME_CARD = ['[class*="ReviewCard"]', '[class*="review-card"]', '[class*="ProductReview"] > div', '[class*="reviewContent"]', '[class*="ReviewList"] > div']
    const ME_RATING = ['[class*="star"]', '[class*="Star"]', '[class*="rating"]', '[class*="Rating"]', '[class*="Badge"]']

    for (const sel of ME_CARD) {
      const els = document.querySelectorAll(sel)
      if (els.length > 0) {
        allReviewEls = Array.from(els).filter(el => (el.textContent?.trim() || "").length > 10 && el.children.length >= 2)
        if (allReviewEls.length > 0) break
      }
    }
    if (allReviewEls.length === 0) {
      const section = findSectionByHeading(/^product\s*reviews?$|^customer\s*reviews?$/i, "h2, h3, p, span, div")
      if (section) {
        allReviewEls = Array.from(section.querySelectorAll(":scope > div")).filter(el => isReviewCard(el, ME_RATING))
        if (allReviewEls.length === 0) {
          allReviewEls = Array.from(section.querySelectorAll(":scope > div > div")).filter(el => isReviewCard(el, ME_RATING))
        }
      }
    }
    if (allReviewEls.length === 0) {
      const candidates: Element[] = []
      document.querySelectorAll("div[class]").forEach(div => { if (isReviewCard(div, ME_RATING)) candidates.push(div) })
      allReviewEls = dedupeAncestors(candidates)
    }
  }

  // Filter out already-scanned elements
  return allReviewEls.filter((el) => {
    const existingId = el.getAttribute("data-trust-engine-id")
    return !existingId || !scannedElementIds.has(existingId)
  })
}

/**
 * Scrape a set of new review elements and send them to the backend for analysis.
 * v3.0: Uses platform-aware selectors matching lib/scrapers/*.ts.
 */
async function autoScanNewReviews(newElements: Element[]) {
  if (newElements.length === 0) return

  const { platform, productName } = detectPlatform()
  if (!platform) return

  const url = window.location.href

  // Platform-specific selector tables (same as popup.tsx consolidated scraper)
  const PLATFORM_SELECTORS: Record<string, {
    text: string[], rating: string[], author: string[], verified: string[]
  }> = {
    amazon: {
      text: ['[data-hook="review-body"]'],
      rating: ['[data-hook="review-star-rating"]', '[data-hook="cmps-review-star-rating"]'],
      author: ['.a-profile-name'],
      verified: ['[data-hook="avp-badge"]', '.a-color-state'],
    },
    flipkart: {
      text: ['[class*="ZmyHeo"]', 'div[class*="t-ZTKy"]', '[class*="qwjRop"]', '[class*="_6K-7Co"]'],
      rating: ['[class*="XQDdHH"]', '[class*="_3LWZlK"]', 'div[class*="Gc-"] span', '[class*="hGSR34"]'],
      author: ['[class*="_2sc7ZR"]', 'p[class*="_2sc7ZR"]', '[class*="_2NsLpG"]'],
      verified: ['[class*="o9Xx3p"]', '[class*="certified"]', '[class*="Certified"]', '[class*="Verified"]'],
    },
    myntra: {
      text: ['.user-review-body', '.user-review-reviewTextWrapper', '[class*="reviewText"]', '[class*="review-body"]', '[class*="reviewBody"]'],
      rating: ['.user-review-starRating', '[class*="starRating"]', '[class*="star-rating"]', '[class*="ratingStar"]'],
      author: ['.user-review-left .user-review-userInfo', '[class*="userName"]', '[class*="user-name"]', '[class*="reviewerName"]'],
      verified: [],
    },
    meesho: {
      text: ['[class*="ReviewText"]', '[class*="review-text"]', '[class*="Comment"]', '[class*="comment"]', '[class*="reviewContent"] p', 'p[class*="Text"]'],
      rating: ['[class*="RatingCount"]', '[class*="star-rating"]', '[class*="StarRating"]', '[class*="Badge"]', '[class*="rating"] span:first-child'],
      author: ['[class*="ReviewerName"]', '[class*="reviewer-name"]', '[class*="userName"]', '[class*="UserName"]', '[class*="Name"]'],
      verified: [],
    },
  }

  const selectors = PLATFORM_SELECTORS[platform] || PLATFORM_SELECTORS.amazon

  const reviews: any[] = []
  newElements.forEach((el, i) => {
    const uniqueId = `te-auto-${Date.now()}-${i}`
    el.setAttribute("data-trust-engine-id", uniqueId)

    // Text: platform-aware selectors → structural fallback
    let text = ""
    for (const sel of selectors.text) {
      const t = el.querySelector(sel)?.textContent?.trim()
      if (t && t.length > 5) { text = t; break }
    }
    if (!text) {
      text = Array.from(el.querySelectorAll("div, p, span"))
        .filter(e => e.children.length < 3)
        .map((e) => e.textContent?.trim() || "")
        .filter((t) => t.length > 10 && t.length < 3000)
        .sort((a, b) => b.length - a.length)[0] || ""
    }

    // Author: platform-aware selectors → structural fallback
    let author = "Anonymous"
    for (const sel of selectors.author) {
      const at = el.querySelector(sel)?.textContent?.trim()
      if (at && at.length > 1 && at.length < 60 && !/^\d/.test(at) &&
          !/^(READ|Helpful|Report|Yes|No|ago|day|month|Product)/i.test(at)) {
        author = at; break
      }
    }

    // Star rating: platform-aware selectors → numeric fallback → star count
    let starRating = 3
    for (const sel of selectors.rating) {
      const rt = el.querySelector(sel)?.textContent?.trim()
      if (rt) {
        const parsed = parseFloat(rt.match(/[\d.]+/)?.[0] || "")
        if (parsed >= 1 && parsed <= 5) { starRating = parsed; break }
      }
    }
    if (starRating === 3) {
      for (const c of el.querySelectorAll("span, div")) {
        const t = c.textContent?.trim() || ""
        if (/^[1-5](\.\d)?$/.test(t) && c.children.length <= 1) {
          starRating = parseFloat(t); break
        }
      }
    }
    if (starRating === 3) {
      const filledStars = el.querySelectorAll(
        '[class*="star"][class*="filled"], [class*="Star"][class*="active"], svg[fill="currentColor"]'
      )
      if (filledStars.length > 0 && filledStars.length <= 5) starRating = filledStars.length
    }

    // Verified
    const isVerified = selectors.verified.length > 0 &&
      selectors.verified.some(sel => !!el.querySelector(sel)?.textContent?.toLowerCase().includes("verified"))

    // Image URLs
    const imageUrls: string[] = []
    el.querySelectorAll("img").forEach((img) => {
      const src = (img as HTMLImageElement).src
      if (src && !src.includes("avatar") && !src.includes("icon") &&
          !src.includes("profile") && !src.includes("star") &&
          !src.includes("sprite") && !src.includes("logo")) {
        imageUrls.push(src)
      }
    })

    if (text.length > 0) {
      reviews.push({ text, author, starRating, isVerified, elementId: uniqueId, imageUrls })
    }
  })

  if (reviews.length === 0) return

  // Show auto-scan indicator
  const indicator = showAutoScanIndicator(reviews.length)

  try {
    // Get strictness from storage
    const stored = await new Promise<any>((resolve) => {
      chrome.storage?.local?.get(["strictnessLevel"], resolve)
    })
    const strictness = stored?.strictnessLevel || "normal"

    // Send to backend
    const response = await fetch("http://localhost:8000/api/scan-review", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        product_name: productName,
        platform,
        product_url: url.split("?")[0],
        strictness,
        reviews: reviews.map((r: any) => ({
          text: r.text,
          author: r.author,
          star_rating: r.starRating,
          is_verified: r.isVerified,
          avg_review_length: r.text.length,
          image_urls: r.imageUrls || [],
        })),
      }),
    })

    if (response.ok) {
      const data = await response.json()

      // Inject badges for the new reviews
      data.results.forEach((result: any, index: number) => {
        const review = reviews[index]
        if (!review) return
        scannedElementIds.add(review.elementId)

        const targetEl = document.querySelector(
          `[data-trust-engine-id="${review.elementId}"]`
        ) as HTMLElement
        if (!targetEl) return

        targetEl.classList.remove("te-auto-scanning")

        const badge = createBadge({
          elementId: review.elementId,
          trust_score: result.trust_score,
          is_suspicious: result.is_suspicious,
          flag_reason: result.flag_reason,
          detailed_reason: result.detailed_reason || "",
          review_id: result.review_id,
          similarity_score: result.similarity_score || 0,
          is_template_bot: result.is_template_bot || false,
          is_burst_flagged: result.is_burst_flagged || false,
          model_confidence: result.model_confidence || 0,
          image_duplicate_flag: result.image_duplicate_flag || false,
        })

        targetEl.style.position = "relative"
        targetEl.classList.add("te-fade-transition")
        targetEl.dataset.teSuspicious = String(result.is_suspicious)
        targetEl.insertBefore(badge, targetEl.firstChild)

        if (result.is_suspicious && fadeMode) {
          targetEl.style.opacity = "0.3"
          targetEl.classList.add("te-collapsed")
        } else if (!result.is_suspicious) {
          targetEl.style.borderLeft = "3px solid #00ff88"
          targetEl.style.opacity = "1"
        }
      })

      updateAutoScanIndicator(indicator, data.results.length, "success")
    }
  } catch (err) {
    console.error("[Trust Engine Auto-Scan] Error:", err)
    updateAutoScanIndicator(indicator, 0, "error")
  }
}

/**
 * Show a small toast-like indicator during auto-scan.
 */
function showAutoScanIndicator(count: number): HTMLDivElement {
  let indicator = document.getElementById("te-auto-scan-indicator") as HTMLDivElement
  if (!indicator) {
    indicator = document.createElement("div")
    indicator.id = "te-auto-scan-indicator"
    indicator.style.cssText = `
      position: fixed; bottom: 20px; right: 20px; z-index: 99999;
      background: rgba(15,15,20,0.95); backdrop-filter: blur(12px);
      border: 1px solid rgba(0,212,255,0.3); border-radius: 12px;
      padding: 12px 18px; font-family: 'Inter', -apple-system, sans-serif;
      font-size: 12px; color: #e0e0e0; display: flex; align-items: center;
      gap: 10px; box-shadow: 0 4px 20px rgba(0,0,0,0.4);
      animation: teSummarySlide 0.3s ease;
    `
    document.body.appendChild(indicator)
  }
  indicator.innerHTML = `
    <span style="font-size:16px;">🔄</span>
    <span>Auto-scanning <strong style="color:#00d4ff">${count}</strong> new reviews...</span>
  `
  return indicator
}

function updateAutoScanIndicator(indicator: HTMLDivElement, count: number, status: "success" | "error") {
  if (status === "success") {
    indicator.innerHTML = `
      <span style="font-size:16px;">✅</span>
      <span>Auto-scanned <strong style="color:#00ff88">${count}</strong> reviews</span>
    `
  } else {
    indicator.innerHTML = `
      <span style="font-size:16px;">⚠️</span>
      <span style="color:#ff6688">Auto-scan failed — backend may be offline</span>
    `
  }
  setTimeout(() => indicator.remove(), 3000)
}

/**
 * Start the MutationObserver to watch for new review DOM nodes.
 */
function startMutationObserver() {
  if (mutationObserver) return // Already running

  injectGlobalStyles()

  const containerSelector = getReviewContainerSelector()
  const containers = document.querySelectorAll(containerSelector)
  const target = containers[0] || document.body

  mutationObserver = new MutationObserver((mutations) => {
    let hasNewNodes = false

    for (const mutation of mutations) {
      if (mutation.type === "childList" && mutation.addedNodes.length > 0) {
        for (const node of mutation.addedNodes) {
          if (node instanceof HTMLElement && !node.getAttribute("data-trust-engine-id")) {
            hasNewNodes = true
            break
          }
        }
      }
      if (hasNewNodes) break
    }

    if (hasNewNodes) {
      // v3.0: Debounce 1.2s (Flipkart/Meesho need slightly longer to render)
      if (autoScanDebounceTimer) clearTimeout(autoScanDebounceTimer)
      autoScanDebounceTimer = setTimeout(() => {
        const newElements = findNewReviewElements()
        if (newElements.length > 0) {
          console.log(`[Trust Engine] Auto-scan detected ${newElements.length} new reviews`)
          autoScanNewReviews(newElements)
        }
      }, 1200)
    }
  })

  mutationObserver.observe(target, {
    childList: true,
    subtree: true,
  })

  console.log("[Trust Engine] MutationObserver auto-scan started")
}

function stopMutationObserver() {
  if (mutationObserver) {
    mutationObserver.disconnect()
    mutationObserver = null
    console.log("[Trust Engine] MutationObserver auto-scan stopped")
  }
}

// ─── SPA Navigation Detection (v3.0) ────────────────────────────────────────
// Detects URL changes (e.g. Flipkart pagination, Meesho SPA navigation)
// and restarts the observer for the new page context.

function onUrlChange() {
  const currentUrl = window.location.href
  if (currentUrl !== lastUrl) {
    lastUrl = currentUrl
    console.log("[Trust Engine] URL change detected, resetting auto-scan")
    scannedElementIds.clear()
    stopMutationObserver()
    setTimeout(() => startMutationObserver(), 2000)
  }
}

// Listen for both popstate (back/forward) and pushState/replaceState
window.addEventListener("popstate", onUrlChange)
const originalPushState = history.pushState
const originalReplaceState = history.replaceState
history.pushState = function (...args) {
  originalPushState.apply(this, args)
  onUrlChange()
}
history.replaceState = function (...args) {
  originalReplaceState.apply(this, args)
  onUrlChange()
}

// ─── Auto-start MutationObserver ──────────────────────────────────────────────

// Start auto-scan after a short delay to let the page fully render
setTimeout(() => {
  startMutationObserver()
}, 2000)


// ─── Badge Creation ───────────────────────────────────────────────────────────

/**
 * Create a Trust Badge DOM element — v3.1 with detailed explainability.
 *
 * Genuine: Compact emerald badge "✓ AI Verified Genuine"
 * Suspicious: Prominent crimson card with full detailed_reason paragraph
 */
function createBadge(data: BadgeData): HTMLDivElement {
  const badge = document.createElement("div")
  badge.className = "te-trust-badge"

  const isGenuine = !data.is_suspicious
  const scorePercent = Math.round(data.trust_score * 100)

  // Build extra tags
  let extraTags = ""
  if (data.is_template_bot) {
    extraTags += `<span style="background:rgba(255,170,0,0.15);color:#ffaa00;padding:1px 6px;border-radius:3px;font-size:9px;font-weight:700;margin-left:4px;">🔄 TEMPLATE BOT</span>`
  }
  if (data.is_burst_flagged) {
    extraTags += `<span style="background:rgba(138,43,226,0.15);color:#aa66ff;padding:1px 6px;border-radius:3px;font-size:9px;font-weight:700;margin-left:4px;">⚡ BURST</span>`
  }
  if (data.image_duplicate_flag) {
    extraTags += `<span style="background:rgba(255,69,0,0.15);color:#ff6600;padding:1px 6px;border-radius:3px;font-size:9px;font-weight:700;margin-left:4px;">📷 IMG DUPE</span>`
  }

  // ── Build the detailed reason card — ALWAYS VISIBLE for both types ──
  let detailCard = ""
  if (data.detailed_reason) {
    if (!isGenuine) {
      // Suspicious: red-themed detail card
      detailCard = `
        <div class="te-detail-card" style="
          width: 100%;
          display: flex;
          flex-direction: column;
          padding: 10px 14px;
          margin-top: 8px;
          border-radius: 6px;
          border: 1px solid rgba(220, 50, 80, 0.25);
          background: rgba(255, 51, 102, 0.06);
          position: relative;
          overflow: hidden;
        ">
          <div style="
            position: absolute; left: 0; top: 0; bottom: 0; width: 3px;
            background: linear-gradient(180deg, #ff3366, #ff6644);
            border-radius: 3px 0 0 3px;
          "></div>
          <div style="
            font-weight: 700;
            font-size: 10px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            color: #cc2952;
            margin-bottom: 6px;
            display: flex;
            align-items: center;
            gap: 6px;
            padding-left: 6px;
          ">⚠️ AI Analysis — Why This Was Flagged</div>
          <p style="
            margin: 0;
            font-size: 12px;
            line-height: 1.6;
            color: #8b2040;
            padding-left: 6px;
          ">${data.detailed_reason}</p>
        </div>
      `
    } else {
      // Genuine: green-themed detail card
      detailCard = `
        <div class="te-detail-card" style="
          width: 100%;
          display: flex;
          flex-direction: column;
          padding: 10px 14px;
          margin-top: 8px;
          border-radius: 6px;
          border: 1px solid rgba(0, 180, 100, 0.2);
          background: rgba(0, 255, 136, 0.05);
          position: relative;
          overflow: hidden;
        ">
          <div style="
            position: absolute; left: 0; top: 0; bottom: 0; width: 3px;
            background: linear-gradient(180deg, #00ff88, #00d4ff);
            border-radius: 3px 0 0 3px;
          "></div>
          <div style="
            font-weight: 700;
            font-size: 10px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            color: #0a8a46;
            margin-bottom: 6px;
            display: flex;
            align-items: center;
            gap: 6px;
            padding-left: 6px;
          ">🔬 AI Analysis — Why This Is Genuine</div>
          <p style="
            margin: 0;
            font-size: 12px;
            line-height: 1.6;
            color: #1a6b3f;
            padding-left: 6px;
          ">${data.detailed_reason}</p>
        </div>
      `
    }
  }

  badge.innerHTML = `
    <style>
      .te-trust-badge {
        width: 100%;
        display: flex;
        flex-direction: column;
        padding: 10px 14px;
        margin: 8px 0;
        border-radius: 8px;
        font-family: 'Inter', -apple-system, sans-serif;
        font-size: 13px;
        line-height: 1.4;
        animation: teBadgeFadeIn 0.4s ease;
        border-left: 4px solid;
        z-index: 50;
        position: relative;
        box-sizing: border-box;
        ${isGenuine
          ? `background: linear-gradient(90deg, rgba(0,255,136,0.08), rgba(0,255,136,0.02));
             border-left-color: #00ff88;
             color: #1a7a4a;`
          : `background: linear-gradient(90deg, rgba(255,51,102,0.08), rgba(255,51,102,0.02));
             border-left-color: #ff3366;
             color: #a83252;`
        }
      }
      .te-trust-badge .te-top-row {
        display: flex; align-items: center; gap: 8px; width: 100%;
      }
      .te-trust-badge .te-icon { font-size: 18px; flex-shrink: 0; }
      .te-trust-badge .te-content { flex: 1; min-width: 0; }
      .te-trust-badge .te-label { font-weight: 700; font-size: 13px; display: flex; align-items: center; flex-wrap: wrap; gap: 4px; }
      .te-trust-badge .te-reason { font-size: 11px; opacity: 0.85; margin-top: 3px; line-height: 1.3; }
      .te-trust-badge .te-score-block { flex-shrink: 0; text-align: right; }
      .te-trust-badge .te-score {
        font-weight: 800; font-size: 14px;
        ${isGenuine ? 'color: #00cc6a;' : 'color: #ff3366;'}
      }
      .te-trust-badge .te-confidence {
        font-size: 9px; color: #888; display: block; text-align: right;
      }
      .te-trust-badge .te-actions {
        display: flex; align-items: center; gap: 6px; margin-top: 6px;
      }
      .te-trust-badge .te-report-btn {
        background: none; border: 1px solid rgba(128,128,128,0.3);
        border-radius: 4px; padding: 2px 6px; font-size: 10px;
        color: #888; cursor: pointer; transition: all 0.2s;
        font-family: 'Inter', -apple-system, sans-serif;
      }
      .te-trust-badge .te-report-btn:hover {
        border-color: #ffaa00; color: #ffaa00;
      }
    </style>
    <div class="te-top-row">
      <span class="te-icon">${isGenuine ? "✅" : "🚨"}</span>
      <div class="te-content">
        <div class="te-label">
          ${isGenuine ? "✓ AI Verified Genuine" : "⚠ Suspicious Review"}
          ${extraTags}
        </div>
        ${!isGenuine ? `<div class="te-reason">${data.flag_reason}</div>` : ""}
      </div>
      <div class="te-score-block">
        <span class="te-score">${scorePercent}%</span>
        <span class="te-confidence">conf: ${Math.round(data.model_confidence * 100)}%</span>
      </div>
    </div>
    ${detailCard}
    <div class="te-actions">
      <button class="te-report-btn" data-review-id="${data.review_id}">Report</button>
    </div>
  `

  // Report button handler
  const reportBtn = badge.querySelector(".te-report-btn") as HTMLButtonElement
  if (reportBtn) {
    reportBtn.addEventListener("click", async (e) => {
      e.stopPropagation()
      try {
        const response = await fetch(
          `http://localhost:8000/api/reviews/${data.review_id}/report`,
          { method: "PATCH", headers: { "Content-Type": "application/json" } }
        )
        if (response.ok) {
          reportBtn.textContent = "Reported ✓"
          reportBtn.style.color = "#00ff88"
          reportBtn.style.borderColor = "#00ff88"
          reportBtn.disabled = true
        }
      } catch {
        reportBtn.textContent = "Failed"
        reportBtn.style.color = "#ff3366"
      }
    })
  }

  return badge
}

/**
 * Inject the Truth Summary banner at the top of the reviews section.
 */
function injectTruthSummary(data: TruthSummaryData) {
  // Remove existing summary
  const existing = document.getElementById("te-truth-summary")
  if (existing) existing.remove()

  const banner = document.createElement("div")
  banner.id = "te-truth-summary"
  banner.style.cssText = `
    background: linear-gradient(135deg, rgba(0,255,136,0.08), rgba(0,200,255,0.06));
    border: 1px solid rgba(0,255,136,0.2);
    border-radius: 12px;
    padding: 16px 20px;
    margin: 16px 0;
    font-family: 'Inter', -apple-system, sans-serif;
    animation: teSummarySlide 0.5s ease;
    position: relative;
  `

  const filteredPct = data.total_reviews > 0
    ? Math.round((data.suspicious_count / data.total_reviews) * 100)
    : 0

  banner.innerHTML = `
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
      <span style="font-size:20px;">🛡️</span>
      <span style="font-weight:800;font-size:14px;color:#00cc6a;">Trust Engine AI Summary</span>
      <span style="font-size:10px;background:rgba(0,255,136,0.15);color:#00cc6a;padding:2px 8px;border-radius:10px;font-weight:600;">
        ${filteredPct}% filtered
      </span>
    </div>
    <p style="font-size:13px;line-height:1.6;color:#333;margin:0;">
      ${data.summary}
    </p>
    <div style="display:flex;gap:16px;margin-top:10px;font-size:11px;color:#888;">
      <span>📊 ${data.total_reviews} total reviews</span>
      <span>✅ ${data.genuine_count} genuine</span>
      <span>🚨 ${data.suspicious_count} suspicious</span>
    </div>
    <button id="te-dismiss-summary" style="
      position:absolute;top:8px;right:12px;background:none;border:none;
      color:#888;font-size:16px;cursor:pointer;padding:4px;
    ">✕</button>
  `

  // Dismiss button
  banner.querySelector("#te-dismiss-summary")?.addEventListener("click", () => {
    banner.style.animation = "none"
    banner.style.opacity = "0"
    banner.style.transform = "translateY(-10px)"
    banner.style.transition = "all 0.3s ease"
    setTimeout(() => banner.remove(), 300)
  })

  // Find the reviews section and inject at top
  const reviewsSection =
    document.querySelector("#cm-cr-dp-review-list") || // Amazon
    document.querySelector('[class*="ProductReview"]') || // Meesho
    document.querySelector('[class*="reviews"]') ||     // Flipkart
    document.querySelector('[class*="review"]') ||       // Generic
    document.querySelector("main")

  if (reviewsSection) {
    reviewsSection.insertBefore(banner, reviewsSection.firstChild)
  } else {
    document.body.insertBefore(banner, document.body.firstChild)
  }
}
