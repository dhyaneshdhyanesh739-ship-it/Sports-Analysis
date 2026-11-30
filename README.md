# AI-Powered Multi-Sport Performance Analytics System

![SportsIQ Banner](https://img.shields.io/badge/SportsIQ-AI%20Analytics-cyan?style=for-the-badge)
![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![PyTorch](https://img.shields.io/badge/PyTorch-EE4C2C?style=for-the-badge&logo=pytorch&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)

An enterprise-grade, full-stack sports video analytics platform that analyzes recorded matches, detects and tracks individual athletes, performs perspective court calibration, and produces player-wise and team-wise tactical metrics.

---

## Supported Initial Sports
- **Kho-Kho**: Chaser vs defender dynamics, chase turn durations, sitting box occupancy, coach-verified touch-outs.
- **Football (Soccer)**: Player spatial coverage, high-intensity sprint tracking, tactical formations, optional ball tracking.
- **Basketball**: Paint vs perimeter court occupancy, transition pace, fast-break speed.
- **Volleyball**: Rotational positions, front/back row court coverage.
- **Cricket**: 30-yard fielding density, boundary patrol, bowler run-up tracking.

---

## Technical Architecture

```
sports-analytics/
├── frontend/                     # React 18 + Vite + Tailwind CSS + Recharts
│   ├── src/
│   │   ├── components/           # Sidebar, Header, Nav
│   │   ├── pages/                # Dashboard, Upload, Processing, Analysis, Analytics, Reports, etc.
│   │   └── services/             # API client services
│   ├── Dockerfile
│   └── package.json
├── backend/                      # Python FastAPI REST API & WebSocket
│   ├── app/
│   │   ├── routes/               # Modular API routes (auth, teams, players, matches, videos, jobs, etc.)
│   │   ├── models/               # SQLAlchemy 2.0 ORM models
│   │   ├── schemas/              # Pydantic schemas
│   │   ├── database/             # Database session and base declarative
│   │   ├── services/             # Celery app, auth, and worker tasks
│   │   └── main.py               # Application entrypoint
│   ├── Dockerfile
│   └── requirements.txt
├── ai_engine/                    # Shared Computer Vision Core
│   ├── detection/                # YOLOv8 Player Detector with GPU/CPU auto-fallback
│   ├── tracking/                 # ByteTrack / BoT-SORT multi-object tracker
│   ├── preprocessing/            # OpenCV video QC and sampled frame extraction
│   ├── calibration/              # 4-Point Homography perspective court calibrator
│   └── model_manager/            # Hardware acceleration manager (CUDA vs CPU)
├── analytics/                    # Movement & Multi-Sport Modules
│   ├── movement/                 # Distance (m), velocities (km/h), active/inactive durations
│   ├── heatmaps/                 # 2D spatial occupancy density grid generator
│   └── sports/                   # Sport-specific rules engines
│       ├── kho_kho/
│       ├── football/
│       ├── basketball/
│       ├── volleyball/
│       └── cricket/
├── storage/                      # Videos, processed outputs, frame caches, tracks, reports
├── database/                     # Migrations & local SQLite fallback
├── docs/                         # Architecture, ERD, and setup guides
├── docker-compose.yml            # Multi-container orchestration (DB, Redis, Backend, Worker, Frontend)
└── .env.example                  # Environment configuration template
```

---

## Technology Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18 + Vite, Tailwind CSS, Lucide Icons |
| **Data Visualization** | Recharts (Area, Bar, Histograms) |
| **Backend API** | Python FastAPI, Uvicorn, Pydantic v2 |
| **Database & ORM** | PostgreSQL 15, SQLAlchemy 2.0 |
| **Task Queue & Cache** | Celery 5.3, Redis 7 |
| **Computer Vision** | OpenCV 4.9, NumPy, Pandas |
| **AI Detection & Tracking**| Ultralytics YOLOv8, ByteTrack, BoT-SORT |
| **Reporting** | ReportLab (PDF), CSV export |
| **Orchestration** | Docker, Docker Compose |

---

## Hardware Strategy
- **CUDA GPU Available**: Utilizes CUDA runtime with FP16 half-precision and larger inference batching (16 frames).
- **CPU Fallback**: Gracefully falls back to CPU execution with lightweight image sizing and configurable frame sampling intervals (`sample_rate = 2`), ensuring zero crashed executions on non-GPU workstations.

---

## Getting Started

### 1. Environment Configuration
```bash
cp .env.example .env
```

### 2. Run with Docker Compose
```bash
docker compose up -d --build
```
- **Web UI**: [http://localhost:5173](http://localhost:5173)
- **FastAPI Documentation**: [http://localhost:8000/docs](http://localhost:8000/docs)
- **API Health Check**: [http://localhost:8000/health](http://localhost:8000/health)

### 3. Local Development Mode
Refer to [docs/DEVELOPMENT_SETUP.md](file:///d:/sports/docs/DEVELOPMENT_SETUP.md) for step-by-step instructions for running without Docker.

---

## Documentation Links
- [System Architecture Document](file:///d:/sports/docs/ARCHITECTURE.md)
- [Database Entity-Relationship Diagram (ERD)](file:///d:/sports/docs/DATABASE_ERD.md)
- [Development Setup Guide](file:///d:/sports/docs/DEVELOPMENT_SETUP.md)

---

## License
MIT License. Developed for advanced sports performance intelligence.
