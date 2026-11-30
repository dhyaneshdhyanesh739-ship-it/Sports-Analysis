from typing import List, Dict, Any, Optional
import numpy as np
from ai_engine.model_manager.hardware import HardwareManager

class DetectionResult:
    def __init__(self, bbox: List[float], confidence: float, class_id: int, class_name: str = "player"):
        self.bbox = bbox  # [x1, y1, x2, y2]
        self.confidence = confidence
        self.class_id = class_id
        self.class_name = class_name

    def to_dict(self) -> Dict[str, Any]:
        return {
            "bbox": [round(c, 2) for c in self.bbox],
            "confidence": round(self.confidence, 4),
            "class_id": self.class_id,
            "class_name": self.class_name
        }

class YOLOPlayerDetector:
    """YOLO-based player detector with automatic hardware selection and confidence filtering."""

    def __init__(self, model_path: str = "yolov8n.pt", conf_thresh: float = 0.35, device: str = "auto"):
        self.model_path = model_path
        self.conf_thresh = conf_thresh
        self.hardware = HardwareManager.get_optimal_device(device)
        self.device = self.hardware["device"]
        self.model = None

    def load_model(self):
        """Loads Ultralytics YOLO model."""
        try:
            from ultralytics import YOLO
            self.model = YOLO(self.model_path)
        except Exception as e:
            # Fallback or stub when weights or library are initializing
            self.model = None
            print(f"[Detector] Notice: Model loading deferred or fallback: {e}")

    def detect_frame(self, frame: np.ndarray) -> List[DetectionResult]:
        """Runs detection on a single video frame."""
        if self.model is None:
            self.load_model()

        if self.model is None:
            return []

        # YOLO inference (target class 0 is 'person' in standard COCO dataset)
        results = self.model(
            frame,
            conf=self.conf_thresh,
            classes=[0],  # Filter for players / persons
            device=self.device,
            verbose=False
        )

        detections = []
        for r in results:
            boxes = r.boxes
            for box in boxes:
                xyxy = box.xyxy[0].cpu().numpy().tolist()
                conf = float(box.conf[0].cpu().numpy())
                cls_id = int(box.cls[0].cpu().numpy())
                detections.append(DetectionResult(xyxy, conf, cls_id, "player"))

        return detections
