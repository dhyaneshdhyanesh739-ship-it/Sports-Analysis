# Database Entity-Relationship Diagram (ERD)

## Database Overview
The relational persistence layer is built on PostgreSQL with SQLAlchemy 2.0 ORM.
Large binary streams (raw MP4 videos, annotated videos, frame clips) and high-frequency coordinate timeseries (Parquet/JSON) are stored in the file storage layer with index references and summarized statistics in PostgreSQL.

---

## 1. Entity-Relationship Diagram (Mermaid)

```mermaid
erDiagram
    USERS ||--o{ MATCHES : "analyzes"
    TEAMS ||--o{ PLAYERS : "has"
    TEAMS ||--o{ MATCHES : "team_a"
    TEAMS ||--o{ MATCHES : "team_b"
    MATCHES ||--o{ VIDEOS : "records"
    MATCHES ||--o{ MATCH_EVENTS : "logs"
    MATCHES ||--o{ REPORTS : "generates"
    MATCHES ||--o{ PLAYER_STATISTICS : "produces"
    PLAYERS ||--o{ PLAYER_STATISTICS : "earns"
    PLAYERS ||--o{ PLAYER_TRACKS : "mapped_to"
    VIDEOS ||--o{ PROCESSING_JOBS : "triggers"
    VIDEOS ||--o{ DETECTED_PLAYERS : "detects"
    VIDEOS ||--o{ PLAYER_TRACKS : "tracks"

    USERS {
        int id PK
        string email UK
        string hashed_password
        string full_name
        string role
        boolean is_active
        datetime created_at
        datetime updated_at
    }

    TEAMS {
        int id PK
        string name
        string sport
        string coach_name
        string logo_url
        datetime created_at
        datetime updated_at
    }

    PLAYERS {
        int id PK
        int team_id FK
        string name
        int jersey_number
        string role_position
        datetime created_at
        datetime updated_at
    }

    MATCHES {
        int id PK
        string name
        string sport
        int team_a_id FK
        int team_b_id FK
        datetime match_date
        string location
        string status
        datetime created_at
        datetime updated_at
    }

    VIDEOS {
        int id PK
        int match_id FK
        string filename
        string file_path
        string resolution
        float fps
        float duration_seconds
        int file_size_bytes
        string status
        string thumbnail_path
        datetime created_at
        datetime updated_at
    }

    PROCESSING_JOBS {
        int id PK
        int video_id FK
        string status
        float progress_percent
        string current_step
        text error_message
        string device_used
        float processing_time_seconds
        datetime created_at
        datetime updated_at
    }

    DETECTED_PLAYERS {
        int id PK
        int video_id FK
        int frame_number
        float timestamp
        float bbox_x1
        float bbox_y1
        float bbox_x2
        float bbox_y2
        float confidence
        string class_name
    }

    PLAYER_TRACKS {
        int id PK
        int video_id FK
        int track_id
        int player_id FK
        int frame_number
        float timestamp
        float center_x
        float center_y
        string bbox
        float confidence
        float speed_px_s
        float distance_px
    }

    PLAYER_STATISTICS {
        int id PK
        int match_id FK
        int player_id FK
        float total_distance_m
        float avg_speed_kmh
        float max_speed_kmh
        float active_duration_sec
        float inactive_duration_sec
        string heatmap_data_path
        boolean is_calibrated
        datetime created_at
        datetime updated_at
    }

    MATCH_EVENTS {
        int id PK
        int match_id FK
        string event_type
        float timestamp
        text description
        boolean is_coach_verified
        json metadata_json
        datetime created_at
        datetime updated_at
    }

    REPORTS {
        int id PK
        int match_id FK
        string report_type
        string file_path
        datetime created_at
        datetime updated_at
    }
```

---

## 2. Table Indexing & Optimization Strategy
1. **Foreign Key Indexes**: All foreign keys (`match_id`, `video_id`, `team_id`, `player_id`) have explicit B-tree indexes for fast joins.
2. **High-Frequency Coordinates**: `detected_players` and `player_tracks` have composite indexes on `(video_id, frame_number)` and `(video_id, track_id)`.
3. **Partitioning**: In high-scale production, `player_tracks` can be partitioned by `video_id` or exported directly to Apache Parquet in the `storage/tracks/` folder to optimize query latency.
