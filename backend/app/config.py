import os
from functools import lru_cache
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    APP_NAME: str = "AI-Powered Multi-Sport Performance Analytics System"
    APP_ENV: str = "development"
    DEBUG: bool = True
    SECRET_KEY: str = "super-secret-key-change-in-production-sport-analytics-2026"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 1440

    HOST: str = "0.0.0.0"
    PORT: int = 8000
    FRONTEND_URL: str = "http://localhost:5173"

    # Database
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./database/sports_analytics.db")

    # Redis & Celery
    REDIS_URL: str = os.getenv("REDIS_URL", "redis://localhost:6379/0")
    CELERY_BROKER_URL: str = os.getenv("CELERY_BROKER_URL", "redis://localhost:6379/0")
    CELERY_RESULT_BACKEND: str = os.getenv("CELERY_RESULT_BACKEND", "redis://localhost:6379/1")

    # Storage Paths
    STORAGE_ROOT: str = os.getenv("STORAGE_ROOT", "./storage")
    UPLOAD_DIR: str = os.getenv("UPLOAD_DIR", "./storage/videos")
    PROCESSED_DIR: str = os.getenv("PROCESSED_DIR", "./storage/processed")
    FRAMES_DIR: str = os.getenv("FRAMES_DIR", "./storage/frames")
    REPORTS_DIR: str = os.getenv("REPORTS_DIR", "./storage/reports")
    TRACKS_DIR: str = os.getenv("TRACKS_DIR", "./storage/tracks")
    MAX_UPLOAD_SIZE_MB: int = 500

    # AI & Tracking
    DEVICE_STRATEGY: str = os.getenv("DEVICE_STRATEGY", "auto")
    YOLO_MODEL_PATH: str = os.getenv("YOLO_MODEL_PATH", "yolov8n.pt")
    DETECTION_CONF_THRESHOLD: float = 0.35
    TRACKING_ALGORITHM: str = os.getenv("TRACKING_ALGORITHM", "bytetrack")
    ENABLE_HALF_PRECISION: bool = True
    DEFAULT_FRAME_SAMPLE_RATE: int = 2

    class Config:
        env_file = ".env"
        extra = "allow"

@lru_cache()
def get_settings() -> Settings:
    return Settings()

settings = get_settings()
