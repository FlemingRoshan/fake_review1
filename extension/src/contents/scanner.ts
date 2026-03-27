import type { PlasmoCSConfig } from "plasmo"

export const config: PlasmoCSConfig = {
  matches: ["<all_urls>"],
}

const API_BASE = "http://localhost:8000"

// ─── Types ──────────────────────────────────────────────────────────────────
interface ReviewData {
  product_id: string
  review_text: string
  author_id: string
  account_age_days: number
  daily_post_velocity: number
}

interface ScanResult {
  id: number
  ai_trust_score: number
  flag_reason: string
  sentiment: { label: string; confidence: number }
}

// ─── DOM Review Extraction (Simulated) ──────────────────────────────────────
function extractReviewsFromPage(): ReviewData[] {
  const reviews: ReviewData[] = []

  // Try to find review-like elements on the page
  const selectors = [
    '[data-hook="review-body"]',   // Amazon
    ".review-text",                 // Generic
    ".review-content",              // Generic
    '[class*="review"]',            // Broad match
    '[class*="comment"]',           // Generic Comments
    '[class*="feedback"]',          // Generic Feedback
    '[itemprop="reviewBody"]',      // Schema.org
    '[data-testid*="review"]',      // Common testing ids
  ]

  let reviewElements = Array.from(new Set(document.querySelectorAll(selectors.join(','))))

  // Fallback: if no specific review elements found, grab substantially long paragraphs
  if (reviewElements.length === 0) {
    const fallbackEls = Array.from(document.querySelectorAll('p, article, li > div, .text-content'));
    reviewElements = fallbackEls.filter(el => {
      const textLength = (el.textContent || "").trim().length;
      return textLength > 80 && textLength < 800; // Likely a review-sized chunk
    });
  }

  // If STILL no reviews found, generate simulated data for demo
  if (reviewElements.length === 0) {
    const demoReviews: ReviewData[] = [
      {
        product_id: "DEMO-001",
        review_text: "This product exceeded my expectations. Great build quality and fast shipping.",
        author_id: "user_real_42",
        account_age_days: 730,
        daily_post_velocity: 0.5,
      },
      {
        product_id: "DEMO-001",
        review_text: "AMAZING INCREDIBLE BEST PRODUCT EVER!!! BUY NOW!!! 5 STARS!!!",
        author_id: "user_bot_99",
        account_age_days: 3,
        daily_post_velocity: 28.5,
      },
      {
        product_id: "DEMO-001",
        review_text: "Decent quality for the price. Minor issues with the finish but overall satisfied.",
        author_id: "user_real_88",
        account_age_days: 1200,
        daily_post_velocity: 1.2,
      },
    ]
    return demoReviews
  }

  // Extract from real DOM elements
  reviewElements.forEach((el, i) => {
    const text = el.textContent?.trim() || ""
    if (text.length > 20) {
      // Deterministic values based on text length/content to avoid badges rapidly changing on DOM updates
      const textSeed = text.length > 0 ? text.charCodeAt(0) + text.charCodeAt(text.length - 1) : 0;
      const seed = text.length + textSeed + i;

      reviews.push({
        product_id: `PAGE-${window.location.hostname}`,
        review_text: text.slice(0, 500),
        author_id: `user_${(seed * 31) % 9999}`,
        account_age_days: (seed * 47) % 1500 + 10,
        daily_post_velocity: parseFloat(((seed * 17) % 60 / 10).toFixed(2)),
      })
    }
  })

  return reviews
}

// ─── Badge Injection ────────────────────────────────────────────────────────
function createBadge(result: ScanResult, reviewEl: Element | null): HTMLElement {
  const isGenuine = result.ai_trust_score >= 60
  const badge = document.createElement("div")

  badge.className = "trust-engine-badge"
  badge.style.cssText = `
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 14px;
    margin: 8px 0;
    border-radius: 10px;
    font-family: 'Inter', -apple-system, sans-serif;
    font-size: 13px;
    font-weight: 600;
    animation: trustFadeIn 0.3s ease;
    ${isGenuine
      ? "background: rgba(16,185,129,0.12); border: 1px solid rgba(16,185,129,0.4); color: #10b981;"
      : "background: rgba(239,68,68,0.12); border: 1px solid rgba(239,68,68,0.4); color: #ef4444;"
    }
  `

  const icon = isGenuine ? "✅" : "🚨"
  const label = isGenuine ? "Genuine" : "Suspicious"

  badge.innerHTML = `
    <span>${icon}</span>
    <span>Trust: ${result.ai_trust_score}/100 — ${label}</span>
    <span style="font-size:11px; color:#94a3b8; margin-left:4px;">${result.flag_reason}</span>
    <button class="trust-engine-report" data-review-id="${result.id}"
      style="
        margin-left: 8px; padding: 4px 10px;
        background: rgba(99,102,241,0.2); color: #818cf8;
        border: 1px solid rgba(99,102,241,0.4); border-radius: 6px;
        font-size: 11px; cursor: pointer; font-weight: 600;
      "
    >Report</button>
  `

  // Report button handler
  const reportBtn = badge.querySelector(".trust-engine-report")
  if (reportBtn) {
    reportBtn.addEventListener("click", async (e) => {
      e.preventDefault()
      const reviewId = (e.target as HTMLElement).getAttribute("data-review-id")
      try {
        await fetch(`${API_BASE}/api/report-inaccuracy`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ review_id: parseInt(reviewId!) }),
        })
        ;(e.target as HTMLElement).textContent = "✓ Reported"
        ;(e.target as HTMLElement).style.color = "#10b981"
      } catch {
        ;(e.target as HTMLElement).textContent = "Error"
      }
    })
  }

  return badge
}

// ─── Scan & Inject ──────────────────────────────────────────────────────────
async function scanAndInject(reviews: ReviewData[]): Promise<ScanResult[]> {
  const results: ScanResult[] = []

  for (const review of reviews) {
    try {
      const res = await fetch(`${API_BASE}/api/scan-review`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(review),
      })
      if (res.ok) {
        const data = await res.json()
        results.push(data)
      }
    } catch (err) {
      console.error("[Trust Engine] Scan failed:", err)
    }
  }

  return results
}

// ─── Inject CSS Animation ───────────────────────────────────────────────────
function injectStyles() {
  if (document.querySelector("#trust-engine-styles")) return
  const style = document.createElement("style")
  style.id = "trust-engine-styles"
  style.textContent = `
    @keyframes trustFadeIn {
      from { opacity: 0; transform: translateY(-6px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .trust-engine-report:hover {
      background: rgba(99,102,241,0.4) !important;
    }
  `
  document.head.appendChild(style)
}

// ─── Message Listener ───────────────────────────────────────────────────────
chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg.action === "scanReviews") {
    injectStyles()
    const reviews = extractReviewsFromPage()

    scanAndInject(reviews).then((results) => {
      // Inject badges into page where possible
      const existingBadges = document.querySelectorAll(".trust-engine-badge")
      existingBadges.forEach((b) => b.remove())

      let reviewEls = document.querySelectorAll(
        '[data-hook="review-body"], .review-text, .review-content, [class*="review"], [class*="comment"], [class*="feedback"], [itemprop="reviewBody"], [data-testid*="review"]'
      )
      
      if (reviewEls.length === 0) {
         // Fallback identical to extraction logic
         const fallbackEls = Array.from(document.querySelectorAll('p, article, li > div, .text-content'));
         const filtered = fallbackEls.filter(el => {
           const textLength = (el.textContent || "").trim().length;
           return textLength > 80 && textLength < 800;
         });
         // Convert back to NodeList-like for the loop below
         reviewEls = filtered as unknown as NodeListOf<Element>;
      }

      results.forEach((result, i) => {
        const targetEl = reviewEls[i] || null
        const badge = createBadge(result, targetEl)
        if (targetEl) {
          targetEl.parentElement?.insertBefore(badge, targetEl)
        } else {
          // No DOM target — append to body for demo
          const container = document.createElement("div")
          container.style.cssText = "position:fixed; bottom:20px; right:20px; z-index:99999; display:flex; flex-direction:column; gap:8px;"
          container.className = "trust-engine-float"
          container.appendChild(badge)

          const existing = document.querySelector(".trust-engine-float")
          if (existing) {
            existing.appendChild(badge)
          } else {
            document.body.appendChild(container)
          }
        }
      })

      sendResponse({ results })
    })

    return true // Keep channel open for async
  }
})
