import React, { useState } from "react"

const API_BASE = "http://localhost:8000"

interface ScanResult {
  id: number
  ai_trust_score: number
  flag_reason: string
  sentiment: { label: string; confidence: number }
}

function Popup() {
  const [scanning, setScanning] = useState(false)
  const [results, setResults] = useState<ScanResult[]>([])
  const [error, setError] = useState("")

  const handleScan = async () => {
    setScanning(true)
    setError("")

    try {
      // Send message to content script to extract reviews
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })

      if (!tab?.id) {
        setError("No active tab found")
        setScanning(false)
        return
      }

      const response = await chrome.tabs.sendMessage(tab.id, { action: "scanReviews" })

      if (response?.results) {
        setResults(response.results)
      } else {
        setError("No reviews found on this page")
      }
    } catch (err) {
      setError("Could not scan this page. Try reloading.")
    } finally {
      setScanning(false)
    }
  }

  const getTrustColor = (score: number) => {
    if (score >= 60) return "#10b981" // emerald
    if (score >= 40) return "#f59e0b" // amber
    return "#ef4444" // red
  }

  const getTrustLabel = (score: number) => {
    if (score >= 60) return "Genuine"
    if (score >= 40) return "Suspicious"
    return "Likely Fake"
  }

  return (
    <div style={{
      width: 360,
      minHeight: 400,
      background: "linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)",
      color: "#e2e8f0",
      fontFamily: "'Inter', -apple-system, sans-serif",
      padding: 0,
    }}>
      {/* Header */}
      <div style={{
        padding: "20px 24px",
        background: "linear-gradient(135deg, rgba(0,245,212,0.15), rgba(99,102,241,0.1))",
        borderBottom: "1px solid rgba(0,245,212,0.2)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: "linear-gradient(135deg, #00f5d4, #6366f1)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18,
          }}>🛡️</div>
          <div>
            <h1 style={{
              margin: 0, fontSize: 16, fontWeight: 700,
              background: "linear-gradient(135deg, #00f5d4, #6366f1)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>Trust Engine</h1>
            <p style={{ margin: 0, fontSize: 11, color: "#94a3b8" }}>
              Fake Review & Bot Network Detection
            </p>
          </div>
        </div>
      </div>

      {/* Scan Button */}
      <div style={{ padding: "16px 24px" }}>
        <button
          onClick={handleScan}
          disabled={scanning}
          style={{
            width: "100%", padding: "12px 20px",
            background: scanning
              ? "rgba(99,102,241,0.3)"
              : "linear-gradient(135deg, #00f5d4, #6366f1)",
            color: scanning ? "#94a3b8" : "#0f0f23",
            border: "none", borderRadius: 10,
            fontSize: 14, fontWeight: 700,
            cursor: scanning ? "not-allowed" : "pointer",
            transition: "all 0.2s",
          }}
        >
          {scanning ? "⏳ Scanning..." : "🔍 Scan This Page"}
        </button>
      </div>

      {/* Error */}
      {error && (
        <div style={{
          margin: "0 24px 12px", padding: "10px 14px",
          background: "rgba(239,68,68,0.15)",
          border: "1px solid rgba(239,68,68,0.3)",
          borderRadius: 8, fontSize: 12, color: "#fca5a5",
        }}>{error}</div>
      )}

      {/* Results */}
      <div style={{ padding: "0 24px 20px" }}>
        {results.length > 0 && (
          <p style={{ fontSize: 11, color: "#64748b", marginBottom: 8 }}>
            {results.length} review{results.length > 1 ? "s" : ""} analyzed
          </p>
        )}
        {results.map((r, i) => (
          <div key={r.id} style={{
            padding: "12px 14px",
            background: "rgba(255,255,255,0.05)",
            border: `1px solid ${getTrustColor(r.ai_trust_score)}40`,
            borderRadius: 10, marginBottom: 8,
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{
                fontSize: 12, fontWeight: 600,
                color: getTrustColor(r.ai_trust_score),
              }}>
                {getTrustLabel(r.ai_trust_score)}
              </span>
              <span style={{
                fontSize: 18, fontWeight: 800,
                color: getTrustColor(r.ai_trust_score),
              }}>
                {r.ai_trust_score}
              </span>
            </div>
            <p style={{
              fontSize: 11, color: "#94a3b8", margin: "6px 0 0",
              lineHeight: 1.4,
            }}>
              {r.flag_reason}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Popup
