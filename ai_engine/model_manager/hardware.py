import os
from typing import Dict, Any

class HardwareManager:
    """Manages hardware acceleration (CUDA/GPU vs CPU fallback)."""

    @staticmethod
    def get_optimal_device(preference: str = "auto") -> Dict[str, Any]:
        """
        Detects GPU availability and returns appropriate device configuration.
        Implements graceful CPU fallback.
        """
        device = "cpu"
        device_name = "CPU"
        half_precision = False

        if preference.lower() in ("auto", "cuda", "gpu"):
            try:
                import torch
                if torch.cuda.is_available():
                    device = "cuda:0"
                    device_name = torch.cuda.get_device_name(0)
                    half_precision = True
            except ImportError:
                pass

        return {
            "device": device,
            "device_name": device_name,
            "half_precision": half_precision,
            "is_gpu": device.startswith("cuda"),
            "recommended_batch_size": 16 if device.startswith("cuda") else 4,
            "recommended_img_size": 640 if device.startswith("cuda") else 480
        }
