import math
from typing import List, Dict, Any, Tuple, Optional

class MovementMetricsCalculator:
    """Calculates player distance, velocities, and activity states from track coordinates."""

    @staticmethod
    def calculate_player_metrics(
        track_points: List[Dict[str, Any]],
        fps: float = 30.0,
        meters_per_pixel: Optional[float] = None,
        max_valid_speed_m_s: float = 12.0  # Max human sprint speed limit filter (~43 km/h)
    ) -> Dict[str, Any]:
        """
        Processes list of point records: [{"x": float, "y": float, "timestamp": float, "frame": int}]
        Filters sudden tracking jumps and calculates performance statistics.
        """
        if len(track_points) < 2:
            return {
                "total_distance": 0.0,
                "unit": "meters" if meters_per_pixel else "pixels",
                "avg_speed": 0.0,
                "max_speed": 0.0,
                "active_duration_sec": 0.0,
                "inactive_duration_sec": 0.0,
                "is_calibrated": meters_per_pixel is not None
            }

        total_distance = 0.0
        speeds = []
        active_duration = 0.0
        inactive_duration = 0.0

        for i in range(1, len(track_points)):
            p1 = track_points[i - 1]
            p2 = track_points[i]

            dx = p2["x"] - p1["x"]
            dy = p2["y"] - p1["y"]
            pixel_dist = math.hypot(dx, dy)
            dt = p2["timestamp"] - p1["timestamp"]

            if dt <= 0:
                continue

            dist = pixel_dist * (meters_per_pixel if meters_per_pixel else 1.0)
            speed = dist / dt  # m/s or px/s

            # Filter unrealistic teleportation / tracking jitter
            if meters_per_pixel and speed > max_valid_speed_m_s:
                continue

            total_distance += dist
            speeds.append(speed)

            # Threshold for active vs inactive movement (e.g. 0.5 m/s or 5 px/s)
            active_threshold = 0.5 if meters_per_pixel else 5.0
            if speed > active_threshold:
                active_duration += dt
            else:
                inactive_duration += dt

        avg_speed = sum(speeds) / len(speeds) if speeds else 0.0
        max_speed = max(speeds) if speeds else 0.0

        # Convert speed to km/h if calibrated in meters
        if meters_per_pixel:
            avg_speed_display = round(avg_speed * 3.6, 2)
            max_speed_display = round(max_speed * 3.6, 2)
            unit = "meters"
            speed_unit = "km/h"
        else:
            avg_speed_display = round(avg_speed, 2)
            max_speed_display = round(max_speed, 2)
            unit = "pixels"
            speed_unit = "px/s"

        return {
            "total_distance": round(total_distance, 2),
            "unit": unit,
            "avg_speed": avg_speed_display,
            "max_speed": max_speed_display,
            "speed_unit": speed_unit,
            "active_duration_sec": round(active_duration, 1),
            "inactive_duration_sec": round(inactive_duration, 1),
            "is_calibrated": meters_per_pixel is not None
        }
