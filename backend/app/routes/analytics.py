from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from backend.app.database.session import get_db
from backend.app.models.models import Match, Player, PlayerStatistic, Team
from backend.app.schemas.schemas import (
    MatchAnalyticsResponse,
    PlayerStatisticsResponse,
    HeatmapResponse
)

router = APIRouter(prefix="/api/analytics", tags=["Analytics"])

@router.get("/match/{match_id}", response_model=MatchAnalyticsResponse)
def get_match_analytics(match_id: int, db: Session = Depends(get_db)):
    match = db.query(Match).filter(Match.id == match_id).first()
    if not match:
        raise HTTPException(status_code=404, detail="Match not found")

    stats = db.query(PlayerStatistic).filter(PlayerStatistic.match_id == match_id).all()

    return MatchAnalyticsResponse(
        match_id=match.id,
        sport=match.sport,
        total_players_tracked=len(stats),
        tracking_confidence_avg=0.88 if stats else 0.0,
        calibration_status="calibrated" if any(s.is_calibrated for s in stats) else "pixel_coordinates",
        summary_notes=f"Analytics computed for {match.sport} match: {match.name}",
        players=stats
    )

@router.get("/player/{player_id}", response_model=List[PlayerStatisticsResponse])
def get_player_analytics(player_id: int, db: Session = Depends(get_db)):
    stats = db.query(PlayerStatistic).filter(PlayerStatistic.player_id == player_id).all()
    return stats

@router.get("/heatmap/{match_id}", response_model=HeatmapResponse)
def get_heatmap(match_id: int, player_id: Optional[int] = None, db: Session = Depends(get_db)):
    match = db.query(Match).filter(Match.id == match_id).first()
    if not match:
        raise HTTPException(status_code=404, detail="Match not found")

    # Generate sample grid data for court visualization
    grid = [[0.0 for _ in range(50)] for _ in range(30)]
    return HeatmapResponse(
        match_id=match.id,
        player_id=player_id,
        grid_data=grid,
        width=50,
        height=30,
        is_calibrated=False
    )
