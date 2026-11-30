import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Trophy,
  UploadCloud,
  Cpu,
  Tv,
  Users,
  BarChart3,
  Flame,
  History,
  FileSpreadsheet,
  Camera,
  Settings,
  Activity
} from 'lucide-react';

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/matches', label: 'Match Management', icon: Trophy },
  { path: '/sports', label: 'Sports Selection', icon: Flame },
  { path: '/upload', label: 'Video Upload', icon: UploadCloud },
  { path: '/processing', label: 'Processing Jobs', icon: Cpu },
  { path: '/analysis', label: 'Match Analysis', icon: Tv },
  { path: '/player-analytics', label: 'Player Analytics', icon: Users },
  { path: '/team-analytics', label: 'Team Analytics', icon: BarChart3 },
  { path: '/history', label: 'Match History', icon: History },
  { path: '/reports', label: 'Reports & Evals', icon: FileSpreadsheet },
  { path: '/live', label: 'Live Camera (Opt)', icon: Camera },
  { path: '/settings', label: 'System Settings', icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-navy-900 border-r border-slate-800/80 flex flex-col shrink-0 min-h-screen">
      {/* Brand Logo */}
      <div className="h-16 flex items-center px-6 gap-3 border-b border-slate-800">
        <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
          <Activity className="w-5 h-5 text-white" />
        </div>
        <div>
          <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-slate-200 to-cyan-400 bg-clip-text text-transparent">
            SportsIQ
          </span>
          <span className="text-[10px] block uppercase tracking-widest text-cyan-400 font-semibold">
            AI Analytics
          </span>
        </div>
      </div>

      {/* Nav list */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* System Status Pill */}
      <div className="p-4 border-t border-slate-800 bg-navy-950/60">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Inference: CPU/CUDA
          </span>
          <span className="text-[11px] font-mono bg-slate-800 px-1.5 py-0.5 rounded text-cyan-300">
            v1.0
          </span>
        </div>
      </div>
    </aside>
  );
}
