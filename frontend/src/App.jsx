import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import MatchManagement from './pages/MatchManagement';
import SportsSelection from './pages/SportsSelection';
import VideoUpload from './pages/VideoUpload';
import VideoProcessing from './pages/VideoProcessing';
import MatchAnalysis from './pages/MatchAnalysis';
import PlayerAnalytics from './pages/PlayerAnalytics';
import TeamAnalytics from './pages/TeamAnalytics';
import MatchHistory from './pages/MatchHistory';
import Reports from './pages/Reports';
import LiveCamera from './pages/LiveCamera';
import Settings from './pages/Settings';
import Login from './pages/Login';
import Register from './pages/Register';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth routes without sidebar */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Main application layout */}
        <Route
          path="*"
          element={
            <div className="flex min-h-screen bg-navy-950 text-slate-100">
              <Sidebar />
              <div className="flex-1 flex flex-col min-w-0">
                <Header />
                <main className="flex-1 p-6 overflow-y-auto max-w-7xl w-full mx-auto">
                  <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/matches" element={<MatchManagement />} />
                    <Route path="/sports" element={<SportsSelection />} />
                    <Route path="/upload" element={<VideoUpload />} />
                    <Route path="/processing" element={<VideoProcessing />} />
                    <Route path="/analysis" element={<MatchAnalysis />} />
                    <Route path="/player-analytics" element={<PlayerAnalytics />} />
                    <Route path="/team-analytics" element={<TeamAnalytics />} />
                    <Route path="/history" element={<MatchHistory />} />
                    <Route path="/reports" element={<Reports />} />
                    <Route path="/live" element={<LiveCamera />} />
                    <Route path="/settings" element={<Settings />} />
                  </Routes>
                </main>
              </div>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
