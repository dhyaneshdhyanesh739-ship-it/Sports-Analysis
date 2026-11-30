# Development Setup Guide

This guide covers running the AI-Powered Multi-Sport Performance Analytics System locally or via Docker Compose.

---

## Prerequisites
- **Python**: 3.10+ (Tested on 3.11/3.13)
- **Node.js**: v18+ (Tested on v20/v25) & npm
- **Docker & Docker Compose** (Optional for containerized run)
- **FFmpeg**: Required for video processing and frame extraction
- **NVIDIA CUDA Toolkit** (Optional: only needed if leveraging GPU acceleration)

---

## 1. Quick Start via Docker Compose (Recommended)

1. **Clone & Configure Environment**:
   ```bash
   cp .env.example .env
   ```

2. **Launch All Services**:
   ```bash
   docker compose up -d --build
   ```

3. **Verify Service Health**:
   - Frontend Dashboard: `http://localhost:5173`
   - FastAPI Backend & Swagger API Docs: `http://localhost:8000/docs`
   - API System Health Check: `http://localhost:8000/health`
   - PostgreSQL Database: `localhost:5432` (user: `postgres`, db: `sports_analytics`)
   - Redis Message Broker: `localhost:6379`

---

## 2. Local Manual Setup (Without Docker)

### Backend Setup
1. **Navigate to project root and create virtual environment**:
   ```bash
   python -m venv venv
   # On Windows:
   .\venv\Scripts\activate
   # On Linux/macOS:
   source venv/bin/activate
   ```

2. **Install Python dependencies**:
   ```bash
   pip install -r backend/requirements.txt
   ```

3. **Start PostgreSQL & Redis** (or use local SQLite fallback configured in `.env`):
   ```bash
   # Set in .env:
   DATABASE_URL=sqlite:///./database/sports_analytics.db
   ```

4. **Run FastAPI Server**:
   ```bash
   uvicorn backend.app.main:app --host 0.0.0.0 --port 8000 --reload
   ```

5. **Start Celery Background Worker** (in separate terminal):
   ```bash
   celery -A backend.app.services.celery_app.celery_app worker --loglevel=info
   ```

### Frontend Setup
1. **Navigate to frontend directory**:
   ```bash
   cd frontend
   npm install
   ```

2. **Run Vite Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

---

## 3. Hardware Acceleration Strategy
- **Automatic Detection**: The system checks `torch.cuda.is_available()`.
- If a compatible NVIDIA GPU is detected, inference runs on CUDA with half-precision (`fp16`).
- If no GPU is available, the system smoothly falls back to CPU execution with lightweight image sizing (480p/640p) and sampled frame rates (`sample_rate >= 2`), ensuring non-GPU developers and cloud runners encounter zero crashes.
