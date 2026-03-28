import type { ScrapedReview, ScanResponse, TrustResult } from "./types"

const API_BASE = "http://localhost:8000"

/**
 * Send scraped reviews to the backend for ML analysis.
 */
export async function scanReviews(
  productName: string,
  platform: string,
  productUrl: string,
  reviews: ScrapedReview[]
): Promise<ScanResponse> {
  const response = await fetch(`${API_BASE}/api/scan-review`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      product_name: productName,
      platform: platform,
      product_url: productUrl,
      reviews: reviews.map((r) => ({
        text: r.text,
        author: r.author,
        star_rating: r.starRating,
        is_verified: r.isVerified,
        avg_review_length: r.text.length,
      })),
    }),
  })

  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`)
  }

  return response.json()
}

/**
 * Report a review as inaccurately flagged.
 */
export async function reportInaccuracy(reviewId: string): Promise<void> {
  const response = await fetch(`${API_BASE}/api/reviews/${reviewId}/report`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ reason: "User reported inaccuracy" }),
  })

  if (!response.ok) {
    throw new Error(`Report failed: ${response.status}`)
  }
}

/**
 * Health check for the backend.
 */
export async function checkHealth(): Promise<boolean> {
  try {
    const response = await fetch(`${API_BASE}/health`)
    const data = await response.json()
    return data.status === "healthy"
  } catch {
    return false
  }
}
