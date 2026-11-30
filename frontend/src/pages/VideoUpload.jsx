import React, { useState } from 'react';
import { UploadCloud, FileVideo, CheckCircle2, AlertCircle, Play, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const supportedSports = ['Kho-Kho', 'Football', 'Basketball', 'Volleyball', 'Cricket'];

export default function VideoUpload() {
  const navigate = useNavigate();
  const [selectedSport, setSelectedSport] = useState('Kho-Kho');
  const [matchName, setMatchName] = useState('');
  const [teamA, setTeamA] = useState('');
  const [teamB, setTeamB] = useState('');
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = (e) => {
    e.preventDefault();
    if (!file) return;

    setUploading(true);
    let p = 0;
    const interval = setInterval(() => {
      p += 20;
      setProgress(p);
      if (p >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          navigate('/processing');
        }, 800);
      }
    }, 300);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl font-bold text-white mb-1">Upload Match Video for AI Analysis</h1>
        <p className="text-xs text-slate-400">
          Upload recorded match footage (MP4, MOV, AVI). Asynchronous background workers will extract frames, detect players with YOLO, and track movement.
        </p>
      </div>

      <form onSubmit={handleUpload} className="space-y-6">
        {/* Dropzone */}
        <div className="border-2 border-dashed border-slate-700 hover:border-cyan-500/50 bg-navy-900/40 rounded-xl p-8 text-center transition-colors">
          <input
            type="file"
            id="video-input"
            accept=".mp4,.mov,.avi"
            className="hidden"
            onChange={handleFileChange}
          />
          <label htmlFor="video-input" className="cursor-pointer flex flex-col items-center justify-center">
            <div className="w-14 h-14 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-3">
              <UploadCloud className="w-7 h-7" />
            </div>
            {file ? (
              <div className="space-y-1">
                <p className="text-sm font-semibold text-white">{file.name}</p>
                <p className="text-xs text-slate-400">{(file.size / (1024 * 1024)).toFixed(2)} MB • Ready for analysis</p>
              </div>
            ) : (
              <div className="space-y-1">
                <p className="text-sm font-medium text-slate-200">Drag & drop sports video, or browse files</p>
                <p className="text-xs text-slate-500">Supports 720p, 1080p, 4K (MP4, MOV, AVI) up to 500 MB</p>
              </div>
            )}
          </label>
        </div>

        {/* Metadata Fields */}
        <div className="bg-navy-900/60 border border-slate-800 rounded-xl p-6 space-y-4">
          <h2 className="text-sm font-semibold text-slate-200">Match Information</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Select Sport Profile</label>
              <select
                value={selectedSport}
                onChange={(e) => setSelectedSport(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
              >
                {supportedSports.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Match Name / Title</label>
              <input
                type="text"
                placeholder="e.g. Kho-Kho Inter-State Semi-Final"
                value={matchName}
                onChange={(e) => setMatchName(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Team A (Chasers / Attackers)</label>
              <input
                type="text"
                placeholder="e.g. Pune Warriors"
                value={teamA}
                onChange={(e) => setTeamA(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Team B (Defenders / Opponents)</label>
              <input
                type="text"
                placeholder="e.g. Mumbai Titans"
                value={teamB}
                onChange={(e) => setTeamB(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          <div className="pt-2 flex items-center gap-2 text-[11px] text-slate-400">
            <Info className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span>Automatic court calibration will prompt you to mark corners if homography coordinates are required for physical meter conversion.</span>
          </div>
        </div>

        {uploading && (
          <div className="bg-navy-900/80 border border-slate-800 rounded-xl p-4 space-y-2">
            <div className="flex justify-between text-xs text-slate-300">
              <span>Uploading & Queuing Background Worker...</span>
              <span>{progress}%</span>
            </div>
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
              <div
                className="bg-cyan-500 h-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={!file || uploading}
          className="w-full py-2.5 px-4 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-semibold text-xs tracking-wide uppercase transition-all shadow-lg shadow-cyan-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {uploading ? 'Processing & Dispatching...' : 'Start AI Analysis Pipeline'}
        </button>
      </form>
    </div>
  );
}
