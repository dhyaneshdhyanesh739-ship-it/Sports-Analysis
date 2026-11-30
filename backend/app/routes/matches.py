from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from backend.app.database.session import get_db
from backend.app.models.models import Match
from backend.app.schemas.schemas import MatchCreate, MatchUpdate, MatchResponse

router = APIRouter(prefix="/api/matches", tags=["Matches"])

@router.get("", response_model=List[MatchResponse])
def list_matches(sport: Optional[str] = Query(None), status_filter: Optional[str] = Query(None, alias="status"), db: Session = Depends(get_db)):
    query = db.query(Match)
    if sport:
        query = query.filter(Match.sport == sport)
    if status_filter:
        query = query.filter(Match.status == status_filter)
    return query.order_by(Match.created_at.desc()).all()

@router.post("", response_model=MatchResponse, status_code=status.HTTP_201_CREATED)
def create_match(match_in: MatchCreate, db: Session = Depends(get_db)):
    match = Match(**match_in.model_dump())
    db.add(match)
    db.commit()
    db.refresh(match)
    return match

@router.get("/{match_id}", response_model=MatchResponse)
def get_match(match_id: int, db: Session = Depends(get_db)):
    match = db.query(Match).filter(Match.id == match_id).first()
    if not match:
        raise HTTPException(status_code=404, detail="Match not found")
    return match

@router.put("/{match_id}", response_model=MatchResponse)
def update_match(match_id: int, match_in: MatchUpdate, db: Session = Depends(get_db)):
    match = db.query(Match).filter(Match.id == match_id).first()
    if not match:
        raise HTTPException(status_code=404, detail="Match not found")
    for key, value in match_in.model_dump(exclude_unset=True).items():
        setattr(match, key, value)
    db.commit()
    db.refresh(match)
    return match

@router.delete("/{match_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_match(match_id: int, db: Session = Depends(get_db)):
    match = db.query(Match).filter(Match.id == match_id).first()
    if not match:
        raise HTTPException(status_code=404, detail="Match not found")
    db.delete(match)
    db.commit()
    return None
