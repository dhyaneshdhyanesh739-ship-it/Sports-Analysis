from datetime import datetime, timezone
from typing import Optional, List
from sqlalchemy import (
    String, Integer, Float, Boolean, DateTime, ForeignKey, Text, JSON
)
from sqlalchemy.orm import Mapped, mapped_column, relationship
from backend.app.database.base import Base, TimestampMixin

class User(Base, TimestampMixin):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True, nullable=False)
    hashed_password: Mapped[str] = mapped_column(String(255), nullable=False)
    full_name: Mapped[str] = mapped_column(String(255), nullable=True)
    role: Mapped[str] = mapped_column(String(50), default="analyst")
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)

class Team(Base, TimestampMixin):
    __tablename__ = "teams"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(255), nullable=False, index=True)
    sport: Mapped[str] = mapped_column(String(100), nullable=False, index=True)
    coach_name: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    logo_url: Mapped[Optional[str]] = mapped_column(String(500), nullable=True)

    players: Mapped[List["Player"]] = relationship("Player", back_populates="team", cascade="all, delete-orphan")

class Player(Base, TimestampMixin):
    __tablename__ = "players"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    team_id: Mapped[int] = mapped_column(Integer, ForeignKey("teams.id", ondelete="CASCADE"), nullable=False)
    name: Mapped[str] = mapped_column(String(255), nullable=False, index=True)
    jersey_number: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)
    role_position: Mapped[Optional[str]] = mapped_column(String(100), nullable=True)

    team: Mapped["Team"] = relationship("Team", back_populates="players")
    statistics: Mapped[List["PlayerStatistic"]] = relationship("PlayerStatistic", back_populates="player")

class Match(Base, TimestampMixin):
    __tablename__ = "matches"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    sport: Mapped[str] = mapped_column(String(100), nullable=False, index=True)
    team_a_id: Mapped[Optional[int]] = mapped_column(Integer, ForeignKey("teams.id", ondelete="SET NULL"), nullable=True)
    team_b_id: Mapped[Optional[int]] = mapped_column(Integer, ForeignKey("teams.id", ondelete="SET NULL"), nullable=True)
    match_date: Mapped[Optional[datetime]] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
    location: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    status: Mapped[str] = mapped_column(String(50), default="scheduled")  # scheduled, processing, completed, analyzed

    videos: Mapped[List["Video"]] = relationship("Video", back_populates="match", cascade="all, delete-orphan")
    events: Mapped[List["MatchEvent"]] = relationship("MatchEvent", back_populates="match", cascade="all, delete-orphan")
    reports: Mapped[List["Report"]] = relationship("Report", back_populates="match", cascade="all, delete-orphan")
    statistics: Mapped[List["PlayerStatistic"]] = relationship("PlayerStatistic", back_populates="match", cascade="all, delete-orphan")

class Video(Base, TimestampMixin):
    __tablename__ = "videos"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    match_id: Mapped[int] = mapped_column(Integer, ForeignKey("matches.id", ondelete="CASCADE"), nullable=False)
    filename: Mapped[str] = mapped_column(String(255), nullable=False)
    file_path: Mapped[str] = mapped_column(String(500), nullable=False)
    resolution: Mapped[Optional[str]] = mapped_column(String(50), nullable=True)
    fps: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    duration_seconds: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    file_size_bytes: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)
    status: Mapped[str] = mapped_column(String(50), default="uploaded")  # uploaded, validated, processing, processed, error
    thumbnail_path: Mapped[Optional[str]] = mapped_column(String(500), nullable=True)

    match: Mapped["Match"] = relationship("Match", back_populates="videos")
    jobs: Mapped[List["ProcessingJob"]] = relationship("ProcessingJob", back_populates="video", cascade="all, delete-orphan")
    tracks: Mapped[List["PlayerTrack"]] = relationship("PlayerTrack", back_populates="video", cascade="all, delete-orphan")

class ProcessingJob(Base, TimestampMixin):
    __tablename__ = "processing_jobs"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    video_id: Mapped[int] = mapped_column(Integer, ForeignKey("videos.id", ondelete="CASCADE"), nullable=False)
    status: Mapped[str] = mapped_column(String(50), default="queued")  # queued, processing, completed, failed
    progress_percent: Mapped[float] = mapped_column(Float, default=0.0)
    current_step: Mapped[str] = mapped_column(String(100), default="Initializing")
    error_message: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    device_used: Mapped[Optional[str]] = mapped_column(String(50), nullable=True)  # CPU, CUDA:0
    processing_time_seconds: Mapped[Optional[float]] = mapped_column(Float, nullable=True)

    video: Mapped["Video"] = relationship("Video", back_populates="jobs")

class DetectedPlayer(Base):
    __tablename__ = "detected_players"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    video_id: Mapped[int] = mapped_column(Integer, ForeignKey("videos.id", ondelete="CASCADE"), nullable=False, index=True)
    frame_number: Mapped[int] = mapped_column(Integer, nullable=False, index=True)
    timestamp: Mapped[float] = mapped_column(Float, nullable=False)
    bbox_x1: Mapped[float] = mapped_column(Float, nullable=False)
    bbox_y1: Mapped[float] = mapped_column(Float, nullable=False)
    bbox_x2: Mapped[float] = mapped_column(Float, nullable=False)
    bbox_y2: Mapped[float] = mapped_column(Float, nullable=False)
    confidence: Mapped[float] = mapped_column(Float, nullable=False)
    class_name: Mapped[str] = mapped_column(String(50), default="player")

class PlayerTrack(Base):
    __tablename__ = "player_tracks"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    video_id: Mapped[int] = mapped_column(Integer, ForeignKey("videos.id", ondelete="CASCADE"), nullable=False, index=True)
    track_id: Mapped[int] = mapped_column(Integer, nullable=False, index=True)
    player_id: Mapped[Optional[int]] = mapped_column(Integer, ForeignKey("players.id", ondelete="SET NULL"), nullable=True)
    frame_number: Mapped[int] = mapped_column(Integer, nullable=False, index=True)
    timestamp: Mapped[float] = mapped_column(Float, nullable=False)
    center_x: Mapped[float] = mapped_column(Float, nullable=False)
    center_y: Mapped[float] = mapped_column(Float, nullable=False)
    bbox: Mapped[str] = mapped_column(String(100), nullable=False)  # JSON or comma-separated x1,y1,x2,y2
    confidence: Mapped[float] = mapped_column(Float, default=1.0)
    speed_px_s: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    distance_px: Mapped[Optional[float]] = mapped_column(Float, nullable=True)

    video: Mapped["Video"] = relationship("Video", back_populates="tracks")

class PlayerStatistic(Base, TimestampMixin):
    __tablename__ = "player_statistics"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    match_id: Mapped[int] = mapped_column(Integer, ForeignKey("matches.id", ondelete="CASCADE"), nullable=False, index=True)
    player_id: Mapped[int] = mapped_column(Integer, ForeignKey("players.id", ondelete="CASCADE"), nullable=False, index=True)
    total_distance_m: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    avg_speed_kmh: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    max_speed_kmh: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    active_duration_sec: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    inactive_duration_sec: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    heatmap_data_path: Mapped[Optional[str]] = mapped_column(String(500), nullable=True)
    is_calibrated: Mapped[bool] = mapped_column(Boolean, default=False)

    match: Mapped["Match"] = relationship("Match", back_populates="statistics")
    player: Mapped["Player"] = relationship("Player", back_populates="statistics")

class MatchEvent(Base, TimestampMixin):
    __tablename__ = "match_events"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    match_id: Mapped[int] = mapped_column(Integer, ForeignKey("matches.id", ondelete="CASCADE"), nullable=False, index=True)
    event_type: Mapped[str] = mapped_column(String(100), nullable=False)
    timestamp: Mapped[float] = mapped_column(Float, nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=False)
    is_coach_verified: Mapped[bool] = mapped_column(Boolean, default=False)
    metadata_json: Mapped[Optional[dict]] = mapped_column(JSON, nullable=True)

    match: Mapped["Match"] = relationship("Match", back_populates="events")

class Report(Base, TimestampMixin):
    __tablename__ = "reports"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    match_id: Mapped[int] = mapped_column(Integer, ForeignKey("matches.id", ondelete="CASCADE"), nullable=False, index=True)
    report_type: Mapped[str] = mapped_column(String(20), default="pdf")  # pdf, csv
    file_path: Mapped[str] = mapped_column(String(500), nullable=False)

    match: Mapped["Match"] = relationship("Match", back_populates="reports")
