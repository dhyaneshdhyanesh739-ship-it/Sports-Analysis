from datetime import datetime
from typing import Optional, List, Any
from pydantic import BaseModel, EmailStr, Field, ConfigDict

# ----------------- Auth & User Schemas -----------------
class UserRegister(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=6)
    full_name: Optional[str] = None
    role: Optional[str] = "analyst"

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"

class UserResponse(BaseModel):
    id: int
    email: EmailStr
    full_name: Optional[str] = None
    role: str
    is_active: bool
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)

# ----------------- Team Schemas -----------------
class TeamCreate(BaseModel):
    name: str
    sport: str
    coach_name: Optional[str] = None
    logo_url: Optional[str] = None

class TeamUpdate(BaseModel):
    name: Optional[str] = None
    sport: Optional[str] = None
    coach_name: Optional[str] = None
    logo_url: Optional[str] = None

class TeamResponse(BaseModel):
    id: int
    name: str
    sport: str
    coach_name: Optional[str] = None
    logo_url: Optional[str] = None
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)

# ----------------- Player Schemas -----------------
class PlayerCreate(BaseModel):
    team_id: int
    name: str
    jersey_number: Optional[int] = None
    role_position: Optional[str] = None

class PlayerUpdate(BaseModel):
    team_id: Optional[int] = None
    name: Optional[str] = None
    jersey_number: Optional[int] = None
    role_position: Optional[str] = None

class PlayerResponse(BaseModel):
    id: int
    team_id: int
    name: str
    jersey_number: Optional[int] = None
    role_position: Optional[str] = None
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)

# ----------------- Match Schemas -----------------
class MatchCreate(BaseModel):
    name: str
    sport: str
    team_a_id: Optional[int] = None
    team_b_id: Optional[int] = None
    match_date: Optional[datetime] = None
    location: Optional[str] = None

class MatchUpdate(BaseModel):
    name: Optional[str] = None
    sport: Optional[str] = None
    team_a_id: Optional[int] = None
    team_b_id: Optional[int] = None
    match_date: Optional[datetime] = None
    location: Optional[str] = None
    status: Optional[str] = None

class MatchResponse(BaseModel):
    id: int
    name: str
    sport: str
    team_a_id: Optional[int] = None
    team_b_id: Optional[int] = None
    match_date: Optional[datetime] = None
    location: Optional[str] = None
    status: str
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)

# ----------------- Video & Job Schemas -----------------
class VideoResponse(BaseModel):
    id: int
    match_id: int
    filename: str
    file_path: str
    resolution: Optional[str] = None
    fps: Optional[float] = None
    duration_seconds: Optional[float] = None
    file_size_bytes: Optional[int] = None
    status: str
    thumbnail_path: Optional[str] = None
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)

class ProcessingJobResponse(BaseModel):
    id: int
    video_id: int
    status: str
    progress_percent: float
    current_step: str
    error_message: Optional[str] = None
    device_used: Optional[str] = None
    processing_time_seconds: Optional[float] = None
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)

# ----------------- Analytics & Stats Schemas -----------------
class PlayerStatisticsResponse(BaseModel):
    id: int
    match_id: int
    player_id: int
    total_distance_m: Optional[float] = None
    avg_speed_kmh: Optional[float] = None
    max_speed_kmh: Optional[float] = None
    active_duration_sec: Optional[float] = None
    inactive_duration_sec: Optional[float] = None
    is_calibrated: bool

    model_config = ConfigDict(from_attributes=True)

class MatchAnalyticsResponse(BaseModel):
    match_id: int
    sport: str
    total_players_tracked: int
    tracking_confidence_avg: float
    calibration_status: str
    summary_notes: str
    players: List[PlayerStatisticsResponse] = []

class HeatmapResponse(BaseModel):
    match_id: int
    player_id: Optional[int] = None
    grid_data: List[List[float]] = []
    width: int = 50
    height: int = 30
    is_calibrated: bool = False

# ----------------- Report Schemas -----------------
class ReportResponse(BaseModel):
    id: int
    match_id: int
    report_type: str
    file_path: str
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
