"""
Trust Engine Database Module
SQLite-backed storage for review analysis results.
"""

import sqlite3
import os
import json
from datetime import datetime
from typing import Optional, List, Dict, Any

DB_PATH = os.path.join(os.path.dirname(__file__), "data", "trust_engine.db")


def get_connection() -> sqlite3.Connection:
    """Get a SQLite connection with row factory enabled."""
    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA journal_mode=WAL")
    return conn


def init_db():
    """Initialize the database schema."""
    conn = get_connection()
    conn.execute("""
        CREATE TABLE IF NOT EXISTS reviews (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            product_id TEXT NOT NULL,
            review_text TEXT NOT NULL,
            author_id TEXT NOT NULL,
            account_age_days INTEGER NOT NULL,
            daily_post_velocity REAL NOT NULL,
            ai_trust_score REAL NOT NULL CHECK(ai_trust_score >= 0 AND ai_trust_score <= 100),
            flag_reason TEXT,
            is_human_reviewed BOOLEAN NOT NULL DEFAULT 0,
            timestamp DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
    """)
    conn.execute("""
        CREATE INDEX IF NOT EXISTS idx_reviews_product_id ON reviews(product_id)
    """)
    conn.execute("""
        CREATE INDEX IF NOT EXISTS idx_reviews_author_id ON reviews(author_id)
    """)
    conn.execute("""
        CREATE INDEX IF NOT EXISTS idx_reviews_timestamp ON reviews(timestamp)
    """)
    conn.commit()
    conn.close()


def insert_review(
    product_id: str,
    review_text: str,
    author_id: str,
    account_age_days: int,
    daily_post_velocity: float,
    ai_trust_score: float,
    flag_reason: Optional[str] = None,
) -> Dict[str, Any]:
    """Insert a review analysis result and return the full record."""
    conn = get_connection()
    cursor = conn.execute(
        """
        INSERT INTO reviews (product_id, review_text, author_id, account_age_days,
                             daily_post_velocity, ai_trust_score, flag_reason)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        """,
        (product_id, review_text, author_id, account_age_days,
         daily_post_velocity, ai_trust_score, flag_reason),
    )
    conn.commit()
    row = conn.execute("SELECT * FROM reviews WHERE id = ?", (cursor.lastrowid,)).fetchone()
    result = dict(row)
    conn.close()
    return result


def mark_reviewed(review_id: int) -> bool:
    """Toggle is_human_reviewed to True for a given review ID."""
    conn = get_connection()
    cursor = conn.execute(
        "UPDATE reviews SET is_human_reviewed = 1 WHERE id = ?",
        (review_id,),
    )
    conn.commit()
    updated = cursor.rowcount > 0
    conn.close()
    return updated


def get_all_reviews(limit: int = 100, offset: int = 0) -> List[Dict[str, Any]]:
    """Fetch recent reviews ordered by timestamp descending."""
    conn = get_connection()
    rows = conn.execute(
        "SELECT * FROM reviews ORDER BY timestamp DESC LIMIT ? OFFSET ?",
        (limit, offset),
    ).fetchall()
    conn.close()
    return [dict(r) for r in rows]


def get_stats() -> Dict[str, Any]:
    """Return aggregate KPI stats for the dashboard."""
    conn = get_connection()
    total = conn.execute("SELECT COUNT(*) as cnt FROM reviews").fetchone()["cnt"]
    spam = conn.execute(
        "SELECT COUNT(*) as cnt FROM reviews WHERE ai_trust_score < 60"
    ).fetchone()["cnt"]
    active_threats = conn.execute(
        "SELECT COUNT(DISTINCT author_id) as cnt FROM reviews WHERE ai_trust_score < 40"
    ).fetchone()["cnt"]
    conn.close()
    return {
        "total_scans": total,
        "spam_blocked": spam,
        "active_threats": active_threats,
    }


def get_scan_velocity(hours: int = 24) -> List[Dict[str, Any]]:
    """Return scan counts bucketed by hour for the velocity chart."""
    conn = get_connection()
    rows = conn.execute(
        """
        SELECT strftime('%Y-%m-%dT%H:00:00', timestamp) as hour,
               COUNT(*) as count,
               SUM(CASE WHEN ai_trust_score < 60 THEN 1 ELSE 0 END) as spam_count
        FROM reviews
        WHERE timestamp >= datetime('now', ? || ' hours')
        GROUP BY hour
        ORDER BY hour ASC
        """,
        (f"-{hours}",),
    ).fetchall()
    conn.close()
    return [dict(r) for r in rows]


# Auto-initialize on import
init_db()
