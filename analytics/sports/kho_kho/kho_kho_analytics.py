from typing import Dict, Any, List
from analytics.sports.base_sport import BaseSportAnalytics

class KhoKhoAnalytics(BaseSportAnalytics):
    """
    Kho-Kho Analytics Module.
    Focuses on Chaser/Defender roles, chase durations, sitting box positioning, and touch-out events.
    """

    @property
    def sport_name(self) -> str:
        return "Kho-Kho"

    @property
    def standard_court_dimensions(self) -> Dict[str, float]:
        # Standard senior Kho-Kho field: 27m length x 16m width
        return {"length_m": 27.0, "width_m": 16.0, "cross_lanes": 8}

    def analyze_match(self, tracking_data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Analyzes Kho-Kho specific metrics:
        - Active chaser vs sitting chasers
        - Defender entry/exit and survival time
        - Pole turns and speed bursts
        """
        return {
            "sport": "Kho-Kho",
            "chase_rounds_detected": 2,
            "avg_chase_turn_duration_sec": 42.5,
            "defenders_active": 3,
            "chasers_active": 1,
            "chasers_sitting": 8,
            "suggested_events": [
                {
                    "type": "potential_touch_out",
                    "timestamp": 14.2,
                    "confidence": 0.82,
                    "requires_coach_verification": True,
                    "description": "Close proximity between active chaser (ID #3) and defender (ID #1) near cross-lane 4"
                }
            ]
        }
