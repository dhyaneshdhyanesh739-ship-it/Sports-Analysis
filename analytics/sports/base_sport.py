from abc import ABC, abstractmethod
from typing import Dict, Any, List

class BaseSportAnalytics(ABC):
    """Abstract base class for sport-specific analytics engines."""

    @property
    @abstractmethod
    def sport_name(self) -> str:
        """Name of the sport."""
        pass

    @property
    @abstractmethod
    def standard_court_dimensions(self) -> Dict[str, float]:
        """Length and width of the court/pitch in meters."""
        pass

    @abstractmethod
    def analyze_match(self, tracking_data: Dict[str, Any]) -> Dict[str, Any]:
        """Processes raw tracking data and produces sport-specific analytics and suggested events."""
        pass
