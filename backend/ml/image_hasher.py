"""
Image Hasher v3.0 — Perceptual hashing for detecting reused review images.

Fake reviewers often upload the exact same images across "different" reviews.
This module downloads review images, computes perceptual hashes (pHash),
and flags duplicates across reviews in a batch.
"""

import asyncio
import hashlib
from io import BytesIO
from typing import Optional
from dataclasses import dataclass

try:
    import imagehash
    from PIL import Image
    IMAGEHASH_AVAILABLE = True
except ImportError:
    IMAGEHASH_AVAILABLE = False
    print("⚠️ imagehash/Pillow not installed — image duplicate detection disabled")

try:
    import httpx
    HTTPX_AVAILABLE = True
except ImportError:
    HTTPX_AVAILABLE = False


@dataclass
class ImageHashResult:
    """Result of image hashing for a single review."""
    review_index: int
    hash_values: list[str]  # pHash hex strings for each image
    is_duplicate: bool       # True if any image matches another review's image
    duplicate_with: list[int]  # Indices of reviews sharing duplicate images


async def download_image(url: str, timeout: float = 5.0) -> Optional[bytes]:
    """Download an image from URL with timeout."""
    if not HTTPX_AVAILABLE:
        return None
    
    try:
        async with httpx.AsyncClient(timeout=timeout, follow_redirects=True) as client:
            response = await client.get(url, headers={
                "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
            })
            if response.status_code == 200 and response.headers.get("content-type", "").startswith("image"):
                return response.content
    except Exception as e:
        print(f"⚠️ Image download failed for {url[:80]}...: {e}")
    
    return None


def compute_phash(image_bytes: bytes) -> Optional[str]:
    """Compute perceptual hash of an image."""
    if not IMAGEHASH_AVAILABLE:
        return None
    
    try:
        img = Image.open(BytesIO(image_bytes))
        # Convert to RGB if necessary (handles RGBA, P mode, etc.)
        if img.mode not in ("RGB", "L"):
            img = img.convert("RGB")
        phash = imagehash.phash(img, hash_size=8)
        return str(phash)
    except Exception as e:
        print(f"⚠️ pHash computation failed: {e}")
        return None


def compute_md5(image_bytes: bytes) -> str:
    """Compute MD5 hash as a fast exact-match check."""
    return hashlib.md5(image_bytes).hexdigest()


def hashes_are_similar(hash1: str, hash2: str, threshold: int = 8) -> bool:
    """
    Check if two perceptual hashes are similar.
    Hamming distance <= threshold means images are perceptually similar.
    Default threshold of 8 catches near-identical images with minor compression differences.
    """
    if not IMAGEHASH_AVAILABLE:
        return hash1 == hash2
    
    try:
        h1 = imagehash.hex_to_hash(hash1)
        h2 = imagehash.hex_to_hash(hash2)
        distance = h1 - h2  # Hamming distance
        return distance <= threshold
    except Exception:
        return hash1 == hash2


async def compute_image_hashes(
    image_urls_per_review: list[list[str]],
    hamming_threshold: int = 8,
) -> list[ImageHashResult]:
    """
    Download and hash images for a batch of reviews, then find duplicates.
    
    Args:
        image_urls_per_review: List of lists, where each inner list contains
                              image URLs for one review.
        hamming_threshold: Max Hamming distance to consider images as duplicates.
    
    Returns:
        List of ImageHashResult, one per review.
    """
    if not IMAGEHASH_AVAILABLE or not HTTPX_AVAILABLE:
        return [
            ImageHashResult(
                review_index=i,
                hash_values=[],
                is_duplicate=False,
                duplicate_with=[],
            )
            for i in range(len(image_urls_per_review))
        ]
    
    # Step 1: Download all images in parallel
    all_download_tasks = []
    task_map = []  # (review_index, url_index)
    
    for review_idx, urls in enumerate(image_urls_per_review):
        for url_idx, url in enumerate(urls[:5]):  # Limit to 5 images per review
            all_download_tasks.append(download_image(url))
            task_map.append((review_idx, url_idx))
    
    if not all_download_tasks:
        return [
            ImageHashResult(
                review_index=i,
                hash_values=[],
                is_duplicate=False,
                duplicate_with=[],
            )
            for i in range(len(image_urls_per_review))
        ]
    
    downloaded = await asyncio.gather(*all_download_tasks)
    
    # Step 2: Compute hashes for each downloaded image
    review_hashes: dict[int, list[str]] = {i: [] for i in range(len(image_urls_per_review))}
    
    for (review_idx, url_idx), image_bytes in zip(task_map, downloaded):
        if image_bytes:
            phash = compute_phash(image_bytes)
            if phash:
                review_hashes[review_idx].append(phash)
    
    # Step 3: Find duplicates across reviews
    results: list[ImageHashResult] = []
    
    for review_idx in range(len(image_urls_per_review)):
        hashes = review_hashes.get(review_idx, [])
        duplicates_with = set()
        
        for h1 in hashes:
            for other_idx in range(len(image_urls_per_review)):
                if other_idx == review_idx:
                    continue
                for h2 in review_hashes.get(other_idx, []):
                    if hashes_are_similar(h1, h2, hamming_threshold):
                        duplicates_with.add(other_idx)
        
        results.append(ImageHashResult(
            review_index=review_idx,
            hash_values=hashes,
            is_duplicate=len(duplicates_with) > 0,
            duplicate_with=sorted(duplicates_with),
        ))
    
    duplicate_count = sum(1 for r in results if r.is_duplicate)
    if duplicate_count > 0:
        print(f"📷 Image hashing: {duplicate_count} reviews flagged with duplicate images")
    
    return results
