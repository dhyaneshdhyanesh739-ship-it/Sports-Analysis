import React, { useState } from 'react';
import { Settings as SettingsIcon, Cpu, HardDrive, Shield, Check } from 'lucide-react';

export default function Settings() {
  const [deviceStrategy, setDeviceStrategy] = useState('auto');
  const [confThreshold, setConfThreshold] = useState(0.35);
  const [modelWeights, setModelWeights] = useState('yolov8n.pt');

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-xl font-bold text-white mb-1">System & AI Settings</h1>
        <p className="text-xs text-slate-400">Configure hardware acceleration, YOLO weights, tracking algorithms, and storage roots.</p>
      </div>

      <div className="bg-navy-900/60 border border-slate-800 rounded-xl p-6 space-y-6">
        <div>
          <label className="block text-xs font-semibold text-white mb-1">Inference Hardware Strategy</label>
          <p className="text-xs text-slate-400 mb-3">Automatic GPU detection with automatic fallback to CPU if CUDA is unavailable.</p>
          <div className="grid grid-cols-3 gap-3">
            {[
              { id: 'auto', label: 'Auto (Recommended)', desc: 'Detect CUDA else CPU' },
              { id: 'cuda', label: 'Force CUDA / GPU', desc: 'Require NVIDIA GPU' },
              { id: 'cpu', label: 'Force CPU Only', desc: 'Low-res lightweight mode' }
            ].map((opt) => (
              <button
                key={opt.id}
                onClick={() => setDeviceStrategy(opt.id)}
                className={`p-3 rounded-lg border text-left transition-all ${
                  deviceStrategy === opt.id
                    ? 'bg-cyan-500/10 border-cyan-500/50 text-white'
                    : 'bg-slate-900/40 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="text-xs font-bold text-white mb-1">{opt.label}</div>
                <div className="text-[11px] text-slate-400">{opt.desc}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-800">
          <div className="flex justify-between items-center mb-1">
            <label className="text-xs font-semibold text-white">Detection Confidence Threshold</label>
            <span className="font-mono text-cyan-400 text-xs font-bold">{confThreshold}</span>
          </div>
          <p className="text-xs text-slate-400 mb-3">Filter bounding box detections with confidence below this value.</p>
          <input
            type="range"
            min="0.1"
            max="0.9"
            step="0.05"
            value={confThreshold}
            onChange={(e) => setConfThreshold(parseFloat(e.target.value))}
            className="w-full accent-cyan-500"
          />
        </div>

        <div className="pt-4 border-t border-slate-800">
          <label className="block text-xs font-semibold text-white mb-1">YOLO Pretrained / Custom Model Weights</label>
          <input
            type="text"
            value={modelWeights}
            onChange={(e) => setModelWeights(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
          />
          <p className="text-[11px] text-slate-500 mt-1">Specify .pt model weights path (e.g. yolov8n.pt or custom sports checkpoint).</p>
        </div>

        <div className="pt-2">
          <button className="px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-xs transition-colors flex items-center gap-1.5 shadow-lg shadow-cyan-500/20">
            <Check className="w-3.5 h-3.5" /> Save Configuration
          </button>
        </div>
      </div>
    </div>
  );
}
