import React from 'react';
import { Cpu, CheckCircle2, Clock, AlertTriangle, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';

const mockJobs = [
  {
    id: 101,
    video: 'kho_kho_finals_2026.mp4',
    sport: 'Kho-Kho',
    status: 'completed',
    progress: 100,
    currentStep: 'Analytics and Heatmap Generated',
    device: 'CUDA:0 (RTX)',
    duration: '1m 42s'
  },
  {
    id: 102,
    video: 'football_derby_q1.mp4',
    sport: 'Football',
    status: 'processing',
    progress: 68,
    currentStep: 'ByteTrack Multi-Object Tracking',
    device: 'CPU (Fallback Mode)',
    duration: '2m 10s'
  },
  {
    id: 103,
    video: 'basketball_semis.mp4',
    sport: 'Basketball',
    status: 'queued',
    progress: 0,
    currentStep: 'Queued in Redis Celery Worker',
    device: 'Auto-Detect',
    duration: '-'
  }
];

export default function VideoProcessing() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white mb-1">Background Processing Jobs</h1>
          <p className="text-xs text-slate-400">
            Asynchronous Celery workers handle frame extraction, YOLO inference, ByteTrack association, and metric aggregation.
          </p>
        </div>
        <button className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium flex items-center gap-1.5 border border-slate-700">
          <RefreshCw className="w-3.5 h-3.5" /> Refresh Queue
        </button>
      </div>

      <div className="space-y-4">
        {mockJobs.map((job) => (
          <div key={job.id} className="bg-navy-900/60 border border-slate-800 rounded-xl p-5 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-slate-800 text-cyan-400">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm text-white">{job.video}</span>
                    <span className="text-[10px] bg-slate-800 text-cyan-300 px-2 py-0.5 rounded font-mono">
                      {job.sport}
                    </span>
                  </div>
                  <div className="text-xs text-slate-400 flex items-center gap-2 mt-0.5">
                    <span>Job #{job.id}</span>
                    <span>•</span>
                    <span>Device: {job.device}</span>
                    <span>•</span>
                    <span>Elapsed: {job.duration}</span>
                  </div>
                </div>
              </div>

              <div>
                <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
                  job.status === 'completed'
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                    : job.status === 'processing'
                    ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
                    : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                }`}>
                  {job.status === 'completed' && <CheckCircle2 className="w-3.5 h-3.5" />}
                  {job.status === 'processing' && <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>}
                  {job.status === 'queued' && <Clock className="w-3.5 h-3.5" />}
                  <span className="capitalize">{job.status}</span>
                </span>
              </div>
            </div>

            {/* Progress bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-slate-400">
                <span>{job.currentStep}</span>
                <span className="font-mono text-slate-200">{job.progress}%</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    job.status === 'completed' ? 'bg-emerald-500' : 'bg-cyan-500'
                  }`}
                  style={{ width: `${job.progress}%` }}
                ></div>
              </div>
            </div>

            {job.status === 'completed' && (
              <div className="pt-2 flex justify-end">
                <Link
                  to="/analysis"
                  className="px-3 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-xs transition-colors"
                >
                  Open Match Analysis &rarr;
                </Link>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
