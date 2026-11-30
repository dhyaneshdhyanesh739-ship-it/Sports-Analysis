import numpy as np
from typing import List, Tuple, Dict, Any

class HeatmapGenerator:
    """Generates 2D spatial occupancy density heatmaps for players and teams."""

    def __init__(self, grid_width: int = 50, grid_height: int = 30):
        self.grid_width = grid_width
        self.grid_height = grid_height

    def generate_heatmap(
        self,
        positions: List[Tuple[float, float]],
        bounds: Tuple[float, float, float, float]  # min_x, max_x, min_y, max_y
    ) -> List[List[float]]:
        """
        Bins player positions into a 2D normalized density grid.
        Returns 2D matrix suitable for frontend heatmap rendering.
        """
        grid = np.zeros((self.grid_height, self.grid_width), dtype=np.float32)
        min_x, max_x, min_y, max_y = bounds

        range_x = max(max_x - min_x, 1e-5)
        range_y = max(max_y - min_y, 1e-5)

        for px, py in positions:
            col = int(((px - min_x) / range_x) * (self.grid_width - 1))
            row = int(((py - min_y) / range_y) * (self.grid_height - 1))

            col = max(0, min(self.grid_width - 1, col))
            row = max(0, min(self.grid_height - 1, row))

            grid[row, col] += 1.0

        # Normalize grid to [0, 1]
        max_val = float(np.max(grid))
        if max_val > 0:
            grid = grid / max_val

        return grid.tolist()
