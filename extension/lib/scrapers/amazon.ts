import type { SiteScraper, ScrapedReview, ProductInfo } from "../types"

/**
 * Amazon Review Scraper v3.0
 * Targets Amazon product review pages with image URL extraction.
 */
export class AmazonScraper implements SiteScraper {
  canHandle(url: string): boolean {
    return /amazon\.(com|in|co\.uk|de|fr|ca|co\.jp)/.test(url)
  }

  getProductInfo(): ProductInfo {
    const title =
      document.querySelector("#productTitle")?.textContent?.trim() ||
      document.querySelector(".product-title-word-break")?.textContent?.trim() ||
      document.title.split(":")[0].trim()

    return {
      name: title.substring(0, 200),
      platform: "amazon",
      url: window.location.href.split("?")[0],
    }
  }

  scrapeReviews(): ScrapedReview[] {
    const reviews: ScrapedReview[] = []
    const reviewElements = document.querySelectorAll('[data-hook="review"]')

    reviewElements.forEach((el, index) => {
      const uniqueId = `te-review-${index}-${Date.now()}`
      el.setAttribute("data-trust-engine-id", uniqueId)

      // Extract review text
      const textEl = el.querySelector('[data-hook="review-body"]')
      const text = textEl?.textContent?.trim() || ""

      // Extract author
      const authorEl = el.querySelector(".a-profile-name")
      const author = authorEl?.textContent?.trim() || "Anonymous"

      // Extract star rating
      const starsEl = el.querySelector('[data-hook="review-star-rating"], [data-hook="cmps-review-star-rating"]')
      const starsText = starsEl?.textContent || "3"
      const starRating = parseFloat(starsText.match(/[\d.]+/)?.[0] || "3")

      // Check verified purchase
      const verifiedEl = el.querySelector('[data-hook="avp-badge"], .a-color-state')
      const isVerified = !!verifiedEl?.textContent?.toLowerCase().includes("verified")

      // Image URLs (v3.0)
      const imageUrls: string[] = []
      const images = el.querySelectorAll(
        '[data-hook="review-image-tile"] img, .review-image-tile-section img, .cr-lightbox-image-thumbnail img'
      )
      images.forEach((img) => {
        const src = (img as HTMLImageElement).src || (img as HTMLImageElement).dataset.src
        if (src) {
          // Get full-res version if available (Amazon uses _SY88_ for thumbnails)
          const fullRes = src.replace(/_SY\d+_/, "_SY500_")
          imageUrls.push(fullRes)
        }
      })

      if (text.length > 0) {
        reviews.push({ text, author, starRating, isVerified, elementId: uniqueId, imageUrls })
      }
    })

    return reviews
  }
}
