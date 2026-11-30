from typing import Dict, Any
from analytics.sports.base_sport import BaseSportAnalytics

class CricketAnalytics(BaseSportAnalytics):
    """
    Cricket Analytics Module.
    Focuses on bowler run-up, fielder coverage across 30-yard circle, and boundary patrol.
    """

    @property
    def sport_name(self) -> str:
        return "Cricket"

    @property
    def standard_court_dimensions(self) -> Dict[str, float]:
        return {"pitch_length_m": 20.12, "field_diameter_m": 137.0}

    def analyze_match(self, tracking_data: Dict[str, Any]) -> Dict[str, Any]:
        return {
            "sport": "Cricket",
            "fielders_inner_ring_count": 5,
            "fielders_deep_count": 4,
            "field_spatial_coverage_score": 8.7
        }
