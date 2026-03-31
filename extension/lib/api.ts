import type { ScrapedReview, ScanResponse, TrustResult, TruthSummaryResponse, StrictnessLevel } from "./types"

const API_BASE = "http://localhost:8000"

/**
 * Send scraped reviews to the backend for ML analysis.
 * v3.0: Added strictness parameter and image_urls.
 */
export async function scanReviews(
  productName: string,
  platform: string,
  productUrl: string,
  reviews: ScrapedReview[],
  strictness: StrictnessLevel = "normal"
): Promise<ScanResponse> {
  const response = await fetch(`${API_BASE}/api/scan-review`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      product_name: productName,
      platform: platform,
      product_url: productUrl,
      strictness: strictness,
      reviews: reviews.map((r) => ({
        text: r.text,
        author: r.author,
        star_rating: r.starRating,
        is_verified: r.isVerified,
        avg_review_length: r.text.length,
        image_urls: r.imageUrls || [],
      })),
    }),
  })

  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`)
  }

  return response.json()
}

/**
 * Fetch the LLM-generated truth summary for a product.
 */
export async function fetchTruthSummary(productId: string): Promise<TruthSummaryResponse> {
  const response = await fetch(`${API_BASE}/api/truth-summary/${productId}`)
  if (!response.ok) {
    throw new Error(`Truth summary error: ${response.status}`)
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
