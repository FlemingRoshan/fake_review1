"""
The Trust Engine — Database Layer
SQLite with aiosqlite for async FastAPI operations.
"""
import hashlib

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
    """Create tables if they don't exist."""
    db = await get_db()
    try:
        await db.executescript("""
            CREATE TABLE IF NOT EXISTS products (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                platform TEXT NOT NULL CHECK(platform IN ('amazon', 'flipkart', 'myntra')),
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
                is_human_reviewed INTEGER DEFAULT 0,
                metadata_score REAL DEFAULT 0,
                nlp_score REAL DEFAULT 0,
                created_at TEXT DEFAULT (datetime('now')),
                FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
            );

            CREATE INDEX IF NOT EXISTS idx_reviews_product ON reviews(product_id);
            CREATE INDEX IF NOT EXISTS idx_reviews_trust ON reviews(ai_trust_score);
            CREATE INDEX IF NOT EXISTS idx_reviews_dedup ON reviews(product_id, text_hash);
        """)
        await db.commit()
        print("✅ Database initialized successfully!")
    finally:
        await db.close()


async def upsert_product(name: str, platform: str, url: str = "") -> str:
    """Insert or update a product. Returns the product ID."""
    db = await get_db()
    try:
        # Check if product with same URL exists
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
) -> str:
    """Insert a scored review. Returns the review ID. Skips duplicates."""
    db = await get_db()
    try:
        # Dedup: hash text + product_id to detect re-scans
        text_hash = hashlib.md5((text + product_id).encode()).hexdigest()
        async with db.execute(
            "SELECT id FROM reviews WHERE product_id = ? AND text_hash = ?",
            (product_id, text_hash),
        ) as cursor:
            existing = await cursor.fetchone()
            if existing:
                return existing[0]  # Return existing review ID

        review_id = str(uuid.uuid4())
        await db.execute(
            """INSERT INTO reviews 
            (id, product_id, text, text_hash, author, star_rating, is_verified, 
             ai_trust_score, flag_reason, is_human_reviewed, metadata_score, nlp_score)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?)""",
            (
                review_id, product_id, text, text_hash, author, star_rating,
                1 if is_verified else 0,
                ai_trust_score, flag_reason, metadata_score, nlp_score,
            ),
        )
        await db.commit()
        return review_id
    finally:
        await db.close()


async def get_reviews_by_product(product_id: str) -> list[dict]:
    """Get all reviews for a product."""
    db = await get_db()
    try:
        async with db.execute(
            """SELECT id, text, author, star_rating, is_verified, ai_trust_score,
                      flag_reason, is_human_reviewed, metadata_score, nlp_score, created_at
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
                    "created_at": row[10],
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
    """Get aggregated metrics for a product."""
    db = await get_db()
    try:
        async with db.execute(
            """SELECT 
                COUNT(*) as total,
                AVG(star_rating) as avg_stars,
                AVG(CASE WHEN ai_trust_score >= 0.5 THEN star_rating END) as adjusted_stars,
                SUM(CASE WHEN ai_trust_score < 0.5 THEN 1 ELSE 0 END) as suspicious_count,
                AVG(ai_trust_score) as avg_trust,
                SUM(CASE WHEN is_human_reviewed = 1 THEN 1 ELSE 0 END) as human_reviewed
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
