import type { SiteScraper } from "./types"
import { AmazonScraper } from "./scrapers/amazon"
import { FlipkartScraper } from "./scrapers/flipkart"
import { MyntraScraper } from "./scrapers/myntra"

/**
 * Strategy Pattern Factory
 * Returns the appropriate scraper for the current site, or null if unsupported.
 */
const scrapers: SiteScraper[] = [
  new AmazonScraper(),
  new FlipkartScraper(),
  new MyntraScraper(),
]

export function getScraperForUrl(url: string): SiteScraper | null {
  for (const scraper of scrapers) {
    if (scraper.canHandle(url)) {
      return scraper
    }
  }
  return null
}

export function getSupportedPlatforms(): string[] {
  return ["Amazon", "Flipkart", "Myntra"]
}
