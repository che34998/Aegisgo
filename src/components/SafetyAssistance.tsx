import React, { useState } from 'react';
import { Shield, Phone, Users, MapPin, Share2, AlertCircle, Heart, Bell, Info, AlertTriangle, Navigation, ExternalLink, Globe } from 'lucide-react';
import { motion } from 'motion/react';
import { EMERGENCY_DATA } from '../constants/emergency';
import { TravelAlert } from '../types';

interface SafetyAssistanceProps {
  countryCode?: string;
  travelAlert?: TravelAlert | null;
}

const IconMap: Record<string, any> = {
  Shield,
  Heart,
  Phone,
  Info,
  AlertTriangle,
  Navigation
};

export const SafetyAssistance: React.FC<SafetyAssistanceProps> = ({ countryCode = 'DEFAULT', travelAlert }) => {
  const [isSharing, setIsSharing] = useState(false);

  const config = EMERGENCY_DATA[countryCode] || EMERGENCY_DATA['DEFAULT'];
  const emergencyContacts = config.contacts;

  const handleShareLocation = () => {
    setIsSharing(!isSharing);
  };

  const getAlertColor = (level: string) => {
    switch (level) {
      case 'red': return 'bg-red-500 border-red-600 text-white';
      case 'orange': return 'bg-orange-500 border-orange-600 text-white';
      case 'yellow': return 'bg-yellow-400 border-yellow-500 text-slate-900';
      case 'gray': return 'bg-slate-300 border-slate-400 text-white';
      default: return 'bg-slate-50 border-slate-100 text-slate-400';
    }
  };

  const getAlertLabel = (level: string) => {
    switch (level) {
      case 'red': return '紅色警示 (不宜前往)';
      case 'orange': return '橙色警示 (避免非必要旅行)';
      case 'yellow': return '黃色警示 (特別注意安全)';
      case 'gray': return '灰色警示 (提醒注意)';
      default: return '無警示資訊';
    }
  };

  return (
    <div className="flex flex-col h-full bg-white overflow-y-auto">
      <div className="p-6 bg-white border-b border-slate-50">
        <div className="flex items-center justify-between mb-1">
          <h2 className="text-2xl font-bold text-ink">安全助手</h2>
          <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1 rounded-full border border-slate-100">
            <MapPin className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">{config.country === 'TW' ? '台灣' : config.country === 'US' ? '美國' : config.country}</span>
          </div>
        </div>
        <p className="text-slate-400 text-sm">Aegisgo 隨時為您提供導航安全與緊急資源協助。</p>
      </div>

      <div className="p-6 space-y-6">
        {/* Travel Advisory Section */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">旅遊警示</h3>
            <Globe className="w-3.5 h-3.5 text-slate-300" />
          </div>
          
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            {travelAlert ? (
              <div className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase border ${getAlertColor(travelAlert.level)}`}>
                    {getAlertLabel(travelAlert.level)}
                  </div>
                </div>
                <h4 className="font-bold text-ink mb-2">{travelAlert.title}</h4>
                <p className="text-sm text-slate-500 mb-4 line-clamp-3">{travelAlert.description}</p>
                
                <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                  <span className="text-[10px] text-slate-300">來源：外交部領事事務局</span>
                  <a 
                    href={travelAlert.sourceUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs font-bold text-babyblue hover:text-babyblue/80"
                  >
                    查看詳情 <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ) : (
              <div className="p-8 text-center">
                <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Globe className="w-5 h-5 text-slate-300 animate-pulse" />
                </div>
                <p className="text-xs text-slate-300 font-medium">正在獲取最新旅遊警示...</p>
              </div>
            )}
          </div>
        </section>

        {/* Real-time Location Sharing */}
        <section>
          <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">即時防護</h3>
          <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`p-3 rounded-2xl ${isSharing ? 'bg-babyblue/10 text-babyblue' : 'bg-slate-50 text-slate-300'}`}>
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-ink">分享即時位置</h4>
                  <p className="text-xs text-slate-400">讓信任的聯絡人追蹤您的路徑</p>
                </div>
              </div>
              <button 
                onClick={handleShareLocation}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${isSharing ? 'bg-babyblue' : 'bg-slate-100'}`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isSharing ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
            {isSharing && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-babyblue/5 border border-babyblue/10 p-3 rounded-xl flex items-center gap-2"
              >
                <div className="w-2 h-2 rounded-full bg-babyblue animate-pulse" />
                <span className="text-xs font-medium text-babyblue">目前正與 3 位緊急聯絡人分享</span>
              </motion.div>
            )}
          </div>
        </section>

        {/* Emergency Contacts */}
        <section>
          <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">快速撥號 ({config.country === 'TW' ? '台灣' : config.country === 'US' ? '美國' : config.country})</h3>
          <div className="grid grid-cols-1 gap-3">
            {emergencyContacts.map((contact) => {
              const IconComponent = IconMap[contact.icon] || Shield;
              const translatedName = contact.name === 'Police' ? '警察局' : contact.name === 'Ambulance' ? '救護車' : contact.name === 'Fire' ? '消防局' : contact.name;
              return (
                <button 
                  key={contact.name}
                  className="flex items-center justify-between bg-white p-4 rounded-2xl border border-slate-100 shadow-sm hover:border-slate-200 transition-all active:scale-[0.98]"
                  onClick={() => window.location.href = `tel:${contact.number}`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-xl ${contact.color} text-white`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <h4 className="font-bold text-ink">{translatedName}</h4>
                      <p className="text-xs text-slate-400">{contact.number}</p>
                    </div>
                  </div>
                  <Phone className="w-5 h-5 text-slate-200" />
                </button>
              );
            })}
          </div>
        </section>

        {/* Safety Network */}
        <section>
          <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">安全網絡</h3>
          <div className="bg-ink text-white p-6 rounded-3xl shadow-lg relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-5 h-5 text-babyblue" />
                <h4 className="font-bold">信任圈子</h4>
              </div>
              <p className="text-sm text-slate-400 mb-4">將家人和朋友加入您的安全網絡，以便即時發送警報。</p>
              <button className="bg-white text-ink px-6 py-2 rounded-full text-sm font-bold hover:bg-slate-50 transition-colors">
                管理網絡
              </button>
            </div>
            <div className="absolute -right-4 -bottom-4 opacity-10">
              <Shield className="w-32 h-32" />
            </div>
          </div>
        </section>

        {/* Report to Authorities */}
        <section className="pb-8">
          <div className="bg-slate-50 border border-slate-100 p-6 rounded-3xl flex flex-col items-center text-center">
            <AlertCircle className="w-10 h-10 text-slate-300 mb-3" />
            <h4 className="font-bold text-ink mb-1">向當局通報事故</h4>
            <p className="text-xs text-slate-400 mb-4">直接向當地政府通報您所在區域的安全疑慮。</p>
            <button className="w-full bg-ink text-white py-3 rounded-2xl font-bold hover:bg-ink/90 transition-colors shadow-lg shadow-slate-200">
              正式通報
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
