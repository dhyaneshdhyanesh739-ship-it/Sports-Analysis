from fastapi import APIRouter, Depends, HTTPException, Response
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session
import io
from backend.app.database.session import get_db
from backend.app.models.models import Match, Player, PlayerStatistic
from backend.app.services.pdf_generator import generate_match_pdf_report
from backend.app.services.csv_generator import generate_match_csv_telemetry

router = APIRouter(prefix="/api/reports", tags=["Reports & Export"])

@router.get("/match/{match_id}/pdf")
def export_pdf_report(match_id: int, db: Session = Depends(get_db)):
    match = db.query(Match).filter(Match.id == match_id).first()
    if not match:
        raise HTTPException(status_code=404, detail="Match not found")

    stats = db.query(Player, PlayerStatistic).join(
        PlayerStatistic, Player.id == PlayerStatistic.player_id
    ).filter(PlayerStatistic.match_id == match_id).all()

    pdf_bytes = generate_match_pdf_report(match, stats)
    filename = f"{match.sport.replace(' ', '_')}_{match.id}_performance_report.pdf"

    return Response(
        content=pdf_bytes,
        media_type="application/pdf",
        headers={"Content-Disposition": f"attachment; filename={filename}"}
    )

@router.get("/match/{match_id}/csv")
def export_csv_report(match_id: int, db: Session = Depends(get_db)):
    match = db.query(Match).filter(Match.id == match_id).first()
    if not match:
        raise HTTPException(status_code=404, detail="Match not found")

    stats = db.query(Player, PlayerStatistic).join(
        PlayerStatistic, Player.id == PlayerStatistic.player_id
    ).filter(PlayerStatistic.match_id == match_id).all()

    csv_text = generate_match_csv_telemetry(match, stats)
    filename = f"{match.sport.replace(' ', '_')}_{match.id}_telemetry.csv"

    return Response(
        content=csv_text,
        media_type="text/csv",
        headers={"Content-Disposition": f"attachment; filename={filename}"}
    )
