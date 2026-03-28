/**
 * Background Service Worker
 * Handles cross-context messaging and scan state management.
 */

export {}

// Keep track of scan state
let scanInProgress = false

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "SCAN_STATUS") {
    sendResponse({ scanning: scanInProgress })
  }
  return true
})

// Log extension installation
chrome.runtime.onInstalled.addListener(() => {
  console.log("🛡️ The Trust Engine installed successfully!")
})
