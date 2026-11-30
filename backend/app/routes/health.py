from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import text
from backend.app.database.session import get_db
from backend.app.config import settings

router = APIRouter(tags=["Health & System"])

@router.get("/health")
def healthcheck(db: Session = Depends(get_db)):
    # 1. Database check
    db_status = "healthy"
    try:
        db.execute(text("SELECT 1"))
    except Exception as e:
        db_status = f"unhealthy: {str(e)}"

    # 2. Redis check
    redis_status = "standalone_queue (optional in local dev)"
    try:
        import redis
        r = redis.from_url(settings.REDIS_URL, socket_timeout=1)
        if r.ping():
            redis_status = "healthy"
    except ImportError:
        redis_status = "in-memory / task queue (Redis not installed in Python environment)"
    except Exception:
        redis_status = "standalone_queue (Redis broker offline - run docker compose for cluster)"

    # 3. Hardware inspection
    hardware_info = {
        "device_strategy": settings.DEVICE_STRATEGY,
        "cuda_available": False,
        "device_name": "CPU"
    }
    try:
        import torch
        cuda_avail = torch.cuda.is_available()
        hardware_info["cuda_available"] = cuda_avail
        if cuda_avail:
            hardware_info["device_name"] = torch.cuda.get_device_name(0)
    except ImportError:
        pass

    return {
        "status": "online",
        "app_name": settings.APP_NAME,
        "environment": settings.APP_ENV,
        "database": db_status,
        "redis": redis_status,
        "hardware": hardware_info,
        "supported_sports": ["Kho-Kho", "Football", "Basketball", "Volleyball", "Cricket"]
    }
