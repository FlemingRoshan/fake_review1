import type { PlasmoCSConfig } from "plasmo"

export const config: PlasmoCSConfig = {
  matches: [
    "https://*.amazon.com/*",
    "https://*.amazon.in/*",
    "https://*.amazon.co.uk/*",
    "https://*.flipkart.com/*",
    "https://*.myntra.com/*",
  ],
  run_at: "document_idle",
}

/**
 * Trust Badge Content Script
 * Listens for scan results from the popup and injects badges next to reviews.
 */

interface BadgeData {
  elementId: string
  trust_score: number
  is_suspicious: boolean
  flag_reason: string
  review_id: string
}

// Listen for badge injection messages from popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "INJECT_BADGES") {
    const { results, reviews } = message

    results.forEach((result: any, index: number) => {
      const review = reviews[index]
      if (!review) return

      const targetEl = document.querySelector(
        `[data-trust-engine-id="${review.elementId}"]`
      )
      if (!targetEl) return

      // Remove existing badge if re-scanning
      const existingBadge = targetEl.querySelector(".te-trust-badge")
      if (existingBadge) existingBadge.remove()

      // Create and inject badge
      const badge = createBadge({
        elementId: review.elementId,
        trust_score: result.trust_score,
        is_suspicious: result.is_suspicious,
        flag_reason: result.flag_reason,
        review_id: result.review_id,
      })

      targetEl.style.position = "relative"
      targetEl.insertBefore(badge, targetEl.firstChild)
    })

    sendResponse({ success: true, injected: results.length })
  }
  return true
})

/**
 * Create a Trust Badge DOM element.
 */
function createBadge(data: BadgeData): HTMLDivElement {
  const badge = document.createElement("div")
  badge.className = "te-trust-badge"

  const isGenuine = !data.is_suspicious
  const scorePercent = Math.round(data.trust_score * 100)

  badge.innerHTML = `
    <style>
      .te-trust-badge {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 14px;
        margin: 8px 0;
        border-radius: 8px;
        font-family: 'Inter', -apple-system, sans-serif;
        font-size: 13px;
        line-height: 1.4;
        animation: teBadgeFadeIn 0.4s ease;
        border-left: 4px solid;
        ${isGenuine
          ? `background: linear-gradient(90deg, rgba(0,255,136,0.08), rgba(0,255,136,0.02));
             border-left-color: #00ff88;
             color: #1a7a4a;`
          : `background: linear-gradient(90deg, rgba(255,51,102,0.08), rgba(255,51,102,0.02));
             border-left-color: #ff3366;
             color: #a83252;`
        }
      }
      .te-trust-badge .te-icon {
        font-size: 18px;
        flex-shrink: 0;
      }
      .te-trust-badge .te-content {
        flex: 1;
      }
      .te-trust-badge .te-label {
        font-weight: 700;
        font-size: 13px;
      }
      .te-trust-badge .te-reason {
        font-size: 11px;
        opacity: 0.8;
        margin-top: 2px;
      }
      .te-trust-badge .te-score {
        font-weight: 800;
        font-size: 14px;
        ${isGenuine ? 'color: #00cc6a;' : 'color: #ff3366;'}
      }
      .te-trust-badge .te-report-btn {
        background: none;
        border: 1px solid rgba(128,128,128,0.3);
        border-radius: 4px;
        padding: 2px 6px;
        font-size: 10px;
        color: #888;
        cursor: pointer;
        margin-left: 8px;
        transition: all 0.2s;
      }
      .te-trust-badge .te-report-btn:hover {
        border-color: #ffaa00;
        color: #ffaa00;
      }
      @keyframes teBadgeFadeIn {
        from { opacity: 0; transform: translateX(-10px); }
        to { opacity: 1; transform: translateX(0); }
      }
    </style>
    <span class="te-icon">${isGenuine ? "✅" : "🚨"}</span>
    <div class="te-content">
      <div class="te-label">${isGenuine ? "Genuine Review" : "Suspicious Review"}</div>
      ${!isGenuine ? `<div class="te-reason">Reason: ${data.flag_reason}</div>` : ""}
    </div>
    <span class="te-score">${scorePercent}%</span>
    <button class="te-report-btn" data-review-id="${data.review_id}">Report</button>
  `

  // Report button handler
  const reportBtn = badge.querySelector(".te-report-btn") as HTMLButtonElement
  if (reportBtn) {
    reportBtn.addEventListener("click", async (e) => {
      e.stopPropagation()
      try {
        const response = await fetch(
          `http://localhost:8000/api/reviews/${data.review_id}/report`,
          { method: "PATCH", headers: { "Content-Type": "application/json" } }
        )
        if (response.ok) {
          reportBtn.textContent = "Reported ✓"
          reportBtn.style.color = "#00ff88"
          reportBtn.style.borderColor = "#00ff88"
          reportBtn.disabled = true
        }
      } catch {
        reportBtn.textContent = "Failed"
        reportBtn.style.color = "#ff3366"
      }
    })
  }

  return badge
}
