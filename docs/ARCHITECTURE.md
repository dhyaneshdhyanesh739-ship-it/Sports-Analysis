# System Architecture: AI-Powered Multi-Sport Performance Analytics System

## 1. System Overview
The **AI-Powered Multi-Sport Performance Analytics System** is a unified full-stack sports video intelligence platform. It processes recorded match footage, tracks athletes across frames, performs court homography calibration, computes physical performance metrics (distance, velocities, active/passive time), and delivers sport-tailored tactical analytics.

### Initial Supported Sports
1. **Kho-Kho** (Chaser vs Defender dynamics, chase duration, sitting box occupancy, coach-confirmed tags)
2. **Football** (High-intensity sprint distance, spatial heatmaps, team formations, ball tracking hooks)
3. **Basketball** (Paint vs perimeter occupancy, transition pace, fast-break speed)
4. **Volleyball** (Rotational formations, front/back row court coverage)
5. **Cricket** (30-yard fielding density, boundary patrol, bowler run-up tracking)

---

## 2. High-Level Architecture Diagram

```mermaid
flowchart TD
    subgraph ClientLayer["Frontend Client (React + Vite + Tailwind CSS)"]
        UI["Dashboard & Match Management"]
        Uploader["Video Dropzone & Metadata"]
        PlayerUI["Interactive Video & Tracking Overlay"]
        HeatmapUI["Court Spatial Density Viewer"]
        LiveUI["Live Camera Preview (WebSocket)"]
    end

    subgraph APILayer["Backend API Gateway (FastAPI)"]
        Auth["JWT Auth & Role Guard"]
        MatchSvc["Match & Team Management"]
        VideoSvc["Video Ingestion & Validation"]
        JobSvc["Job Queue Dispatcher"]
        AnalyticsSvc["Analytics & Statistics Engine"]
        ReportSvc["PDF & CSV Export"]
    end

    subgraph AsyncLayer["Asynchronous Task Pipeline"]
        Redis["Redis Message Broker & Result Store"]
        Worker["Celery Processing Worker"]
    end

    subgraph AIEngine["Computer Vision Engine (Shared Core)"]
        Preprocessor["Frame Sampling & Video QC (OpenCV)"]
        YOLO["YOLOv8 Player Detection (PyTorch)"]
        Tracker["ByteTrack / BoT-SORT Multi-Object Association"]
        Calibrator["4-Point Perspective Court Homography"]
    end

    subgraph AnalyticsEngine["Sport-Specific Analytics Modules"]
        KhoKhoMod["Kho-Kho Engine"]
        FootballMod["Football Engine"]
        BasketballMod["Basketball Engine"]
        VolleyballMod["Volleyball Engine"]
        CricketMod["Cricket Engine"]
    end

    subgraph StorageLayer["Data & Persistence Layer"]
        PG[("PostgreSQL Database")]
        FileStore[("File Storage: Videos, Frames, Parquet/JSON Tracks, Reports")]
    end

    UI -->|REST / JSON| APILayer
    VideoSvc -->|Save Raw Video| FileStore
    JobSvc -->|Publish Task| Redis
    Redis --> Worker
    Worker --> Preprocessor
    Preprocessor --> YOLO
    YOLO --> Tracker
    Tracker --> Calibrator
    Calibrator --> AnalyticsEngine
    AnalyticsEngine --> KhoKhoMod
    AnalyticsEngine --> FootballMod
    AnalyticsEngine --> BasketballMod
    AnalyticsEngine --> VolleyballMod
    AnalyticsEngine --> CricketMod
    Worker -->|Write Telemetry & Reports| FileStore
    Worker -->|Update Summary Stats| PG
    AnalyticsSvc -->|Query Stats| PG
    AnalyticsSvc -->|Read Frame Tracks| FileStore
```

---

## 3. Computer Vision & Inference Hardware Strategy

### GPU Acceleration Mode
- Utilizes PyTorch with NVIDIA CUDA runtime.
- Half-precision (`fp16`) enabled for higher batch inference throughput.
- Target inference throughput: > 25 FPS on 1080p footage.

### CPU Graceful Fallback Mode
- When no CUDA device is present, runtime dynamically binds to CPU threads (`cpu`).
- Automatic resolution scaling: frame inference scaled to 480p/640p with frame skip sampling (`sample_rate = 2` or `3`).
- Fully functional without requiring dedicated GPU hardware.

---

## 4. Asynchronous Queue Architecture
Video inference is fundamentally decoupled from the synchronous HTTP request lifecycle:
1. User uploads video file via `/api/videos/upload`.
2. Metadata (resolution, FPS, duration, file size) is extracted and validated.
3. Job entry is created in PostgreSQL with status `queued`.
4. Asynchronous Celery worker picks up job from Redis queue.
5. Worker updates `progress_percent` and `current_step` sequentially:
   - `10%`: Frame extraction & illumination check
   - `40%`: YOLO player detection
   - `70%`: ByteTrack trajectory association
   - `90%`: Perspective transform & sports metrics calculation
   - `100%`: Completed and ready for inspection.
