import os
import shutil
from typing import List
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form, status
from sqlalchemy.orm import Session
from backend.app.config import settings
from backend.app.database.session import get_db
from backend.app.models.models import Video, Match, ProcessingJob
from backend.app.schemas.schemas import VideoResponse, ProcessingJobResponse

router = APIRouter(prefix="/api/videos", tags=["Videos"])

ALLOWED_EXTENSIONS = {".mp4", ".mov", ".avi"}

@router.get("", response_model=List[VideoResponse])
def list_videos(match_id: int = None, db: Session = Depends(get_db)):
    query = db.query(Video)
    if match_id:
        query = query.filter(Video.match_id == match_id)
    return query.all()

@router.get("/{video_id}", response_model=VideoResponse)
def get_video(video_id: int, db: Session = Depends(get_db)):
    video = db.query(Video).filter(Video.id == video_id).first()
    if not video:
        raise HTTPException(status_code=404, detail="Video not found")
    return video

@router.post("/upload", response_model=VideoResponse, status_code=status.HTTP_201_CREATED)
async def upload_video(
    match_id: int = Form(...),
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    match = db.query(Match).filter(Match.id == match_id).first()
    if not match:
        raise HTTPException(status_code=404, detail="Associated match not found")

    ext = os.path.splitext(file.filename)[1].lower()
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported file format '{ext}'. Allowed: {', '.join(ALLOWED_EXTENSIONS)}"
        )

    os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
    destination_path = os.path.join(settings.UPLOAD_DIR, f"match_{match_id}_{file.filename}")

    with open(destination_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    file_size = os.path.getsize(destination_path)

    video = Video(
        match_id=match_id,
        filename=file.filename,
        file_path=destination_path,
        file_size_bytes=file_size,
        status="uploaded"
    )
    db.add(video)
    db.commit()
    db.refresh(video)
    return video

@router.post("/{video_id}/process", response_model=ProcessingJobResponse)
def trigger_processing(video_id: int, db: Session = Depends(get_db)):
    video = db.query(Video).filter(Video.id == video_id).first()
    if not video:
        raise HTTPException(status_code=404, detail="Video not found")

    job = ProcessingJob(
        video_id=video_id,
        status="queued",
        progress_percent=0.0,
        current_step="Queued for background inference"
    )
    db.add(job)
    db.commit()
    db.refresh(job)

    # In production, this queues into Celery:
    # process_video_task.delay(video_id)
    return job
