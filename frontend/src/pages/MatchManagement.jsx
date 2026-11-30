import React, { useState, useEffect } from 'react';
import { Trophy, Plus, Search, Calendar, MapPin, Eye, Trash2, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';

const defaultMatches = [
  { id: 1, name: 'State Kho-Kho Championship Finals', sport: 'Kho-Kho', teamA: 'Pune Warriors', teamB: 'Mumbai Titans', date: '2026-11-30', location: 'Shivaji Sports Complex, Pune', status: 'analyzed' },
  { id: 2, name: 'Inter-College Football Derby', sport: 'Football', teamA: 'Strikers FC', teamB: 'Dynamo United', date: '2026-11-29', location: 'City Stadium', status: 'analyzed' },
  { id: 3, name: 'Regional Basketball Semis', sport: 'Basketball', teamA: 'Hoopers Club', teamB: 'Lakers XI', date: '2026-11-28', location: 'Indoor Arena 2', status: 'processing' },
  { id: 4, name: 'National Volleyball Invitational', sport: 'Volleyball', teamA: 'Delhi Spikers', teamB: 'Chennai Aces', date: '2026-11-26', location: 'Central Hall', status: 'scheduled' },
  { id: 5, name: 'T20 Club Cricket Trophy', sport: 'Cricket', teamA: 'Royal Stars', teamB: 'Apex Warriors', date: '2026-11-24', location: 'Green Park Oval', status: 'analyzed' }
];

export default function MatchManagement() {
  const [matches, setMatches] = useState(defaultMatches);
  const [selectedSport, setSelectedSport] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchMatches = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/matches');
      if (res.ok) {
        const data = await res.json();
        if (data && data.length > 0) {
          const formatted = data.map((m) => ({
            id: m.id,
            name: m.name,
            sport: m.sport,
            teamA: m.team_a_name || 'Team A',
            teamB: m.team_b_name || 'Team B',
            date: m.match_date ? m.match_date.split('T')[0] : '2026-11-30',
            location: m.location || 'Indoor Arena',
            status: m.status || 'analyzed'
          }));
          setMatches(formatted);
        }
      }
    } catch (err) {
      console.log('Using default seeded matches cache.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMatches();
  }, []);

  const filteredMatches = matches.filter((m) => {
    const matchSport = selectedSport === 'All' || m.sport === selectedSport;
    const matchQuery =
      (m.name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (m.teamA || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (m.teamB || '').toLowerCase().includes(searchQuery.toLowerCase());
    return matchSport && matchQuery;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-white mb-1">Match Management</h1>
          <p className="text-xs text-slate-400">Organize match sessions, schedule recordings, and review processing statuses.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={fetchMatches}
            disabled={loading}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <Link
            to="/upload"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-xs transition-colors shadow-lg shadow-cyan-500/20"
          >
            <Plus className="w-4 h-4" />
            <span>New Match Analysis</span>
          </Link>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-navy-900/60 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row gap-3 justify-between items-center">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search match or team..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          {['All', 'Kho-Kho', 'Football', 'Basketball', 'Volleyball', 'Cricket'].map((sport) => (
            <button
              key={sport}
              onClick={() => setSelectedSport(sport)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                selectedSport === sport
                  ? 'bg-cyan-500 text-slate-950 font-semibold'
                  : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
              }`}
            >
              {sport}
            </button>
          ))}
        </div>
      </div>

      {/* Matches Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredMatches.map((m) => (
          <div key={m.id} className="bg-navy-900/60 border border-slate-800 rounded-xl p-5 flex flex-col justify-between hover:border-slate-700 transition-colors">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-cyan-300">
                  {m.sport}
                </span>
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize ${
                  m.status === 'analyzed'
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                    : m.status === 'processing'
                    ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
                    : 'bg-slate-800 text-slate-400'
                }`}>
                  {m.status}
                </span>
              </div>

              <h2 className="text-sm font-bold text-white mb-1.5 line-clamp-1">{m.name}</h2>
              <p className="text-xs text-slate-300 font-medium mb-3">{m.teamA} vs {m.teamB}</p>

              <div className="space-y-1.5 text-[11px] text-slate-400 mb-4">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-slate-500" />
                  <span>{m.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-slate-500" />
                  <span className="truncate">{m.location}</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
              <Link
                to="/analysis"
                className="inline-flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 font-medium"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>View Analysis</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
