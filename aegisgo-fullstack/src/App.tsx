import React, { useState, useEffect } from 'react';
import { SafetyMap } from './components/SafetyMap';
import { SafetyReport, ViewMode } from './types';
import { ShieldAlert, Map as MapIcon, MessageSquare, Info, Plus } from 'lucide-react';

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('map');
  const [reports, setReports] = useState<SafetyReport[]>([]);
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);

  const fetchReports = async () => {
    try {
      const res = await fetch('/api/reports');
      const data = await res.json();
      setReports(data);
    } catch (err) {
      console.error('Failed to fetch reports:', err);
    }
  };

  useEffect(() => {
    fetchReports();
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setUserLocation([pos.coords.latitude, pos.coords.longitude]),
        (err) => console.error('Location error:', err)
      );
    }
  }, []);

  return (
    <div className="flex flex-col h-screen bg-white">
      {/* NavBar */}
      <nav className="h-16 border-b border-slate-100 px-6 flex items-center justify-between bg-white z-[2000]">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-6 h-6 text-blue-400" />
          <span className="text-xl font-bold text-slate-900">AegisGo</span>
        </div>
        <div className="flex items-center gap-6">
          <button 
            onClick={() => setViewMode('map')}
            className={`flex items-center gap-1.5 text-sm font-semibold transition-colors ${viewMode === 'map' ? 'text-blue-500' : 'text-slate-400 hover:text-slate-600'}`}
          >
            <MapIcon className="w-4 h-4" />
            Home
          </button>
          <button 
            onClick={() => setViewMode('reports')}
            className={`flex items-center gap-1.5 text-sm font-semibold transition-colors ${viewMode === 'reports' ? 'text-blue-500' : 'text-slate-400 hover:text-slate-600'}`}
          >
            <MessageSquare className="w-4 h-4" />
            Reports
          </button>
          <button 
            onClick={() => setViewMode('contact')}
            className={`flex items-center gap-1.5 text-sm font-semibold transition-colors ${viewMode === 'contact' ? 'text-blue-500' : 'text-slate-400 hover:text-slate-600'}`}
          >
            <Info className="w-4 h-4" />
            Contact
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 relative">
        {viewMode === 'map' && (
          <SafetyMap reports={reports} userLocation={userLocation} />
        )}
        {viewMode === 'reports' && (
          <div className="p-8 max-w-2xl mx-auto space-y-4">
            <h2 className="text-2xl font-bold mb-6">安全報告動態</h2>
            {reports.map((report) => (
              <div key={report.id} className="p-4 border border-slate-100 rounded-2xl shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${report.risk_level === 'high' ? 'bg-red-50 text-red-500' : 'bg-green-50 text-green-500'}`}>
                    {report.risk_level} Risk
                  </span>
                  <span className="text-xs text-slate-400">{new Date(report.created_at).toLocaleDateString()}</span>
                </div>
                <h3 className="font-bold text-slate-900">{report.type}</h3>
                <p className="text-sm text-slate-500 mt-1">{report.description}</p>
                {report.location_name && <p className="text-xs text-slate-400 mt-2 flex items-center gap-1">📍 {report.location_name}</p>}
              </div>
            ))}
          </div>
        )}
        {viewMode === 'contact' && (
          <div className="p-8 text-center max-w-md mx-auto">
            <h2 className="text-2xl font-bold mb-4">聯絡 AegisGo</h2>
            <p className="text-slate-500">如有任何安全建議或合作洽談，請來信：contact@aegisgo.run</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
