import type { SiteScraper, ScrapedReview, ProductInfo } from "../types"

/**
 * Myntra Review Scraper v3.0
 * Myntra uses relatively stable BEM-ish class names (.user-review-*, .pdp-*)
 * but we add structural fallbacks for resilience.
 */
export class MyntraScraper implements SiteScraper {
  canHandle(url: string): boolean {
    return /myntra\.com/.test(url)
  }

  getProductInfo(): ProductInfo {
    const title =
      document.querySelector(".pdp-name")?.textContent?.trim() ||
      document.querySelector("h1.pdp-title")?.textContent?.trim() ||
      document.querySelector('[class*="pdp-name"]')?.textContent?.trim() ||
      document.querySelector("h1")?.textContent?.trim() ||
      document.title.split("-")[0].trim()

    return {
      name: title.substring(0, 200),
      platform: "myntra",
      url: window.location.href.split("?")[0],
    }
  }

  /**
   * Find the reviews section by looking for headings like "Customer Reviews"
   */
  private findReviewsSection(): Element | null {
    const headings = document.querySelectorAll("h2, h3, div[class*='detailed-reviews']")
    for (const h of headings) {
      const text = h.textContent?.trim() || ""
      if (/customer\s*reviews?|ratings?\s*[&]\s*reviews?/i.test(text)) {
        return h.closest("div[class]")?.parentElement || h.parentElement
      }
    }
    // Try Myntra's known review section container
    return document.querySelector(".detailed-reviews") ||
           document.querySelector('[class*="detailed-reviews"]')
  }

  scrapeReviews(): ScrapedReview[] {
    const reviews: ScrapedReview[] = []

    // ─── Strategy 1: Known Myntra selectors ─────────────────────────────────
    const reviewSelectors = [
      ".user-review",
      ".detailed-reviews-userReview",
      '[class*="userReview"]',
      '[class*="reviewDetails"]',
      '[class*="review-details"]',
      '[class*="ReviewCard"]',
    ]

    let reviewElements: Element[] = []
    for (const selector of reviewSelectors) {
      const els = document.querySelectorAll(selector)
      if (els.length > 0) {
        reviewElements = Array.from(els)
        break
      }
    }

    // ─── Strategy 2: Section-based structural fallback ──────────────────────
    if (reviewElements.length === 0) {
      const section = this.findReviewsSection()
      if (section) {
        const allDivs = section.querySelectorAll("div")
        const candidates: Element[] = []
        allDivs.forEach((div) => {
          const hasRating = div.querySelector(
            '[class*="starRating"], [class*="star-rating"], [class*="ratingStar"], [class*="user-review-rating"]'
          )
          const hasText = div.querySelector(
            '[class*="reviewText"], [class*="review-body"], [class*="reviewBody"], p'
          )
          if (hasRating && hasText && div.children.length >= 2 && div.children.length <= 20) {
            candidates.push(div)
          }
        })
        reviewElements = candidates.filter(
          (c) => !candidates.some((other) => c !== other && c.contains(other))
        )
      }
    }

    // ─── Strategy 3: Broadest structural heuristic ──────────────────────────
    if (reviewElements.length === 0) {
      const allDivs = document.querySelectorAll("div")
      const candidates: Element[] = []
      allDivs.forEach((div) => {
        const hasRating = div.querySelector(
          '[class*="starRating"], [class*="star-rating"], [class*="ratingStar"]'
        )
        const text = div.textContent?.trim() || ""
        const hasSubstantialText = text.length > 30 && text.length < 5000
        if (hasRating && hasSubstantialText && div.children.length >= 2 && div.children.length <= 20) {
          candidates.push(div)
        }
      })
      reviewElements = candidates.filter(
        (c) => !candidates.some((other) => c !== other && c.contains(other))
      )
    }

    reviewElements.forEach((el, index) => {
      const uniqueId = `te-review-${index}-${Date.now()}`
      el.setAttribute("data-trust-engine-id", uniqueId)

      // ── Review text ───────────────────────────────────────────────────────
      const textSelectors = [
        ".user-review-body",
        ".user-review-reviewTextWrapper",
        '[class*="reviewText"]',
        '[class*="review-body"]',
        '[class*="reviewBody"]',
      ]
      let text = ""
      for (const sel of textSelectors) {
        const textEl = el.querySelector(sel)
        if (textEl?.textContent?.trim() && textEl.textContent.trim().length > 5) {
          text = textEl.textContent.trim()
          break
        }
      }
      if (!text) {
        const allText = Array.from(el.querySelectorAll("div, p, span"))
          .filter(e => e.children.length < 3)
          .map((e) => e.textContent?.trim() || "")
          .filter((t) => t.length > 15 && t.length < 3000)
          .sort((a, b) => b.length - a.length)
        text = allText[0] || ""
      }

      // ── Star rating ───────────────────────────────────────────────────────
      const ratingSelectors = [
        ".user-review-starRating",
        '[class*="starRating"]',
        '[class*="star-rating"]',
        '[class*="ratingStar"]',
        '[class*="ratingCount"]',
      ]
      let starRating = 3
      for (const sel of ratingSelectors) {
        const ratingEl = el.querySelector(sel)
        const ratingText = ratingEl?.textContent?.trim()
        if (ratingText && /[\d.]/.test(ratingText)) {
          const parsed = parseFloat(ratingText.match(/[\d.]+/)?.[0] || "3")
          if (parsed >= 1 && parsed <= 5) {
            starRating = parsed
            break
          }
        }
      }

      // ── Author ────────────────────────────────────────────────────────────
      const authorSelectors = [
        ".user-review-left .user-review-userInfo",
        '[class*="userName"]',
        '[class*="user-name"]',
        '[class*="reviewerName"]',
        '[class*="userInfo"]',
      ]
      let author = "Anonymous"
      for (const sel of authorSelectors) {
        const authorEl = el.querySelector(sel)
        const authorText = authorEl?.textContent?.trim()
        if (authorText && authorText.length < 60) {
          author = authorText
          break
        }
      }

      const isVerified = false

      // ── Image URLs (v3.0) ─────────────────────────────────────────────────
      const imageUrls: string[] = []
      el.querySelectorAll("img").forEach((img) => {
        const src = (img as HTMLImageElement).src || (img as HTMLImageElement).dataset.src
        if (src && !src.includes("avatar") && !src.includes("icon") &&
            !src.includes("sprite") && !src.includes("star")) {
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
