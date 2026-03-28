import type { SiteScraper, ScrapedReview, ProductInfo } from "../types"

/**
 * Myntra Review Scraper
 * Handles Myntra's review structure for fashion products.
 */
export class MyntraScraper implements SiteScraper {
  canHandle(url: string): boolean {
    return /myntra\.com/.test(url)
  }

  getProductInfo(): ProductInfo {
    const title =
      document.querySelector(".pdp-name")?.textContent?.trim() ||
      document.querySelector("h1.pdp-title")?.textContent?.trim() ||
      document.title.split("-")[0].trim()

    return {
      name: title.substring(0, 200),
      platform: "myntra",
      url: window.location.href.split("?")[0],
    }
  }

  scrapeReviews(): ScrapedReview[] {
    const reviews: ScrapedReview[] = []

    const reviewSelectors = [
      ".user-review",
      ".detailed-reviews-userReview",
      '[class*="userReview"]',
    ]

    let reviewElements: Element[] = []
    for (const selector of reviewSelectors) {
      const els = document.querySelectorAll(selector)
      if (els.length > 0) {
        reviewElements = Array.from(els)
        break
      }
    }

    reviewElements.forEach((el, index) => {
      const uniqueId = `te-review-${index}-${Date.now()}`
      el.setAttribute("data-trust-engine-id", uniqueId)

      // Review text
      const textEl = el.querySelector(
        ".user-review-body, .user-review-reviewTextWrapper, [class*='reviewText']"
      )
      const text = textEl?.textContent?.trim() || ""

      // Star rating
      const ratingEl = el.querySelector(
        ".user-review-starRating, [class*='starRating']"
      )
      const ratingText = ratingEl?.textContent?.trim() || "3"
      const starRating = parseFloat(ratingText.match(/[\d.]+/)?.[0] || "3")

      // Author
      const authorEl = el.querySelector(
        ".user-review-left .user-review-userInfo, [class*='userName']"
      )
      const author = authorEl?.textContent?.trim() || "Anonymous"

      // Myntra doesn't have verified purchase badges typically
      const isVerified = false

      if (text.length > 0) {
        reviews.push({ text, author, starRating, isVerified, elementId: uniqueId })
      }
    })

    return reviews
  }
}
