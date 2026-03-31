"""
Similarity Engine — Sentence-Transformer based linguistic fingerprinting.
Computes pairwise cosine similarity to detect template bots.
Uses all-MiniLM-L6-v2 (384-dim, ~80MB) for fast batch encoding.
"""

import numpy as np
from typing import Optional

_sentence_model = None

TEMPLATE_BOT_THRESHOLD = 0.85


def load_model():
    """Load the Sentence-Transformer model."""
    global _sentence_model
    if _sentence_model is None:
        try:
            from sentence_transformers import SentenceTransformer
            print("🔄 Loading Sentence-Transformer model (first time may download ~80MB)...")
            _sentence_model = SentenceTransformer("all-MiniLM-L6-v2")
            print("✅ Sentence-Transformer loaded")
        except ImportError:
            print("⚠️ sentence-transformers not installed, similarity will use fallback")
            _sentence_model = "fallback"
    return _sentence_model


def _fallback_similarity(texts: list[str]) -> np.ndarray:
    """Simple character-level fallback when sentence-transformers unavailable."""
    n = len(texts)
    sim_matrix = np.zeros((n, n))
    for i in range(n):
        for j in range(i, n):
            # Jaccard similarity on character trigrams
            a_set = set(texts[i][k:k+3].lower() for k in range(len(texts[i])-2))
            b_set = set(texts[j][k:k+3].lower() for k in range(len(texts[j])-2))
            if a_set or b_set:
                jaccard = len(a_set & b_set) / len(a_set | b_set)
            else:
                jaccard = 0.0
            sim_matrix[i][j] = jaccard
            sim_matrix[j][i] = jaccard
    return sim_matrix


def compute_similarity_matrix(texts: list[str]) -> np.ndarray:
    """
    Compute pairwise cosine similarity matrix for a list of review texts.
    
    Returns:
        NxN numpy array of similarity scores (0.0–1.0)
    """
    if not texts:
        return np.array([])
    
    model = load_model()
    
    if model == "fallback":
        return _fallback_similarity(texts)
    
    # Batch encode all texts
    embeddings = model.encode(texts, show_progress_bar=False, batch_size=64)
    
    # Normalize for cosine similarity
    norms = np.linalg.norm(embeddings, axis=1, keepdims=True)
    norms = np.where(norms == 0, 1, norms)  # Avoid division by zero
    normalized = embeddings / norms
    
    # Cosine similarity matrix
    sim_matrix = np.dot(normalized, normalized.T)
    
    # Clip to [0, 1] range
    sim_matrix = np.clip(sim_matrix, 0.0, 1.0)
    
    return sim_matrix


def compute_similarity_scores(texts: list[str]) -> list[dict]:
    """
    For each review, compute maximum similarity to any other review
    and determine if it's a template bot.
    
    Returns:
        List of dicts with:
        - max_similarity: highest cosine similarity to another review
        - is_template_bot: True if max_similarity > TEMPLATE_BOT_THRESHOLD
        - most_similar_index: index of the most similar other review
    """
    n = len(texts)
    if n < 2:
        return [{"max_similarity": 0.0, "is_template_bot": False, "most_similar_index": -1}] * n
    
    sim_matrix = compute_similarity_matrix(texts)
    
    # Zero out diagonal (self-similarity)
    np.fill_diagonal(sim_matrix, 0.0)
    
    results = []
    for i in range(n):
        max_sim = float(np.max(sim_matrix[i]))
        most_similar = int(np.argmax(sim_matrix[i]))
        results.append({
            "max_similarity": round(max_sim, 4),
            "is_template_bot": max_sim > TEMPLATE_BOT_THRESHOLD,
            "most_similar_index": most_similar,
        })
    
    return results


def compute_batch_similarity_features(texts: list[str]) -> tuple[list[float], list[bool]]:
    """
    Simplified interface for the training pipeline.
    
    Returns:
        (max_similarity_scores, is_template_bot_flags)
    """
    if not texts:
        return [], []
    
    results = compute_similarity_scores(texts)
    similarities = [r["max_similarity"] for r in results]
    template_flags = [r["is_template_bot"] for r in results]
    
    return similarities, template_flags


def compute_product_similarity(texts: list[str], product_ids: list[str]) -> dict[str, list[dict]]:
    """
    Group reviews by product_id and compute similarity within each product group.
    Used for the training pipeline where we need per-product similarity.
    
    Returns:
        Dict mapping product_id -> list of similarity results (in original order within group)
    """
    # Group indices by product
    product_groups: dict[str, list[int]] = {}
    for i, pid in enumerate(product_ids):
        if pid not in product_groups:
            product_groups[pid] = []
        product_groups[pid].append(i)
    
    # Initialize results
    all_results = [{"max_similarity": 0.0, "is_template_bot": False, "most_similar_index": -1}] * len(texts)
    
    for pid, indices in product_groups.items():
        if len(indices) < 2:
            continue
        
        group_texts = [texts[i] for i in indices]
        group_scores = compute_similarity_scores(group_texts)
        
        for local_idx, global_idx in enumerate(indices):
            all_results[global_idx] = group_scores[local_idx]
    
    return all_results
