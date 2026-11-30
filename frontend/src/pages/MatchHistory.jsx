import React from 'react';
import { History, Calendar, Eye, Download } from 'lucide-react';
import { Link } from 'react-router-dom';

const matchArchive = [
  { id: 1, name: 'State Kho-Kho Finals', sport: 'Kho-Kho', date: '30 Nov 2026', teams: 'Warriors vs Titans', winner: 'Warriors' },
  { id: 2, name: 'Football Derby Q1', sport: 'Football', date: '29 Nov 2026', teams: 'Strikers vs Dynamo', winner: 'Strikers' },
  { id: 3, name: 'Basketball Semis', sport: 'Basketball', date: '28 Nov 2026', teams: 'Hoopers vs Lakers XI', winner: 'Lakers XI' },
  { id: 4, name: 'Volleyball Cup Match', sport: 'Volleyball', date: '26 Nov 2026', teams: 'Spikers vs Aces', winner: 'Spikers' }
];

export default function MatchHistory() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-white mb-1">Historical Match Archives</h1>
        <p className="text-xs text-slate-400">Complete archive of completed match detections, tracks, and performance logs.</p>
      </div>

      <div className="bg-navy-900/60 border border-slate-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/80 text-slate-400 uppercase tracking-wider text-[11px] border-b border-slate-800">
              <tr>
                <th className="px-5 py-3 font-medium">Match Title</th>
                <th className="px-5 py-3 font-medium">Sport</th>
                <th className="px-5 py-3 font-medium">Teams</th>
                <th className="px-5 py-3 font-medium">Date Analyzed</th>
                <th className="px-5 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {matchArchive.map((m) => (
                <tr key={m.id} className="hover:bg-slate-800/30">
                  <td className="px-5 py-3 font-medium text-white">{m.name}</td>
                  <td className="px-5 py-3">
                    <span className="bg-slate-800 px-2 py-0.5 rounded text-[11px] text-cyan-300 font-mono">
                      {m.sport}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-slate-400">{m.teams}</td>
                  <td className="px-5 py-3 text-slate-400">{m.date}</td>
                  <td className="px-5 py-3 text-right">
                    <Link to="/analysis" className="text-cyan-400 hover:text-cyan-300 font-medium mr-4">
                      Inspect
                    </Link>
                    <Link to="/reports" className="text-slate-400 hover:text-slate-200">
                      Report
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
