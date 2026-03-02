import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import L from 'leaflet';
import { SafetyReport } from '../types';
import { AlertTriangle, ShieldCheck, Info, Navigation, MapPin, Search, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Use CDN URLs for Leaflet icons to avoid TypeScript import errors
const markerIcon = 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png';
const markerShadow = 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

interface SafetyMapProps {
  reports: SafetyReport[];
  userLocation: [number, number] | null;
}

function LocationMarker({ userLocation }: { userLocation: [number, number] | null }) {
  const map = useMap();
  
  useEffect(() => {
    if (userLocation) {
      map.flyTo(userLocation, 15);
    }
  }, [userLocation, map]);

  if (!userLocation) return null;

  return (
    <Marker position={userLocation}>
      <Popup>您目前的位置</Popup>
    </Marker>
  );
}

function SearchHandler({ searchLocation }: { searchLocation: [number, number] | null }) {
  const map = useMap();
  
  useEffect(() => {
    if (searchLocation) {
      map.flyTo(searchLocation, 16);
    }
  }, [searchLocation, map]);

  return null;
}

export const SafetyMap: React.FC<SafetyMapProps> = ({ reports, userLocation }) => {
  const [activeAlert, setActiveAlert] = useState<SafetyReport | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<[number, number] | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    try {
      const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}&limit=5`);
      const data = await response.json();
      setSearchResults(data);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setIsSearching(false);
    }
  };

  const selectResult = (result: any) => {
    const lat = parseFloat(result.lat);
    const lon = parseFloat(result.lon);
    setSelectedLocation([lat, lon]);
    setSearchResults([]);
    setSearchQuery(result.display_name);
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSearchResults([]);
    setSelectedLocation(null);
  };

  // Check if user is in a high-risk zone
  useEffect(() => {
    if (userLocation) {
      const highRiskReports = reports.filter(r => r.risk_level === 'high');
      for (const report of highRiskReports) {
        const distance = L.latLng(userLocation).distanceTo(L.latLng(report.latitude, report.longitude));
        if (distance < 500) { // 500 meters
          setActiveAlert(report);
          break;
        }
      }
    }
  }, [userLocation, reports]);

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'high': return '#ef4444'; // red-500
      case 'medium': return '#f59e0b'; // amber-500
      case 'low': return '#22c55e'; // green-500
      default: return '#22c55e';
    }
  };

  return (
    <div className="relative w-full h-full">
      {/* Search Bar */}
      <div className="absolute top-4 left-4 right-4 z-[1001] max-w-md mx-auto">
        <form 
          onSubmit={handleSearch}
          className="relative bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-white/20 overflow-hidden"
        >
          <div className="flex items-center px-4 py-3">
            <Search className={`w-5 h-5 ${isSearching ? 'text-babyblue animate-pulse' : 'text-slate-400'}`} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜尋地點..."
              className="flex-1 bg-transparent border-none focus:ring-0 text-ink text-sm px-3 placeholder:text-slate-400"
            />
            {searchQuery && (
              <button 
                type="button"
                onClick={clearSearch}
                className="p-1 hover:bg-slate-100 rounded-full transition-colors"
              >
                <X className="w-4 h-4 text-slate-400" />
              </button>
            )}
          </div>
        </form>

        {/* Search Results */}
        <AnimatePresence>
          {searchResults.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-2 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20 overflow-hidden"
            >
              {searchResults.map((result, idx) => (
                <button
                  key={idx}
                  onClick={() => selectResult(result)}
                  className="w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors flex items-start gap-3 border-b border-slate-50 last:border-none"
                >
                  <MapPin className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-ink line-clamp-2">{result.display_name}</span>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <MapContainer
        center={userLocation || [25.0330, 121.5654]} // Default to Taipei
        zoom={13}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <LocationMarker userLocation={userLocation} />
        <SearchHandler searchLocation={selectedLocation} />

        {selectedLocation && (
          <Marker position={selectedLocation}>
            <Popup>搜尋結果</Popup>
          </Marker>
        )}

        {reports.map((report) => (
          <React.Fragment key={report.id}>
            <Circle
              center={[report.latitude, report.longitude]}
              radius={300}
              pathOptions={{
                fillColor: getRiskColor(report.risk_level),
                color: getRiskColor(report.risk_level),
                fillOpacity: 0.2,
                weight: 1
              }}
            />
            <Marker position={[report.latitude, report.longitude]}>
              <Popup>
                <div className="p-1">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: getRiskColor(report.risk_level) }} />
                    <span className="font-bold text-sm uppercase">{report.risk_level === 'high' ? '高' : report.risk_level === 'medium' ? '中' : '低'}風險</span>
                  </div>
                  <h3 className="font-semibold text-gray-900">{report.type}</h3>
                  {report.location_name && (
                    <p className="text-[10px] text-gray-400 font-medium flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {report.location_name}
                    </p>
                  )}
                  <p className="text-xs text-gray-600 mt-1">{report.description}</p>
                </div>
              </Popup>
            </Marker>
          </React.Fragment>
        ))}
      </MapContainer>

      {/* High Risk Alert Overlay */}
      <AnimatePresence>
        {activeAlert && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="absolute bottom-24 left-4 right-4 z-[1000] bg-red-600 text-white p-4 rounded-2xl shadow-2xl flex items-start gap-4"
          >
            <div className="bg-white/20 p-2 rounded-full">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-lg">偵測到高風險區域</h4>
              <p className="text-sm opacity-90">
                此區域有安全疑慮（{activeAlert.type}），請保持警覺並考慮替代路線。
              </p>
            </div>
            <button 
              onClick={() => setActiveAlert(null)}
              className="text-white/80 hover:text-white"
            >
              <Info className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Legend */}
      <div className="absolute top-4 right-4 z-[1000] bg-white/90 backdrop-blur p-3 rounded-xl shadow-lg border border-slate-50">
        <h5 className="text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-2">安全等級</h5>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-xs font-medium text-slate-400">低風險</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-amber-500" />
            <span className="text-xs font-medium text-slate-400">中風險</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <span className="text-xs font-medium text-slate-400">高風險</span>
          </div>
        </div>
      </div>
    </div>
  );
};
