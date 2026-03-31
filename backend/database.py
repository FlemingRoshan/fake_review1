"""
The Trust Engine v2.0 — Database Layer
SQLite with aiosqlite for async FastAPI operations.
Upgraded schema with similarity, clustering, burst detection, model metrics, and reviewer graph.
"""
import hashlib
import json

import aiosqlite
import uuid
import os
from datetime import datetime

DB_PATH = os.path.join(os.path.dirname(__file__), "trust_engine.db")


async def get_db():
    db = await aiosqlite.connect(DB_PATH)
    db.row_factory = aiosqlite.Row
    await db.execute("PRAGMA journal_mode=WAL")
    await db.execute("PRAGMA foreign_keys=ON")
    return db


async def init_db():
    """Create tables if they don't exist — v3.1 schema."""
    db = await get_db()
    try:
        await db.executescript("""
            CREATE TABLE IF NOT EXISTS products (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                platform TEXT NOT NULL CHECK(platform IN ('amazon', 'flipkart', 'myntra', 'meesho')),
                url TEXT,
                created_at TEXT DEFAULT (datetime('now'))
            );

            CREATE TABLE IF NOT EXISTS reviews (
                id TEXT PRIMARY KEY,
                product_id TEXT NOT NULL,
                text TEXT NOT NULL,
                text_hash TEXT,
                author TEXT DEFAULT 'Anonymous',
                star_rating REAL CHECK(star_rating >= 1 AND star_rating <= 5),
                is_verified INTEGER DEFAULT 0,
                ai_trust_score REAL CHECK(ai_trust_score >= 0 AND ai_trust_score <= 1),
                flag_reason TEXT DEFAULT '',
                detailed_reason TEXT DEFAULT '',
                is_human_reviewed INTEGER DEFAULT 0,
                metadata_score REAL DEFAULT 0,
                nlp_score REAL DEFAULT 0,
                similarity_score REAL DEFAULT 0.0,
                cluster_id INTEGER DEFAULT -1,
                model_confidence REAL DEFAULT 0.0,
                ensemble_metadata_prob REAL DEFAULT 0.0,
                ensemble_nlp_prob REAL DEFAULT 0.0,
                is_burst_flagged INTEGER DEFAULT 0,
                is_template_bot INTEGER DEFAULT 0,
                created_at TEXT DEFAULT (datetime('now')),
                FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
            );

            CREATE TABLE IF NOT EXISTS model_metrics (
                id TEXT PRIMARY KEY,
                timestamp TEXT DEFAULT (datetime('now')),
                accuracy REAL,
                precision_score REAL,
                recall REAL,
                f1_score REAL,
                confusion_matrix TEXT,
                dataset_size INTEGER,
                model_version TEXT DEFAULT 'v2.0'
            );

            CREATE TABLE IF NOT EXISTS reviewer_edges (
                id TEXT PRIMARY KEY,
                reviewer_a TEXT NOT NULL,
                reviewer_b TEXT NOT NULL,
                shared_products INTEGER DEFAULT 0,
                similarity_score REAL DEFAULT 0.0,
                created_at TEXT DEFAULT (datetime('now'))
            );

            CREATE TABLE IF NOT EXISTS burst_events (
                id TEXT PRIMARY KEY,
                product_id TEXT NOT NULL,
                window_start TEXT,
                window_end TEXT,
                review_count INTEGER,
                avg_trust_score REAL,
                created_at TEXT DEFAULT (datetime('now')),
                FOREIGN KEY (product_id) REFERENCES products(id)
            );

            CREATE INDEX IF NOT EXISTS idx_reviews_product ON reviews(product_id);
            CREATE INDEX IF NOT EXISTS idx_reviews_trust ON reviews(ai_trust_score);
            CREATE INDEX IF NOT EXISTS idx_reviews_dedup ON reviews(product_id, text_hash);
            CREATE INDEX IF NOT EXISTS idx_reviews_cluster ON reviews(cluster_id);
            CREATE INDEX IF NOT EXISTS idx_reviews_burst ON reviews(is_burst_flagged);
            CREATE INDEX IF NOT EXISTS idx_reviews_similarity ON reviews(similarity_score);
            CREATE INDEX IF NOT EXISTS idx_reviewer_edges_a ON reviewer_edges(reviewer_a);
            CREATE INDEX IF NOT EXISTS idx_reviewer_edges_b ON reviewer_edges(reviewer_b);
        """)
        
        # v3.1 migration: add detailed_reason column if upgrading from v2.0
        try:
            await db.execute("ALTER TABLE reviews ADD COLUMN detailed_reason TEXT DEFAULT ''")
            await db.commit()
            print("  ↳ Migrated: added detailed_reason column")
        except Exception:
            pass  # Column already exists
        
        await db.commit()
        print("✅ Database v3.1 initialized successfully!")
    finally:
        await db.close()


async def upsert_product(name: str, platform: str, url: str = "") -> str:
    """Insert or update a product. Returns the product ID."""
    db = await get_db()
    try:
        async with db.execute(
            "SELECT id FROM products WHERE url = ? AND platform = ?", (url, platform)
        ) as cursor:
            row = await cursor.fetchone()
            if row:
                return row[0]

        product_id = str(uuid.uuid4())
        await db.execute(
            "INSERT INTO products (id, name, platform, url) VALUES (?, ?, ?, ?)",
            (product_id, name, platform, url),
        )
        await db.commit()
        return product_id
    finally:
        await db.close()


async def insert_review(
    product_id: str,
    text: str,
    author: str,
    star_rating: float,
    is_verified: bool,
    ai_trust_score: float,
    flag_reason: str,
    metadata_score: float,
    nlp_score: float,
    similarity_score: float = 0.0,
    cluster_id: int = -1,
    model_confidence: float = 0.0,
    ensemble_metadata_prob: float = 0.0,
    ensemble_nlp_prob: float = 0.0,
    is_burst_flagged: bool = False,
    is_template_bot: bool = False,
    detailed_reason: str = "",
) -> str:
    """Insert a scored review. Returns the review ID. Skips duplicates."""
    db = await get_db()
    try:
        text_hash = hashlib.md5((text + product_id).encode()).hexdigest()
        async with db.execute(
            "SELECT id FROM reviews WHERE product_id = ? AND text_hash = ?",
            (product_id, text_hash),
        ) as cursor:
            existing = await cursor.fetchone()
            if existing:
                return existing[0]

        review_id = str(uuid.uuid4())
        await db.execute(
            """INSERT INTO reviews 
            (id, product_id, text, text_hash, author, star_rating, is_verified, 
             ai_trust_score, flag_reason, detailed_reason, is_human_reviewed,
             metadata_score, nlp_score,
             similarity_score, cluster_id, model_confidence,
             ensemble_metadata_prob, ensemble_nlp_prob,
             is_burst_flagged, is_template_bot)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
            (
                review_id, product_id, text, text_hash, author, star_rating,
                1 if is_verified else 0,
                ai_trust_score, flag_reason, detailed_reason,
                metadata_score, nlp_score,
                similarity_score, cluster_id, model_confidence,
                ensemble_metadata_prob, ensemble_nlp_prob,
                1 if is_burst_flagged else 0,
                1 if is_template_bot else 0,
            ),
        )
        await db.commit()
        return review_id
    finally:
        await db.close()


async def get_reviews_by_product(product_id: str) -> list[dict]:
    """Get all reviews for a product — v3.1 with detailed_reason."""
    db = await get_db()
    try:
        async with db.execute(
            """SELECT id, text, author, star_rating, is_verified, ai_trust_score,
                      flag_reason, is_human_reviewed, metadata_score, nlp_score,
                      similarity_score, cluster_id, model_confidence,
                      is_burst_flagged, is_template_bot, created_at,
                      COALESCE(detailed_reason, '') as detailed_reason
               FROM reviews WHERE product_id = ? ORDER BY created_at DESC""",
            (product_id,),
        ) as cursor:
            rows = await cursor.fetchall()
            return [
                {
                    "id": row[0], "text": row[1], "author": row[2],
                    "star_rating": row[3], "is_verified": bool(row[4]),
                    "ai_trust_score": row[5], "flag_reason": row[6],
                    "is_human_reviewed": bool(row[7]),
                    "metadata_score": row[8], "nlp_score": row[9],
                    "similarity_score": row[10], "cluster_id": row[11],
                    "model_confidence": row[12],
                    "is_burst_flagged": bool(row[13]),
                    "is_template_bot": bool(row[14]),
                    "created_at": row[15],
                    "detailed_reason": row[16] or "",
                }
                for row in rows
            ]
    finally:
        await db.close()


async def get_all_products() -> list[dict]:
    """Get all products with review counts."""
    db = await get_db()
    try:
        async with db.execute(
            """SELECT p.id, p.name, p.platform, p.url, p.created_at,
                      COUNT(r.id) as review_count,
                      AVG(r.ai_trust_score) as avg_trust_score
               FROM products p
               LEFT JOIN reviews r ON r.product_id = p.id
               GROUP BY p.id ORDER BY p.created_at DESC"""
        ) as cursor:
            rows = await cursor.fetchall()
            return [
                {
                    "id": row[0], "name": row[1], "platform": row[2],
                    "url": row[3], "created_at": row[4],
                    "review_count": row[5],
                    "avg_trust_score": round(row[6], 3) if row[6] else None,
                }
                for row in rows
            ]
    finally:
        await db.close()


async def get_product_metrics(product_id: str) -> dict:
    """Get aggregated metrics for a product — v2.0 with burst/template counts."""
    db = await get_db()
    try:
        async with db.execute(
            """SELECT 
                COUNT(*) as total,
                AVG(star_rating) as avg_stars,
                AVG(CASE WHEN ai_trust_score >= 0.5 THEN star_rating END) as adjusted_stars,
                SUM(CASE WHEN ai_trust_score < 0.5 THEN 1 ELSE 0 END) as suspicious_count,
                AVG(ai_trust_score) as avg_trust,
                SUM(CASE WHEN is_human_reviewed = 1 THEN 1 ELSE 0 END) as human_reviewed,
                SUM(CASE WHEN is_burst_flagged = 1 THEN 1 ELSE 0 END) as burst_flagged_count,
                SUM(CASE WHEN is_template_bot = 1 THEN 1 ELSE 0 END) as template_bot_count,
                AVG(model_confidence) as avg_confidence
            FROM reviews WHERE product_id = ?""",
            (product_id,),
        ) as cursor:
            row = await cursor.fetchone()
            return {
                "total_reviews": row[0] or 0,
                "original_rating": round(row[1], 2) if row[1] else 0,
                "adjusted_rating": round(row[2], 2) if row[2] else 0,
                "suspicious_count": row[3] or 0,
                "avg_trust_score": round(row[4], 3) if row[4] else 0,
                "human_reviewed": row[5] or 0,
                "burst_flagged_count": row[6] or 0,
                "template_bot_count": row[7] or 0,
                "avg_confidence": round(row[8], 3) if row[8] else 0,
            }
    finally:
        await db.close()


async def update_human_review(review_id: str) -> bool:
    """Mark a review as human-reviewed (reported inaccuracy)."""
    db = await get_db()
    try:
        await db.execute(
            "UPDATE reviews SET is_human_reviewed = 1 WHERE id = ?", (review_id,)
        )
        await db.commit()
        return True
    finally:
        await db.close()


# ─── v2.0: Model Metrics ──────────────────────────────────────────────────────

async def insert_model_metrics(
    accuracy: float, precision: float, recall: float, f1: float,
    confusion_matrix: dict, dataset_size: int, model_version: str = "v2.0"
) -> str:
    """Store model training/evaluation metrics."""
    db = await get_db()
    try:
        metric_id = str(uuid.uuid4())
        await db.execute(
            """INSERT INTO model_metrics 
            (id, accuracy, precision_score, recall, f1_score, confusion_matrix, dataset_size, model_version)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)""",
            (metric_id, accuracy, precision, recall, f1,
             json.dumps(confusion_matrix), dataset_size, model_version),
        )
        await db.commit()
        return metric_id
    finally:
        await db.close()


async def get_model_metrics() -> list[dict]:
    """Get all model metrics, latest first."""
    db = await get_db()
    try:
        async with db.execute(
            """SELECT id, timestamp, accuracy, precision_score, recall, f1_score,
                      confusion_matrix, dataset_size, model_version
               FROM model_metrics ORDER BY timestamp DESC LIMIT 20"""
        ) as cursor:
            rows = await cursor.fetchall()
            return [
                {
                    "id": row[0], "timestamp": row[1],
                    "accuracy": row[2], "precision": row[3],
                    "recall": row[4], "f1_score": row[5],
                    "confusion_matrix": json.loads(row[6]) if row[6] else {},
                    "dataset_size": row[7], "model_version": row[8],
                }
                for row in rows
            ]
    finally:
        await db.close()


# ─── v2.0: Reviewer Graph ─────────────────────────────────────────────────────

async def insert_reviewer_edge(
    reviewer_a: str, reviewer_b: str, shared_products: int, similarity: float
) -> str:
    """Store a reviewer-to-reviewer edge for the social graph."""
    db = await get_db()
    try:
        edge_id = str(uuid.uuid4())
        await db.execute(
            """INSERT OR REPLACE INTO reviewer_edges 
            (id, reviewer_a, reviewer_b, shared_products, similarity_score)
            VALUES (?, ?, ?, ?, ?)""",
            (edge_id, reviewer_a, reviewer_b, shared_products, similarity),
        )
        await db.commit()
        return edge_id
    finally:
        await db.close()


async def get_reviewer_graph(product_id: str) -> dict:
    """Get reviewer network graph data for a product."""
    db = await get_db()
    try:
        # Get reviewers for this product
        async with db.execute(
            """SELECT DISTINCT author, AVG(ai_trust_score) as avg_trust, 
                      COUNT(*) as review_count,
                      SUM(CASE WHEN is_template_bot = 1 THEN 1 ELSE 0 END) as bot_reviews
               FROM reviews WHERE product_id = ? GROUP BY author""",
            (product_id,),
        ) as cursor:
            reviewer_rows = await cursor.fetchall()

        nodes = []
        reviewer_names = set()
        for row in reviewer_rows:
            reviewer_names.add(row[0])
            nodes.append({
                "id": row[0],
                "name": row[0],
                "avg_trust": round(row[1], 3) if row[1] else 0.5,
                "review_count": row[2],
                "bot_reviews": row[3] or 0,
            })

        # Get edges between these reviewers
        if len(reviewer_names) < 2:
            return {"nodes": nodes, "links": []}

        placeholders = ",".join("?" * len(reviewer_names))
        async with db.execute(
            f"""SELECT reviewer_a, reviewer_b, shared_products, similarity_score
                FROM reviewer_edges 
                WHERE reviewer_a IN ({placeholders}) AND reviewer_b IN ({placeholders})""",
            list(reviewer_names) + list(reviewer_names),
        ) as cursor:
            edge_rows = await cursor.fetchall()

        links = [
            {
                "source": row[0], "target": row[1],
                "shared_products": row[2],
                "similarity": round(row[3], 3) if row[3] else 0,
            }
            for row in edge_rows
        ]

        return {"nodes": nodes, "links": links}
    finally:
        await db.close()


# ─── v2.0: Burst Events ───────────────────────────────────────────────────────

async def insert_burst_event(
    product_id: str, window_start: str, window_end: str,
    review_count: int, avg_trust: float
) -> str:
    """Log a burst detection event."""
    db = await get_db()
    try:
        event_id = str(uuid.uuid4())
        await db.execute(
            """INSERT INTO burst_events 
            (id, product_id, window_start, window_end, review_count, avg_trust_score)
            VALUES (?, ?, ?, ?, ?, ?)""",
            (event_id, product_id, window_start, window_end, review_count, avg_trust),
        )
        await db.commit()
        return event_id
    finally:
        await db.close()


async def get_reviews_in_window(product_id: str, start: str, end: str) -> list[dict]:
    """Get reviews within a time window for burst detection."""
    db = await get_db()
    try:
        async with db.execute(
            """SELECT id, author, ai_trust_score, created_at
               FROM reviews WHERE product_id = ? AND created_at BETWEEN ? AND ?""",
            (product_id, start, end),
        ) as cursor:
            rows = await cursor.fetchall()
            return [
                {"id": row[0], "author": row[1], "ai_trust_score": row[2], "created_at": row[3]}
                for row in rows
            ]
    finally:
        await db.close()
