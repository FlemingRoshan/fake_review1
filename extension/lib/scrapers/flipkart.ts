import type { SiteScraper, ScrapedReview, ProductInfo } from "../types"

/**
 * Flipkart Review Scraper
 * Handles Flipkart's dynamic class naming with multiple fallback selectors.
 */
export class FlipkartScraper implements SiteScraper {
  canHandle(url: string): boolean {
    return /flipkart\.com/.test(url)
  }

  getProductInfo(): ProductInfo {
    const title =
      document.querySelector(".VU-ZEz")?.textContent?.trim() ||
      document.querySelector("h1 span")?.textContent?.trim() ||
      document.querySelector(".B_NuCI")?.textContent?.trim() ||
      document.title.split("-")[0].trim()

    return {
      name: title.substring(0, 200),
      platform: "flipkart",
      url: window.location.href.split("?")[0],
    }
  }

  scrapeReviews(): ScrapedReview[] {
    const reviews: ScrapedReview[] = []

    // Flipkart review containers - multiple selectors for robustness
    const reviewSelectors = [
      ".col.EPCmJX",     // Main review card
      "div.EKFha-",      // Alternative review container
      ".col._2wzgFH",    // Older layout
    ]

    let reviewElements: Element[] = []
    for (const selector of reviewSelectors) {
      const els = document.querySelectorAll(selector)
      if (els.length > 0) {
        reviewElements = Array.from(els)
        break
      }
    }

    // Fallback: find review blocks by structure
    if (reviewElements.length === 0) {
      reviewElements = Array.from(
        document.querySelectorAll('[class*="review"], [class*="Review"]')
      ).filter(el => el.querySelector('[class*="rating"], [class*="Rating"]'))
    }

    reviewElements.forEach((el, index) => {
      const uniqueId = `te-review-${index}-${Date.now()}`
      el.setAttribute("data-trust-engine-id", uniqueId)

      // Review text
      const textSelectors = [".ZmyHeo", "div.t-ZTKy", ".qwjRop", "div[class='']"]
      let text = ""
      for (const sel of textSelectors) {
        const textEl = el.querySelector(sel)
        if (textEl?.textContent?.trim()) {
          text = textEl.textContent.trim()
          break
        }
      }
      // Fallback: get longest text in the container
      if (!text) {
        const allText = Array.from(el.querySelectorAll("div, p, span"))
          .map(e => e.textContent?.trim() || "")
          .filter(t => t.length > 20)
          .sort((a, b) => b.length - a.length)
        text = allText[0] || ""
      }

      // Star rating
      const ratingSelectors = ["._3LWZlK", ".XQDdHH", "div[class*='rating'] span"]
      let starRating = 3
      for (const sel of ratingSelectors) {
        const ratingEl = el.querySelector(sel)
        const ratingText = ratingEl?.textContent?.trim()
        if (ratingText && /^\d/.test(ratingText)) {
          starRating = parseFloat(ratingText)
          break
        }
      }

      // Author
      const authorSelectors = ["._2sc7ZR", ".row span:first-child", "p[class*='_2sc7ZR']"]
      let author = "Anonymous"
      for (const sel of authorSelectors) {
        const authorEl = el.querySelector(sel)
        if (authorEl?.textContent?.trim()) {
          author = authorEl.textContent.trim()
          break
        }
      }

      // Verified
      const verifiedEl = el.querySelector(".o9Xx3p, [class*='certified'], [class*='Verified']")
      const isVerified = !!verifiedEl

      if (text.length > 0) {
        reviews.push({ text, author, starRating, isVerified, elementId: uniqueId })
      }
    })

    return reviews
  }
}
