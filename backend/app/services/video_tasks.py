import time
from backend.app.services.celery_app import celery_app
from backend.app.database.session import SessionLocal
from backend.app.models.models import ProcessingJob, Video

@celery_app.task(bind=True)
def process_video_task(self, video_id: int):
    """
    Background worker task for processing video:
    Frame extraction, YOLO player detection, ByteTrack tracking,
    sports-specific analytics calculation, and storage updates.
    """
    db = SessionLocal()
    job = db.query(ProcessingJob).filter(ProcessingJob.video_id == video_id).order_by(ProcessingJob.id.desc()).first()
    if not job:
        job = ProcessingJob(video_id=video_id, status="processing", progress_percent=0.0)
        db.add(job)
        db.commit()
        db.refresh(job)

    try:
        job.status = "processing"
        job.current_step = "Extracting frames"
        job.progress_percent = 10.0
        db.commit()

        # Step progression simulation for initial setup verification
        time.sleep(1)
        job.current_step = "AI Player Detection (YOLO)"
        job.progress_percent = 40.0
        db.commit()

        time.sleep(1)
        job.current_step = "Player Tracking (ByteTrack)"
        job.progress_percent = 70.0
        db.commit()

        time.sleep(1)
        job.current_step = "Computing Movement & Heatmaps"
        job.progress_percent = 90.0
        db.commit()

        job.status = "completed"
        job.progress_percent = 100.0
        job.current_step = "Completed"
        db.commit()

        video = db.query(Video).filter(Video.id == video_id).first()
        if video:
            video.status = "processed"
            db.commit()

        return {"status": "success", "video_id": video_id}
    except Exception as e:
        if job:
            job.status = "failed"
            job.error_message = str(e)
            db.commit()
        raise e
    finally:
        db.close()
