from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.app.config import settings
from backend.app.database.base import Base
from backend.app.database.session import engine, SessionLocal
from backend.app.services.seed_data import seed_database_defaults
from backend.app.routes import (
    auth,
    teams,
    players,
    matches,
    videos,
    jobs,
    analytics,
    reports,
    health
)

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Initialize database tables
    Base.metadata.create_all(bind=engine)
    # Seed default data
    db = SessionLocal()
    try:
        seed_database_defaults(db)
    finally:
        db.close()
    yield

# Also create all tables at import time for SQLite and sync runners
Base.metadata.create_all(bind=engine)
_db = SessionLocal()
try:
    seed_database_defaults(_db)
finally:
    _db.close()

app = FastAPI(
    title=settings.APP_NAME,
    description="Full-stack AI Multi-Sport Performance Analytics API with Computer Vision & Tracking Engine",
    version="1.0.0",
    lifespan=lifespan
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount API Routers
app.include_router(health.router)
app.include_router(auth.router)
app.include_router(teams.router)
app.include_router(players.router)
app.include_router(matches.router)
app.include_router(videos.router)
app.include_router(jobs.router)
app.include_router(analytics.router)
app.include_router(reports.router)

@app.get("/")
def root():
    return {
        "message": "Welcome to AI-Powered Multi-Sport Performance Analytics System API",
        "docs_url": "/docs",
        "health_check": "/health"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("backend.app.main:app", host=settings.HOST, port=settings.PORT, reload=settings.DEBUG)
