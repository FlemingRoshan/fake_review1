import type { SiteScraper, ScrapedReview, ProductInfo } from "../types"

/**
 * Meesho Review Scraper v3.0
 * Meesho uses React with styled-components (sc-* classes) which change frequently.
 * We use multiple tiers of detection:
 *   1. Partial class-name matching for current known patterns
 *   2. Structural detection: find repeating blocks with star + comment pattern
 *   3. Broadest fallback for new layouts
 */
export class MeeshoScraper implements SiteScraper {
  canHandle(url: string): boolean {
    return /meesho\.com/.test(url)
  }

  getProductInfo(): ProductInfo {
    const title =
      document.querySelector('[class*="ProductDescription"] h1')?.textContent?.trim() ||
      document.querySelector('[class*="product-title"]')?.textContent?.trim() ||
      document.querySelector("h1 span")?.textContent?.trim() ||
      document.querySelector("h1")?.textContent?.trim() ||
      document.title.split("-")[0].trim()

    return {
      name: title.substring(0, 200),
      platform: "meesho",
      url: window.location.href.split("?")[0],
    }
  }

  /**
   * Find the reviews section by looking for headings like "Product Reviews"
   */
  private findReviewsSection(): Element | null {
    const headings = document.querySelectorAll("h2, h3, p, span, div")
    for (const h of headings) {
      const text = h.textContent?.trim() || ""
      // Meesho uses "Product Reviews" or "Reviews" as section headers
      if (/^product\s*reviews?$/i.test(text) || /^customer\s*reviews?$/i.test(text)) {
        // Walk up to find the section container
        let parent = h.parentElement
        for (let i = 0; i < 3 && parent; i++) {
          if (parent.children.length > 3) return parent
          parent = parent.parentElement
        }
        return h.parentElement
      }
    }
    return null
  }

  /**
   * Check if an element looks like a Meesho review card.
   */
  private isReviewCard(el: Element): boolean {
    const text = el.textContent?.trim() || ""
    if (text.length < 10 || text.length > 5000) return false
    if (el.children.length < 2 || el.children.length > 20) return false

    // Must contain a rating pattern (number 1-5 or star icons)
    const hasRating = !!el.querySelector(
      '[class*="star"], [class*="Star"], [class*="rating"], [class*="Rating"], [class*="Badge"]'
    ) || this.findRatingInElement(el) !== null

    // Must contain text content (review comment)
    const hasText = Array.from(el.querySelectorAll("span, p, div"))
      .some(child => {
        const t = child.textContent?.trim() || ""
        return t.length > 10 && t.length < 2000 && child.children.length < 3
      })

    return hasRating && hasText
  }

  /**
   * Find a numeric rating (1-5) in an element.
   */
  private findRatingInElement(el: Element): number | null {
    const candidates = el.querySelectorAll("span, div")
    for (const c of candidates) {
      const text = c.textContent?.trim() || ""
      if (/^[1-5](\.\d)?$/.test(text) && c.children.length <= 1) {
        return parseFloat(text)
      }
    }
    return null
  }

  scrapeReviews(): ScrapedReview[] {
    const reviews: ScrapedReview[] = []

    // ─── Strategy 1: Known Meesho selectors ─────────────────────────────────
    const reviewSelectors = [
      '[class*="ReviewCard"]',
      '[class*="review-card"]',
      '[class*="ProductReview"] > div',
      '[class*="reviewContent"]',
      '[class*="ReviewList"] > div',
    ]

    let reviewElements: Element[] = []
    for (const selector of reviewSelectors) {
      const els = document.querySelectorAll(selector)
      if (els.length > 0) {
        reviewElements = Array.from(els).filter(el => {
          const text = el.textContent?.trim() || ""
          return text.length > 10 && el.children.length >= 2
        })
        if (reviewElements.length > 0) break
      }
    }

    // ─── Strategy 2: Section-based structural detection ─────────────────────
    if (reviewElements.length === 0) {
      const section = this.findReviewsSection()
      if (section) {
        // Find direct children that look like review cards
        const children = section.querySelectorAll(":scope > div")
        reviewElements = Array.from(children).filter(el => this.isReviewCard(el))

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
      reviewElements = candidates.filter(c =>
        !candidates.some(other => c !== other && c.contains(other))
      )
    }

    reviewElements.forEach((el, index) => {
      const uniqueId = `te-review-${index}-${Date.now()}`
      el.setAttribute("data-trust-engine-id", uniqueId)

      // ── Review text ───────────────────────────────────────────────────────
      const textSelectors = [
        '[class*="ReviewText"]',
        '[class*="review-text"]',
        '[class*="Comment"]',
        '[class*="comment"]',
        '[class*="reviewContent"] p',
        'p[class*="Text"]',
      ]
      let text = ""
      for (const sel of textSelectors) {
        const textEl = el.querySelector(sel)
        if (textEl?.textContent?.trim() && textEl.textContent.trim().length > 5) {
          text = textEl.textContent.trim()
          break
        }
      }
      // Structural fallback: longest text block
      if (!text) {
        const allText = Array.from(el.querySelectorAll("p, span, div"))
          .filter(e => e.children.length < 3)
          .map((e) => e.textContent?.trim() || "")
          .filter((t) => t.length > 10 && t.length < 2000)
          .sort((a, b) => b.length - a.length)
        text = allText[0] || ""
      }

      // ── Star rating ───────────────────────────────────────────────────────
      const ratingSelectors = [
        '[class*="RatingCount"]',
        '[class*="star-rating"]',
        '[class*="StarRating"]',
        '[class*="Badge"]',
        '[class*="rating"] span:first-child',
      ]
      let starRating = 3
      for (const sel of ratingSelectors) {
        const ratingEl = el.querySelector(sel)
        const ratingText = ratingEl?.textContent?.trim()
        if (ratingText && /^\d/.test(ratingText)) {
          const parsed = parseFloat(ratingText)
          if (parsed >= 1 && parsed <= 5) {
            starRating = parsed
            break
          }
        }
      }
      // Structural fallback: count filled star icons
      if (starRating === 3) {
        const found = this.findRatingInElement(el)
        if (found !== null) starRating = found
      }
      if (starRating === 3) {
        const filledStars = el.querySelectorAll(
          '[class*="star"][class*="filled"], [class*="Star"][class*="active"], svg[fill="currentColor"]'
        )
        if (filledStars.length > 0 && filledStars.length <= 5) {
          starRating = filledStars.length
        }
      }

      // ── Author ────────────────────────────────────────────────────────────
      const authorSelectors = [
        '[class*="ReviewerName"]',
        '[class*="reviewer-name"]',
        '[class*="userName"]',
        '[class*="UserName"]',
        '[class*="Name"]',
        '[class*="name"]',
      ]
      let author = "Anonymous"
      for (const sel of authorSelectors) {
        const authorEl = el.querySelector(sel)
        const authorText = authorEl?.textContent?.trim()
        if (authorText && authorText.length > 1 && authorText.length < 50 &&
            !authorText.match(/^\d/) && !authorText.match(/^(Helpful|Report|Product)/i)) {
          author = authorText
          break
        }
      }

      // ── Image URLs (v3.0) ─────────────────────────────────────────────────
      const imageUrls: string[] = []
      el.querySelectorAll("img").forEach((img) => {
        const src = (img as HTMLImageElement).src || (img as HTMLImageElement).dataset.src
        if (src && !src.includes("avatar") && !src.includes("icon") &&
            !src.includes("star") && !src.includes("sprite") && !src.includes("profile")) {
          imageUrls.push(src)
        }
      })

      // Meesho doesn't have verified purchase badges
      const isVerified = false

      if (text.length > 0) {
        reviews.push({ text, author, starRating, isVerified, elementId: uniqueId, imageUrls })
      }
    })

    return reviews
  }
}
