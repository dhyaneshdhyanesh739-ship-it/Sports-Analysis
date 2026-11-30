import React from 'react';
import {
  Trophy,
  Users,
  Activity,
  CheckCircle2,
  Clock,
  Play,
  ArrowUpRight,
  Shield,
  Layers
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';
import { Link } from 'react-router-dom';

const activityData = [
  { time: '10:00', players: 12, fps: 28 },
  { time: '10:05', players: 14, fps: 29 },
  { time: '10:10', players: 15, fps: 27 },
  { time: '10:15', players: 16, fps: 30 },
  { time: '10:20', players: 14, fps: 28 },
  { time: '10:25', players: 15, fps: 29 },
];

const sportDistribution = [
  { sport: 'Kho-Kho', count: 18 },
  { sport: 'Football', count: 14 },
  { sport: 'Basketball', count: 9 },
  { sport: 'Volleyball', count: 7 },
  { sport: 'Cricket', count: 11 },
];

const recentMatches = [
  { id: 1, name: 'State Kho-Kho Championship Finals', sport: 'Kho-Kho', teamA: 'Warriors', teamB: 'Titans', date: 'Today, 14:30', status: 'Analyzed', confidence: '94.2%' },
  { id: 2, name: 'Inter-College Football Derby', sport: 'Football', teamA: 'Strikers FC', teamB: 'Dynamo', date: 'Yesterday', status: 'Analyzed', confidence: '91.8%' },
  { id: 3, name: 'Regional Basketball Semis', sport: 'Basketball', teamA: 'Hoopers', teamB: 'Lakers XI', date: '28 Nov 2026', status: 'Processing', confidence: '88.5%' },
  { id: 4, name: 'National Volleyball Invitational', sport: 'Volleyball', teamA: 'Spikers', teamB: 'Aces', date: '26 Nov 2026', status: 'Analyzed', confidence: '93.0%' }
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-navy-900 via-navy-800 to-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-medium mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
            Multi-Sport AI Engine Active
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white mb-2">
            AI Sports Performance & Player Tracking Platform
          </h1>
          <p className="text-sm text-slate-400 leading-relaxed mb-4">
            Unified detection and tracking powered by YOLO and ByteTrack. Tailored analytics modules for Kho-Kho, Football, Basketball, Volleyball, and Cricket with court calibration.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/upload"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-xs transition-colors shadow-lg shadow-cyan-500/20"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Upload & Analyze Match Video
            </Link>
            <Link
              to="/analysis"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors border border-slate-700"
            >
              <Layers className="w-3.5 h-3.5 text-cyan-400" />
              Interactive Match Analysis & 2D Board
            </Link>
            <Link
              to="/live"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors border border-slate-700"
            >
              <Activity className="w-3.5 h-3.5 text-emerald-400" />
              Live Webcam Tracker (Phase 8)
            </Link>
          </div>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-navy-900/60 border border-slate-800 p-5 rounded-xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-slate-400 font-medium">Matches Analyzed</span>
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
              <Trophy className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-white mb-1">59</div>
          <div className="text-xs text-emerald-400 flex items-center gap-1">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>+12% this week</span>
          </div>
        </div>

        <div className="bg-navy-900/60 border border-slate-800 p-5 rounded-xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-slate-400 font-medium">Unique Players Tracked</span>
            <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-white mb-1">428</div>
          <div className="text-xs text-slate-400">Across 5 supported sports</div>
        </div>

        <div className="bg-navy-900/60 border border-slate-800 p-5 rounded-xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-slate-400 font-medium">Avg Tracking Confidence</span>
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-white mb-1">92.4%</div>
          <div className="text-xs text-emerald-400">ByteTrack + BoT-SORT</div>
        </div>

        <div className="bg-navy-900/60 border border-slate-800 p-5 rounded-xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-slate-400 font-medium">Inference Throughput</span>
            <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
              <Activity className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-white mb-1">29.4 FPS</div>
          <div className="text-xs text-slate-400">Graceful CPU fallback active</div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-navy-900/60 border border-slate-800 p-5 rounded-xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-white text-sm">Tracking Stability & Player Count</h3>
              <p className="text-xs text-slate-400">Simultaneous player tracks over match frames</p>
            </div>
            <span className="text-xs bg-slate-800 text-slate-300 px-2.5 py-1 rounded">Live Timeline</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activityData}>
                <defs>
                  <linearGradient id="colorPlayers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="time" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }} />
                <Area type="monotone" dataKey="players" stroke="#06b6d4" strokeWidth={2} fillOpacity={1} fill="url(#colorPlayers)" name="Players Tracked" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-navy-900/60 border border-slate-800 p-5 rounded-xl">
          <div className="mb-4">
            <h3 className="font-semibold text-white text-sm">Matches Analyzed by Sport</h3>
            <p className="text-xs text-slate-400">Multi-sport distribution</p>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sportDistribution} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis type="number" stroke="#64748b" fontSize={11} />
                <YAxis dataKey="sport" type="category" stroke="#64748b" fontSize={11} width={80} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }} />
                <Bar dataKey="count" fill="#3b82f6" radius={[0, 4, 4, 0]} name="Matches" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Matches Table */}
      <div className="bg-navy-900/60 border border-slate-800 rounded-xl overflow-hidden">
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-white text-sm">Recent Match Sessions</h3>
            <p className="text-xs text-slate-400">Latest analyzed games and background jobs</p>
          </div>
          <Link to="/matches" className="text-xs text-cyan-400 hover:text-cyan-300 font-medium">
            View All Matches &rarr;
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/80 text-slate-400 uppercase tracking-wider text-[11px] border-b border-slate-800">
              <tr>
                <th className="px-5 py-3 font-medium">Match Title</th>
                <th className="px-5 py-3 font-medium">Sport</th>
                <th className="px-5 py-3 font-medium">Teams</th>
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-5 py-3 font-medium">Tracking Conf.</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {recentMatches.map((match) => (
                <tr key={match.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="px-5 py-3.5 font-medium text-white">{match.name}</td>
                  <td className="px-5 py-3.5">
                    <span className="px-2 py-0.5 rounded-full bg-slate-800 text-cyan-300 font-mono text-[11px]">
                      {match.sport}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-slate-400">{match.teamA} vs {match.teamB}</td>
                  <td className="px-5 py-3.5 text-slate-400">{match.date}</td>
                  <td className="px-5 py-3.5 font-mono text-emerald-400">{match.confidence}</td>
                  <td className="px-5 py-3.5">
                    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                      match.status === 'Analyzed'
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                        : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                    }`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                      {match.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <Link
                      to="/analysis"
                      className="text-cyan-400 hover:text-cyan-300 font-medium inline-flex items-center gap-1"
                    >
                      Inspect
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
