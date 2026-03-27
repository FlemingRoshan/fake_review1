# The Trust Engine

A real-time, hybrid AI system that detects fake reviews and bot networks on e-commerce platforms.

## Architecture & Sub-projects

The Trust Engine consists of three core components:

1. **Python FastAPI Backend (`/backend`)**
   - Combines Hugging Face `transformers` sentiment analysis with an XGBoost metadata model.
   - Calculates a live `trust_score` (0-100) and extracts SHAP values to provide dynamic `flag_reason`s (e.g., Velocity Anomaly).
   - Exposes a `POST /api/scan-review` endpoint for scanning and maintains a `ws://.../dashboard-feed` WebSocket for live observability.

2. **Plasmo Chrome Extension (`/extension`)**
   - React-based content script that injects UI directly into the product page.
   - Attaches Emerald Green / Crimson Red trust badges next to user reviews as they browse.
   - Allows users to report inaccuracies back to the ML pipeline.

3. **Next.js Admin Dashboard (`/dashboard`)**
   - A premium B2B command-center built with modern Next.js 15, React, and Tailwind CSS.
   - Features a Dark Mode "Bento Box" layout.
   - Uses `recharts` for charting Scam Velocity over time.
   - Hooks directly into the Python backend's WebSocket to watch threats instantly intercepted in a live feed.

## Setup Instructions

### 1. Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python generate_data.py
python train_xgboost.py
uvicorn main:app --reload --port 8000
```

### 2. Extension
```bash
cd extension
npm install
npm run dev
# Load unpacked from Chrome extensions page -> extension/build/chrome-mv3-dev
```

### 3. Dashboard
```bash
cd dashboard
npm install
npm run build
npm run start
```
Go to `http://localhost:3000` to see the live command center.
