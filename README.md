# 🛡️ The Trust Engine

> **Real-time Hybrid AI Fake Review Detection** across Amazon, Flipkart & Myntra

[![Python](https://img.shields.io/badge/Python-3.10+-3776AB?style=flat-square&logo=python&logoColor=white)](https://python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)](https://nextjs.org)
[![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-4285F4?style=flat-square&logo=google-chrome&logoColor=white)](https://developer.chrome.com/docs/extensions/)
[![XGBoost](https://img.shields.io/badge/XGBoost-ML-blue?style=flat-square)](https://xgboost.readthedocs.io)
[![HuggingFace](https://img.shields.io/badge/🤗_HuggingFace-Transformers-yellow?style=flat-square)](https://huggingface.co/transformers/)

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Chrome Extension (Plasmo)                 │
│  ┌─────────┐  ┌──────────────┐  ┌────────────────────────┐ │
│  │ Start   │→ │ Strategy     │→ │ Badge Injector         │ │
│  │ Scan    │  │ Pattern      │  │ ✅ Genuine / 🚨 Flagged │ │
│  │ Button  │  │ Scraper      │  │ + Report Inaccuracy    │ │
│  └─────────┘  └──────────────┘  └────────────────────────┘ │
│                    Amazon│Flipkart│Myntra                    │
└───────────────────────────┬─────────────────────────────────┘
                            │ POST /api/scan-review
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                   FastAPI Backend (:8000)                    │
│  ┌───────────────┐  ┌────────────────┐  ┌───────────────┐  │
│  │ XGBoost       │  │ DistilBERT     │  │ SHAP          │  │
│  │ Metadata      │  │ NLP Sentiment  │  │ Explainer     │  │
│  │ Model (40%)   │  │ Pipeline (60%) │  │               │  │
│  └───────┬───────┘  └───────┬────────┘  └───────┬───────┘  │
│          └──────────────────┴────────────────────┘          │
│                    Hybrid Trust Score                        │
│                    + SQLite Storage                          │
│                    + WebSocket Broadcast                     │
└───────────────────────────┬─────────────────────────────────┘
                            │ WebSocket /ws
                            ▼
┌─────────────────────────────────────────────────────────────┐
│               Next.js Dashboard (:3000)                     │
│  ┌────────────┐ ┌──────────┐ ┌────────────┐ ┌───────────┐  │
│  │ Live Feed  │ │ Rating   │ │ Trust      │ │ Review    │  │
│  │ (Real-time)│ │ Analysis │ │ Donut      │ │ Table     │  │
│  └────────────┘ └──────────┘ └────────────┘ └───────────┘  │
│              Bento Box Layout • Dark Neon Theme             │
└─────────────────────────────────────────────────────────────┘
```

---

## 🚀 Quick Start

### Prerequisites
- Python 3.10+
- Node.js 18+
- npm

### 1. Backend (Terminal 1)
```bash
cd backend
pip install -r requirements.txt
python ml/generate_synthetic.py    # Generate 1,000 training samples
python ml/train_xgboost.py         # Train XGBoost (>95% accuracy)
python main.py                     # Start FastAPI on :8000
```

### 2. Dashboard (Terminal 2)
```bash
cd dashboard
npm install
npm run dev                        # Start Next.js on :3000
```

### 3. Chrome Extension (Terminal 3)
```bash
cd extension
npm install
npm run dev                        # Build extension with hot-reload
```
Then load the extension in Chrome:
1. Navigate to `chrome://extensions/`
2. Enable **Developer Mode** (top right)
3. Click **Load Unpacked** → select `extension/build/chrome-mv3-dev`

### 4. Test End-to-End
1. Open the Dashboard at **http://localhost:3000**
2. Navigate to any Amazon/Flipkart/Myntra product page
3. Click the Trust Engine extension icon → **Start Scan**
4. Watch badges appear on reviews + live feed update on the dashboard!

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/health` | Health check + model status |
| `POST` | `/api/scan-review` | Submit reviews for ML analysis |
| `GET` | `/api/products` | List all scanned products |
| `GET` | `/api/products/{id}/reviews` | Reviews + metrics for a product |
| `PATCH` | `/api/reviews/{id}/report` | Report inaccuracy (human review) |
| `WS` | `/ws` | Real-time dashboard updates |

---

## 🧠 ML Pipeline

### XGBoost Metadata Model (40% weight)
Trained on 1,000 synthetic user profiles to detect bot patterns:
- **Account age** — Bots have young accounts (1-30 days)
- **Post velocity** — Bots post 5-50 reviews/day vs 0.1-2/day
- **Verified status** — 90% of bots are unverified
- **Review length** — Bots write very short reviews
- **Rating variance** — Bots give suspiciously consistent ratings

### DistilBERT NLP Model (60% weight)
Pre-trained sentiment analysis with custom anomaly rules:
- Sentiment-rating contradictions
- Suspiciously short extreme reviews
- Repetitive language patterns
- Spam indicators (URLs, excessive caps)

### SHAP Explainability
Every flag includes a human-readable reason:
> *"Unverified buyer + Account is only 3 days old + Very short reviews"*

---

## 🎨 Tech Stack

| Component | Technology |
|-----------|-----------|
| Backend | Python, FastAPI, Uvicorn, SQLite |
| ML | XGBoost, scikit-learn, SHAP |
| NLP | HuggingFace Transformers, DistilBERT |
| Extension | Plasmo (React), TypeScript, Tailwind |
| Dashboard | Next.js 14, React, Recharts, Tailwind |
| Real-time | WebSockets |
| Database | SQLite (aiosqlite) |

---

## 🏆 Hackathon Team

Built with ☕ and 🤖 for the hackathon.

**The Trust Engine** — *Because every review deserves truth.*
