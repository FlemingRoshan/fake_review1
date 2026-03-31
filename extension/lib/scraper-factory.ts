import type { SiteScraper } from "./types"
import { AmazonScraper } from "./scrapers/amazon"
import { FlipkartScraper } from "./scrapers/flipkart"
import { MyntraScraper } from "./scrapers/myntra"
import { MeeshoScraper } from "./scrapers/meesho"

/**
 * Strategy Pattern Factory v3.0
 * Returns the appropriate scraper for the current site, or null if unsupported.
 */
const scrapers: SiteScraper[] = [
  new AmazonScraper(),
  new FlipkartScraper(),
  new MyntraScraper(),
  new MeeshoScraper(),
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
  return ["Amazon", "Flipkart", "Myntra", "Meesho"]
}
