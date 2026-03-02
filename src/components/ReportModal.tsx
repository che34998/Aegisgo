import React, { useState } from 'react';
import { X, AlertTriangle, MapPin, ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';

interface ReportModalProps {
  onClose: () => void;
  onSubmit: (data: any) => void;
  userLocation: [number, number] | null;
}

export const ReportModal: React.FC<ReportModalProps> = ({ onClose, onSubmit, userLocation }) => {
  const [type, setType] = useState('安全疑慮');
  const [description, setDescription] = useState('');
  const [locationName, setLocationName] = useState('');
  const [riskLevel, setRiskLevel] = useState<'low' | 'medium' | 'high'>('medium');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userLocation) {
      alert('需要位置資訊才能回報');
      return;
    }
    onSubmit({
      type,
      description,
      location_name: locationName,
      latitude: userLocation[0],
      longitude: userLocation[1],
      risk_level: riskLevel,
    });
  };

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden"
      >
        <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-white">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-babyblue" />
            <h2 className="text-lg font-bold text-ink">回報事故</h2>
          </div>
          <button onClick={onClose} className="text-slate-300 hover:text-slate-500">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase mb-2">事故類型</label>
            <select 
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3 text-ink focus:outline-none focus:ring-2 focus:ring-babyblue/20 focus:border-babyblue"
            >
              <option>安全疑慮</option>
              <option>竊盜 / 扒手</option>
              <option>騷擾</option>
              <option>照明不良</option>
              <option>可疑活動</option>
              <option>其他</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase mb-2">風險等級</label>
            <div className="grid grid-cols-3 gap-3">
              {(['low', 'medium', 'high'] as const).map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setRiskLevel(level)}
                  className={`py-2 rounded-xl text-xs font-bold uppercase border transition-all ${
                    riskLevel === level 
                      ? level === 'high' ? 'bg-red-500 border-red-500 text-white' : level === 'medium' ? 'bg-amber-500 border-amber-500 text-white' : 'bg-babyblue border-babyblue text-white'
                      : 'bg-white border-slate-100 text-slate-300 hover:border-slate-200'
                  }`}
                >
                  {level === 'high' ? '高' : level === 'medium' ? '中' : '低'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase mb-2">事故發生地點</label>
            <input
              type="text"
              value={locationName}
              onChange={(e) => setLocationName(e.target.value)}
              placeholder="例如：台北車站、忠孝東路..."
              className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3 text-ink focus:outline-none focus:ring-2 focus:ring-babyblue/20 focus:border-babyblue"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase mb-2">詳情描述</label>
            <textarea
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="請提供關於事故的詳細資訊..."
              rows={4}
              className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3 text-ink focus:outline-none focus:ring-2 focus:ring-babyblue/20 focus:border-babyblue resize-none"
            />
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl flex items-center gap-3">
            <div className="p-2 bg-white rounded-xl shadow-sm">
              <MapPin className="w-4 h-4 text-slate-400" />
            </div>
            <div className="text-xs">
              <p className="text-slate-400 font-bold uppercase">目前位置</p>
              <p className="text-slate-600">{userLocation ? `${userLocation[0].toFixed(4)}, ${userLocation[1].toFixed(4)}` : '偵測中...'}</p>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-babyblue text-white py-4 rounded-2xl font-bold hover:bg-babyblue/90 transition-colors shadow-xl shadow-babyblue/10"
          >
            提交回報
          </button>
        </form>
      </motion.div>
    </div>
  );
};
