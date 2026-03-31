// ─── TypeScript Interfaces for The Trust Engine Extension v3.0 ────────────────

export type StrictnessLevel = "lenient" | "normal" | "strict"

export interface ScrapedReview {
  text: string
  author: string
  starRating: number
  isVerified: boolean
  elementId: string // Unique identifier for badge injection
  imageUrls?: string[] // v3.0: URLs of images attached to the review
}

export interface ProductInfo {
  name: string
  platform: "amazon" | "flipkart" | "myntra" | "meesho"
  url: string
}

export interface TrustResult {
  review_id: string
  author: string
  star_rating: number
  trust_score: number
  flag_reason: string
  detailed_reason: string
  is_suspicious: boolean
  metadata_score: number
  nlp_score: number
  text_preview: string
  // v2.0 fields
  similarity_score: number
  model_confidence: number
  is_burst_flagged: boolean
  is_template_bot: boolean
  // v3.0 fields
  image_duplicate_flag?: boolean
}

export interface ScanResponse {
  product_id: string
  product_name: string
  platform: string
  reviews_scanned: number
  suspicious_count: number
  burst_detected: boolean
  template_bots_found: number
  results: TrustResult[]
}

export interface TruthSummaryResponse {
  product_id: string
  summary: string
  total_reviews: number
  genuine_count: number
  suspicious_count: number
}

export interface SiteScraper {
  canHandle(url: string): boolean
  scrapeReviews(): ScrapedReview[]
  getProductInfo(): ProductInfo
}
