import React, { useState } from 'react';
import { Camera, Shield, Play, Square, AlertCircle } from 'lucide-react';

export default function LiveCamera() {
  const [isActive, setIsActive] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">Optional Module</span>
          <h1 className="text-xl font-bold text-white">Live Camera Stream & Real-Time Inference</h1>
        </div>

        <button
          onClick={() => setIsActive(!isActive)}
          className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all ${
            isActive
              ? 'bg-rose-500 hover:bg-rose-400 text-white'
              : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950'
          }`}
        >
          {isActive ? <Square className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
          <span>{isActive ? 'Stop Live Feed' : 'Connect Camera Feed'}</span>
        </button>
      </div>

      <div className="bg-navy-900/60 border border-slate-800 rounded-xl p-4 flex items-center gap-3 text-xs text-slate-300">
        <Shield className="w-4 h-4 text-cyan-400 shrink-0" />
        <span>
          <strong>Privacy Notice:</strong> Live video frames are processed locally for real-time sports player detection and tracking over WebSockets. No unauthorized footage is broadcast externally.
        </span>
      </div>

      <div className="aspect-video bg-slate-950 border border-slate-800 rounded-xl flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
        {isActive ? (
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              Live Inference Active: 28.5 FPS
            </div>
            <p className="text-xs text-slate-400">Transmitting sampled frames via WebSocket to FastAPI backend</p>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500 mx-auto">
              <Camera className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-300">Camera source is idle</p>
              <p className="text-xs text-slate-500">Connect a webcam or USB capture card to begin live player detection</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
