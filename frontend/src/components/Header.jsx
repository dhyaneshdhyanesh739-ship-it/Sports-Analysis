import React from 'react';
import { Bell, ShieldCheck, User } from 'lucide-react';

export default function Header() {
  return (
    <header className="h-16 bg-navy-900/70 backdrop-blur-md border-b border-slate-800 px-6 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-full">
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          <span>FastAPI Backend: <strong className="text-slate-200 font-semibold">Online</strong></span>
          <span className="text-slate-600">|</span>
          <span>Sports: <strong className="text-cyan-400 font-semibold">Kho-Kho, Football +3</strong></span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg relative">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-cyan-500"></span>
        </button>

        <div className="flex items-center gap-3 pl-3 border-l border-slate-800">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center text-xs font-bold text-white shadow-inner">
            DA
          </div>
          <div className="hidden sm:block text-left text-xs">
            <div className="font-semibold text-slate-200">Coach / Analyst</div>
            <div className="text-[10px] text-slate-500">Dhyanesh (Admin)</div>
          </div>
        </div>
      </div>
    </header>
  );
}
