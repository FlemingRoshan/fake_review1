"""
Temporal Burst Detector — Detects suspicious review bursts.
Flags products that receive >20 reviews in a 48-hour window
when their baseline velocity is low.
"""

import numpy as np
import pandas as pd
from datetime import datetime, timedelta
from collections import defaultdict
from typing import Optional


# Configuration
BURST_WINDOW_HOURS = 48
BURST_THRESHOLD_COUNT = 20
LOW_VELOCITY_BASELINE = 5  # reviews per week considered "low velocity"


def detect_bursts_in_dataset(
    timestamps: list[str],
    product_ids: list[str],
    window_hours: int = BURST_WINDOW_HOURS,
    threshold_count: int = BURST_THRESHOLD_COUNT,
) -> tuple[list[float], list[bool]]:
    """
    Detect temporal bursts across a dataset of reviews.
    
    Args:
        timestamps: ISO-format datetime strings for each review
        product_ids: Product ID for each review
        window_hours: Size of the sliding window in hours
        threshold_count: Minimum reviews in a window to flag as burst
        
    Returns:
        (burst_scores, is_burst_flagged) — one per review
    """
    n = len(timestamps)
    burst_scores = [0.0] * n
    burst_flags = [False] * n
    
    if n == 0:
        return burst_scores, burst_flags
    
    # Parse timestamps
    parsed_times = []
    for ts in timestamps:
        try:
            if isinstance(ts, str):
                parsed_times.append(datetime.fromisoformat(ts))
            else:
                parsed_times.append(datetime(2025, 6, 15))  # Default fallback
        except (ValueError, TypeError):
            parsed_times.append(datetime(2025, 6, 15))
    
    # Group indices by product_id
    product_groups: dict[str, list[int]] = defaultdict(list)
    for i, pid in enumerate(product_ids):
        product_groups[pid].append(i)
    
    for pid, indices in product_groups.items():
        if len(indices) < threshold_count:
            # Not enough reviews to form a burst
            continue
        
        # Sort by timestamp within this product
        sorted_indices = sorted(indices, key=lambda i: parsed_times[i])
        sorted_times = [parsed_times[i] for i in sorted_indices]
        
        # Compute baseline velocity (reviews per week over entire span)
        if len(sorted_times) >= 2:
            total_span = (sorted_times[-1] - sorted_times[0]).total_seconds() / 3600
            if total_span > 0:
                baseline_velocity = len(sorted_times) / (total_span / (24 * 7))
            else:
                baseline_velocity = len(sorted_times)
        else:
            baseline_velocity = 0
        
        # Sliding window burst detection
        for i in range(len(sorted_indices)):
            window_start = sorted_times[i]
            window_end = window_start + timedelta(hours=window_hours)
            
            # Count reviews in this window
            count_in_window = 0
            window_indices = []
            for j in range(i, len(sorted_indices)):
                if sorted_times[j] <= window_end:
                    count_in_window += 1
                    window_indices.append(sorted_indices[j])
                else:
                    break
            
            if count_in_window >= threshold_count:
                # Calculate burst severity score (0-1)
                # Higher when count greatly exceeds threshold and product is normally low-velocity
                ratio = count_in_window / threshold_count
                velocity_factor = 1.0 if baseline_velocity <= LOW_VELOCITY_BASELINE else 0.5
                burst_score = min(1.0, (ratio - 1.0) * velocity_factor * 0.5 + 0.5)
                
                # Flag all reviews in this burst window
                for idx in window_indices:
                    if burst_score > burst_scores[idx]:
                        burst_scores[idx] = round(burst_score, 4)
                        burst_flags[idx] = True
    
    return burst_scores, burst_flags


def detect_burst_for_product(
    timestamps: list[str],
    window_hours: int = BURST_WINDOW_HOURS,
    threshold_count: int = BURST_THRESHOLD_COUNT,
) -> dict:
    """
    Detect bursts for a single product's review set.
    Returns summary dict with burst info.
    """
    n = len(timestamps)
    if n < threshold_count:
        return {
            "has_burst": False,
            "max_burst_count": n,
            "burst_windows": [],
        }
    
    # Parse timestamps
    parsed_times = []
    for ts in timestamps:
        try:
            parsed_times.append(datetime.fromisoformat(ts) if isinstance(ts, str) else ts)
        except (ValueError, TypeError):
            parsed_times.append(datetime(2025, 6, 15))
    
    sorted_times = sorted(parsed_times)
    burst_windows = []
    max_burst = 0
    
    for i in range(len(sorted_times)):
        window_end = sorted_times[i] + timedelta(hours=window_hours)
        count = sum(1 for t in sorted_times if sorted_times[i] <= t <= window_end)
        
        if count > max_burst:
            max_burst = count
        
        if count >= threshold_count:
            burst_windows.append({
                "start": sorted_times[i].isoformat(),
                "end": window_end.isoformat(),
                "count": count,
            })
    
    # Deduplicate overlapping windows (keep the largest)
    unique_windows = []
    for w in burst_windows:
        is_duplicate = False
        for uw in unique_windows:
            if abs(datetime.fromisoformat(w["start"]).timestamp() - 
                   datetime.fromisoformat(uw["start"]).timestamp()) < 3600:
                if w["count"] > uw["count"]:
                    unique_windows.remove(uw)
                    unique_windows.append(w)
                is_duplicate = True
                break
        if not is_duplicate:
            unique_windows.append(w)
    
    return {
        "has_burst": len(unique_windows) > 0,
        "max_burst_count": max_burst,
        "burst_windows": unique_windows[:5],
    }
