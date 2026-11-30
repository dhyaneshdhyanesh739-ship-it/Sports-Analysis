from analytics.movement.metrics import MovementMetricsCalculator
from analytics.heatmaps.generator import HeatmapGenerator
from analytics.sports.kho_kho.kho_kho_analytics import KhoKhoAnalytics
from analytics.sports.football.football_analytics import FootballAnalytics
from ai_engine.calibration.court_calibrator import CourtCalibrator

def test_movement_metrics_calculator():
    track_points = [
        {"x": 100.0, "y": 100.0, "timestamp": 0.0, "frame": 0},
        {"x": 105.0, "y": 100.0, "timestamp": 1.0, "frame": 30},
        {"x": 115.0, "y": 100.0, "timestamp": 2.0, "frame": 60},
    ]
    # In pixel mode
    metrics = MovementMetricsCalculator.calculate_player_metrics(track_points)
    assert metrics["total_distance"] == 15.0
    assert metrics["unit"] == "pixels"
    assert metrics["avg_speed"] > 0

    # In calibrated meter mode
    metrics_calibrated = MovementMetricsCalculator.calculate_player_metrics(
        track_points, meters_per_pixel=0.1
    )
    assert metrics_calibrated["unit"] == "meters"
    assert metrics_calibrated["is_calibrated"] is True
    assert metrics_calibrated["total_distance"] == 1.5

def test_heatmap_generator():
    generator = HeatmapGenerator(grid_width=50, grid_height=30)
    positions = [(10.0, 10.0), (10.0, 10.0), (20.0, 15.0)]
    bounds = (0.0, 50.0, 0.0, 30.0)

    grid = generator.generate_heatmap(positions, bounds)
    assert len(grid) == 30
    assert len(grid[0]) == 50
    # Peak at (10, 10)
    assert any(val > 0.0 for row in grid for val in row)

def test_court_calibrator():
    # Senior Kho-Kho court: 27m x 16m
    calibrator = CourtCalibrator(court_width_m=16.0, court_length_m=27.0)
    corners = [(100.0, 100.0), (1000.0, 100.0), (1100.0, 700.0), (50.0, 700.0)]
    result = calibrator.calibrate(corners)
    assert result["is_calibrated"] is True
    assert calibrator.is_calibrated is True

    court_pos = calibrator.pixel_to_court(100.0, 100.0)
    assert court_pos is not None
    assert len(court_pos) == 2

def test_sports_modules():
    kho_kho = KhoKhoAnalytics()
    assert kho_kho.sport_name == "Kho-Kho"
    assert kho_kho.standard_court_dimensions["length_m"] == 27.0
    kk_res = kho_kho.analyze_match({})
    assert "chase_rounds_detected" in kk_res
    assert len(kk_res["suggested_events"]) >= 1

    football = FootballAnalytics()
    assert football.sport_name == "Football"
    fb_res = football.analyze_match({})
    assert "territorial_possession_pct" in fb_res
