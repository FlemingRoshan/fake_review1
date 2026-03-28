// ─── TypeScript Interfaces for The Trust Engine Extension ─────────────────────

export interface ScrapedReview {
  text: string
  author: string
  starRating: number
  isVerified: boolean
  elementId: string // Unique identifier for badge injection
}

export interface ProductInfo {
  name: string
  platform: "amazon" | "flipkart" | "myntra"
  url: string
}

export interface TrustResult {
  review_id: string
  author: string
  star_rating: number
  trust_score: number
  flag_reason: string
  is_suspicious: boolean
  metadata_score: number
  nlp_score: number
  text_preview: string
}

export interface ScanResponse {
  product_id: string
  product_name: string
  platform: string
  reviews_scanned: number
  suspicious_count: number
  results: TrustResult[]
}

export interface SiteScraper {
  canHandle(url: string): boolean
  scrapeReviews(): ScrapedReview[]
  getProductInfo(): ProductInfo
}
