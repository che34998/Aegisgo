import React, { useState, useEffect } from 'react';
import { Map as MapIcon, LayoutList, ShieldAlert, User, Bell } from 'lucide-react';
import { SafetyMap } from './components/SafetyMap';
import { CommunityFeed } from './components/CommunityFeed';
import { SafetyAssistance } from './components/SafetyAssistance';
import { ReportModal } from './components/ReportModal';
import { SafetyReport, ViewMode, TravelAlert } from './types';
import { getTravelAlert } from './services/travelService';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('map');
  const [direction, setDirection] = useState(0);

  const viewOrder: ViewMode[] = ['map', 'feed', 'assistance'];

  const handleViewChange = (newMode: ViewMode) => {
    const currentIndex = viewOrder.indexOf(viewMode);
    const newIndex = viewOrder.indexOf(newMode);
    if (currentIndex !== newIndex) {
      setDirection(newIndex > currentIndex ? 1 : -1);
      setViewMode(newMode);
    }
  };

  const pageVariants = {
    initial: (direction: number) => ({
      x: direction > 0 ? '100%' : direction < 0 ? '-100%' : 0,
      opacity: 0,
    }),
    animate: {
      x: 0,
      opacity: 1,
      transition: {
        x: { type: 'spring' as const, stiffness: 300, damping: 30 },
        opacity: { duration: 0.2 },
      },
    },
    exit: (direction: number) => ({
      x: direction > 0 ? '-100%' : direction < 0 ? '100%' : 0,
      opacity: 0,
      transition: {
        x: { type: 'spring' as const, stiffness: 300, damping: 30 },
        opacity: { duration: 0.2 },
      },
    }),
  };
  const [reports, setReports] = useState<SafetyReport[]>([]);
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [countryCode, setCountryCode] = useState<string>('DEFAULT');
  const [travelAlert, setTravelAlert] = useState<TravelAlert | null>(null);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const locations = {
    'TW': { name: '台北', coords: [25.0330, 121.5654] as [number, number] },
    'US': { name: '紐約', coords: [40.7128, -74.0060] as [number, number] },
  };

  const simulateLocation = (code: 'TW' | 'US') => {
    const loc = locations[code];
    setUserLocation(loc.coords);
    detectCountry(loc.coords[0], loc.coords[1]);
  };

  const fetchReports = async () => {
    try {
      const res = await fetch('/api/reports');
      const data = await res.json();
      setReports(data);
    } catch (err) {
      console.error('Failed to fetch reports:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const detectCountry = async (lat: number, lon: number) => {
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=3`);
      const data = await res.json();
      if (data.address && data.address.country_code) {
        const code = data.address.country_code.toUpperCase();
        setCountryCode(code);
        const countryName = data.address.country || code;
        const alert = await getTravelAlert(countryName);
        setTravelAlert(alert);
      }
    } catch (err) {
      console.error('Failed to detect country:', err);
    }
  };

  useEffect(() => {
    fetchReports();
    
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUserLocation([latitude, longitude]);
          detectCountry(latitude, longitude);
        },
        (error) => {
          console.error('Error getting location:', error);
          // Default to New York, US if location fails
          const nyc: [number, number] = [40.7128, -74.0060];
          setUserLocation(nyc);
          detectCountry(nyc[0], nyc[1]);
        }
      );
    }
  }, []);

  const handleNewReport = async (reportData: any) => {
    try {
      await fetch('/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...reportData,
          user_email: 'user@example.com' // Mock user email
        }),
      });
      setIsReportModalOpen(false);
      fetchReports();
      setViewMode('feed');
    } catch (err) {
      console.error('Failed to submit report:', err);
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-white shadow-2xl relative overflow-hidden md:border-x md:border-slate-100">
      {/* Header */}
      <header className="px-6 py-4 bg-white border-b border-slate-50 flex items-center justify-between z-20">
        <div className="flex items-center gap-2">
          <div className="bg-babyblue p-1.5 rounded-lg shadow-sm">
            <ShieldAlert className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-ink">Aegisgo</h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-slate-50 p-1 rounded-xl border border-slate-100">
            <button 
              onClick={() => simulateLocation('TW')}
              className={`px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all ${countryCode === 'TW' ? 'bg-white text-ink shadow-sm' : 'text-slate-400'}`}
            >
              台灣
            </button>
            <button 
              onClick={() => simulateLocation('US')}
              className={`px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all ${countryCode === 'US' ? 'bg-white text-ink shadow-sm' : 'text-slate-400'}`}
            >
              美國
            </button>
          </div>
          <button className="relative p-2 text-slate-300 hover:text-slate-500 transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-babyblue rounded-full border-2 border-white" />
          </button>
          <div className="w-8 h-8 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center">
            <User className="w-4 h-4 text-slate-400" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 relative overflow-hidden bg-slate-50">
        <AnimatePresence mode="popLayout" custom={direction} initial={false}>
          <motion.div
            key={viewMode}
            custom={direction}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="h-full w-full absolute inset-0"
          >
            {viewMode === 'map' && (
              <SafetyMap reports={reports} userLocation={userLocation} />
            )}
            {viewMode === 'feed' && (
              <CommunityFeed 
                reports={reports} 
                onNewReport={() => setIsReportModalOpen(true)} 
                userEmail="user@example.com"
              />
            )}
            {viewMode === 'assistance' && (
              <SafetyAssistance countryCode={countryCode} travelAlert={travelAlert} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Navigation */}
      <nav className="bg-white border-t border-slate-50 px-6 py-4 flex items-center justify-around z-20">
        <NavButton 
          active={viewMode === 'map'} 
          onClick={() => handleViewChange('map')} 
          icon={<MapIcon className="w-6 h-6" />} 
          label="探索" 
        />
        <NavButton 
          active={viewMode === 'feed'} 
          onClick={() => handleViewChange('feed')} 
          icon={<LayoutList className="w-6 h-6" />} 
          label="動態" 
        />
        <NavButton 
          active={viewMode === 'assistance'} 
          onClick={() => handleViewChange('assistance')} 
          icon={<ShieldAlert className="w-6 h-6" />} 
          label="助手" 
        />
      </nav>

      {/* Floating Action Button for Map */}
      {viewMode === 'map' && (
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          onClick={() => setIsReportModalOpen(true)}
          className="absolute bottom-24 right-6 z-30 bg-babyblue text-white p-4 rounded-2xl shadow-xl shadow-babyblue/20 hover:bg-babyblue/90 transition-all active:scale-95"
        >
          <ShieldAlert className="w-6 h-6" />
        </motion.button>
      )}

      {/* Modals */}
      {isReportModalOpen && (
        <ReportModal 
          onClose={() => setIsReportModalOpen(false)} 
          onSubmit={handleNewReport}
          userLocation={userLocation}
        />
      )}

      {/* Loading Overlay */}
      {isLoading && (
        <div className="absolute inset-0 z-[3000] bg-white flex flex-col items-center justify-center">
          <div className="w-12 h-12 border-4 border-babyblue border-t-transparent rounded-full animate-spin mb-4" />
          <p className="text-slate-400 font-medium animate-pulse">Aegisgo 正在守護您的安全...</p>
        </div>
      )}
    </div>
  );
}


function NavButton({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1 transition-all ${active ? 'text-babyblue scale-110' : 'text-slate-300 hover:text-slate-500'}`}
    >
      {icon}
      <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
      {active && <motion.div layoutId="nav-indicator" className="w-1 h-1 bg-babyblue rounded-full mt-0.5" />}
    </button>
  );
}

