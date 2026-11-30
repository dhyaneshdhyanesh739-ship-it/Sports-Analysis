import os
import cv2
from typing import Dict, Any, Generator, Tuple

class VideoPreprocessor:
    """Handles video validation, frame rate detection, resolution checks, and sampled extraction."""

    @staticmethod
    def inspect_video(file_path: str) -> Dict[str, Any]:
        """Inspects video metadata and assesses initial visual quality metrics."""
        if not os.path.exists(file_path):
            raise FileNotFoundError(f"Video file not found: {file_path}")

        cap = cv2.VideoCapture(file_path)
        if not cap.isOpened():
            raise ValueError(f"Failed to open video: {file_path}")

        fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
        frame_count = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
        width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
        height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
        duration = frame_count / fps if fps > 0 else 0.0

        # Basic sample check for illumination and blur
        ret, frame = cap.read()
        quality_assessment = {
            "is_low_res": width < 1280 or height < 720,
            "motion_blur_score": 0.0,
            "is_poor_lighting": False
        }

        if ret and frame is not None:
            gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
            laplacian_var = cv2.Laplacian(gray, cv2.CV_64F).var()
            quality_assessment["motion_blur_score"] = round(laplacian_var, 2)
            quality_assessment["is_poor_lighting"] = gray.mean() < 40 or gray.mean() > 220

        cap.release()

        return {
            "width": width,
            "height": height,
            "resolution": f"{width}x{height}",
            "fps": round(fps, 2),
            "frame_count": frame_count,
            "duration_seconds": round(duration, 2),
            "quality": quality_assessment
        }

    @staticmethod
    def extract_frames(
        file_path: str,
        sample_rate: int = 1
    ) -> Generator[Tuple[int, float, Any], None, None]:
        """
        Yields (frame_number, timestamp_seconds, frame_numpy_array) with configurable sample rate.
        """
        cap = cv2.VideoCapture(file_path)
        fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
        frame_idx = 0

        while cap.isOpened():
            ret, frame = cap.read()
            if not ret:
                break

            if frame_idx % sample_rate == 0:
                timestamp = frame_idx / fps
                yield (frame_idx, timestamp, frame)

            frame_idx += 1

        cap.release()
