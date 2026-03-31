import type { SiteScraper, ScrapedReview, ProductInfo } from "../types"

/**
 * Flipkart Review Scraper v3.0
 * Uses multi-layered structural detection instead of brittle hashed class names.
 *
 * Strategy:
 *   1. Try known class-name selectors (may break on redeploy)
 *   2. Find reviews section via heading landmarks ("Ratings & Reviews")
 *   3. Structural heuristic: find repeating sibling divs with star+text pattern
 *   4. Broadest fallback: any div with review-like text length
 */
export class FlipkartScraper implements SiteScraper {
  canHandle(url: string): boolean {
    return /flipkart\.com/.test(url)
  }

  getProductInfo(): ProductInfo {
    const title =
      // Flipkart product title — try structural first, then hashed classes
      document.querySelector("h1 span[class]")?.textContent?.trim() ||
      document.querySelector('[class*="VU-ZEz"]')?.textContent?.trim() ||
      document.querySelector('[class*="B_NuCI"]')?.textContent?.trim() ||
      document.querySelector("h1")?.textContent?.trim() ||
      document.title.split("-")[0].trim()

    return {
      name: title.substring(0, 200),
      platform: "flipkart",
      url: window.location.href.split("?")[0],
    }
  }

  /**
   * Find the reviews section container by searching for landmark headings.
   */
  private findReviewsSection(): Element | null {
    // Look for headings containing "Ratings & Reviews" or "Reviews"
    const allHeadings = document.querySelectorAll("h1, h2, h3, div[class] > span")
    for (const heading of allHeadings) {
      const text = heading.textContent?.trim() || ""
      if (/ratings?\s*[&]\s*reviews?/i.test(text) || /^reviews$/i.test(text)) {
        // Return the parent section
        return heading.closest("div[class]")?.parentElement || heading.parentElement
      }
    }
    return null
  }

  /**
   * Check if an element looks like a review card by examining child structure.
   */
  private isReviewCard(el: Element): boolean {
    // A review card has: rating element + text content + reasonable size
    const text = el.textContent?.trim() || ""
    if (text.length < 20 || text.length > 8000) return false

    // Must contain a rating indicator (number 1-5, or star symbols)
    const hasRating = !!el.querySelector(
      '[class*="XQDdHH"], [class*="_3LWZlK"], [class*="hGSR34"]'
    ) || this.findRatingInElement(el) !== null

    // Must contain substantial text (review body)
    const hasText = Array.from(el.querySelectorAll("div, p, span"))
      .some(child => {
        const t = child.textContent?.trim() || ""
        return t.length > 20 && t.length < 3000 && child.children.length < 3
      })

    return hasRating && hasText
  }

  /**
   * Find a numeric rating (1-5) in an element's children.
   */
  private findRatingInElement(el: Element): number | null {
    // Look for small elements containing just a number 1-5
    const candidates = el.querySelectorAll("div, span")
    for (const c of candidates) {
      const text = c.textContent?.trim() || ""
      // Rating badge: typically just "4" or "4.5" with no other text
      if (/^[1-5](\.\d)?$/.test(text) && c.children.length <= 1) {
        return parseFloat(text)
      }
    }
    return null
  }

  scrapeReviews(): ScrapedReview[] {
    const reviews: ScrapedReview[] = []

    // ─── Strategy 1: Known Flipkart selectors ───────────────────────────────
    const knownSelectors = [
      '[data-testid="review-container"]',
      'div[class*="EPCmJX"]',
      'div[class*="EKFha-"]',
      'div[class*="_27M-vq"]',
    ]

    let reviewElements: Element[] = []
    for (const selector of knownSelectors) {
      const els = document.querySelectorAll(selector)
      if (els.length > 0) {
        reviewElements = Array.from(els)
        break
      }
    }

    // ─── Strategy 2: Landmark-based structural detection ────────────────────
    if (reviewElements.length === 0) {
      const section = this.findReviewsSection()
      if (section) {
        // Within the reviews section, find repeating card-like divs
        const children = section.querySelectorAll(":scope > div")
        reviewElements = Array.from(children).filter(el => this.isReviewCard(el))

        // If direct children didn't work, go one level deeper
        if (reviewElements.length === 0) {
          const deeper = section.querySelectorAll(":scope > div > div")
          reviewElements = Array.from(deeper).filter(el => this.isReviewCard(el))
        }
      }
    }

    // ─── Strategy 3: DOM-wide structural heuristic ──────────────────────────
    if (reviewElements.length === 0) {
      const allDivs = document.querySelectorAll("div[class]")
      const candidates: Element[] = []
      allDivs.forEach((div) => {
        if (this.isReviewCard(div)) {
          candidates.push(div)
        }
      })
      // Keep only leaf-level containers (not ancestors of other candidates)
      reviewElements = candidates.filter(
        (c) => !candidates.some((other) => c !== other && c.contains(other))
      )
    }

    // ─── Strategy 4: Broadest fallback ──────────────────────────────────────
    if (reviewElements.length === 0) {
      reviewElements = Array.from(
        document.querySelectorAll('[class*="review"], [class*="Review"]')
      ).filter((el) => {
        const text = el.textContent?.trim() || ""
        return text.length > 30 && text.length < 5000
      })
    }

    reviewElements.forEach((el, index) => {
      const uniqueId = `te-review-${index}-${Date.now()}`
      el.setAttribute("data-trust-engine-id", uniqueId)

      // ── Review text ───────────────────────────────────────────────────────
      const textSelectors = [
        '[class*="ZmyHeo"]',
        'div[class*="t-ZTKy"]',
        '[class*="qwjRop"]',
        'div[class=""]',  // Flipkart sometimes uses empty class for text
      ]
      let text = ""
      for (const sel of textSelectors) {
        const textEl = el.querySelector(sel)
        if (textEl?.textContent?.trim() && textEl.textContent.trim().length > 10) {
          text = textEl.textContent.trim()
          break
        }
      }
      // Structural fallback: get longest text block that isn't a header
      if (!text) {
        const allText = Array.from(el.querySelectorAll("div, p, span"))
          .filter(e => e.children.length < 3)  // Leaf-ish nodes
          .map((e) => e.textContent?.trim() || "")
          .filter((t) => t.length > 20 && t.length < 3000)
          .sort((a, b) => b.length - a.length)
        text = allText[0] || ""
      }

      // ── Star rating ───────────────────────────────────────────────────────
      const ratingSelectors = [
        '[class*="XQDdHH"]',
        '[class*="_3LWZlK"]',
        'div[class*="Gc-"] span',
        '[class*="hGSR34"]',
      ]
      let starRating = 3
      for (const sel of ratingSelectors) {
        const ratingEl = el.querySelector(sel)
        const ratingText = ratingEl?.textContent?.trim()
        if (ratingText && /^\d/.test(ratingText)) {
          starRating = parseFloat(ratingText)
          break
        }
      }
      // Structural fallback: find small elements with just a number
      if (starRating === 3) {
        const found = this.findRatingInElement(el)
        if (found !== null) starRating = found
      }

      // ── Author ────────────────────────────────────────────────────────────
      const authorSelectors = [
        '[class*="_2sc7ZR"]',
        'p[class*="_2sc7ZR"]',
        '[class*="_2NsLpG"]',
      ]
      let author = "Anonymous"
      for (const sel of authorSelectors) {
        const authorEl = el.querySelector(sel)
        const authorText = authorEl?.textContent?.trim()
        if (authorText && authorText.length < 60 && !authorText.match(/^\d/)) {
          author = authorText
          break
        }
      }
      // Structural fallback: look for short text after "Verified" or at the bottom
      if (author === "Anonymous") {
        const spans = el.querySelectorAll("p, span")
        for (const s of spans) {
          const t = s.textContent?.trim() || ""
          // Author names are typically short, not numbers, not "READ MORE"
          if (t.length > 2 && t.length < 40 && !t.match(/^\d/) &&
              !t.match(/^(READ|Helpful|Report|Yes|No|ago|day|month)/i)) {
            // Heuristic: if it's a standalone short text near the review
            const parentText = s.parentElement?.textContent?.trim() || ""
            if (parentText.length < 80) {
              author = t
              break
            }
          }
        }
      }

      // ── Verified purchase ─────────────────────────────────────────────────
      const verifiedEl = el.querySelector(
        '[class*="o9Xx3p"], [class*="certified"], [class*="Certified"], [class*="Verified"]'
      )
      const isVerified = !!verifiedEl

      // ── Image URLs (v3.0) ─────────────────────────────────────────────────
      const imageUrls: string[] = []
      el.querySelectorAll("img").forEach((img) => {
        const src = (img as HTMLImageElement).src || (img as HTMLImageElement).dataset.src
        if (src && !src.includes("avatar") && !src.includes("profile") &&
            !src.includes("icon") && !src.includes("star") && !src.includes("sprite")) {
          imageUrls.push(src)
        }
      })

      if (text.length > 0) {
        reviews.push({ text, author, starRating, isVerified, elementId: uniqueId, imageUrls })
      }
    })

    return reviews
  }
}
