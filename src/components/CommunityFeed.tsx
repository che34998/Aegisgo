import React, { useState, useEffect } from 'react';
import { SafetyReport, Comment } from '../types';
import { MessageSquare, Share2, Clock, MapPin, Plus, Send, ChevronDown, ChevronUp, ShieldCheck, Heart } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { motion, AnimatePresence } from 'motion/react';

interface CommunityFeedProps {
  reports: SafetyReport[];
  onNewReport: () => void;
  userEmail?: string;
}

export const CommunityFeed: React.FC<CommunityFeedProps> = ({ reports, onNewReport, userEmail }) => {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [comments, setComments] = useState<Record<number, Comment[]>>({});
  const [newComment, setNewComment] = useState('');

  const fetchComments = async (reportId: number) => {
    try {
      const res = await fetch(`/api/reports/${reportId}/comments`);
      const data = await res.json();
      setComments(prev => ({ ...prev, [reportId]: data }));
    } catch (err) {
      console.error(err);
    }
  };

  const handleExpand = (id: number) => {
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      setExpandedId(id);
      fetchComments(id);
    }
  };

  const handleSubmitComment = async (reportId: number) => {
    if (!newComment.trim()) return;
    try {
      await fetch(`/api/reports/${reportId}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: newComment, user_email: userEmail }),
      });
      setNewComment('');
      fetchComments(reportId);
    } catch (err) {
      console.error(err);
    }
  };

  const handleLikeComment = async (reportId: number, commentId: number) => {
    try {
      await fetch(`/api/comments/${commentId}/like`, { method: 'POST' });
      fetchComments(reportId);
    } catch (err) {
      console.error(err);
    }
  };

  const getRiskBadge = (level: string) => {
    const styles = {
      high: 'bg-red-50 text-red-600 border-red-100',
      medium: 'bg-amber-50 text-amber-600 border-amber-100',
      low: 'bg-green-50 text-green-600 border-green-100',
    };
    return styles[level as keyof typeof styles] || 'bg-slate-50 text-slate-400';
  };

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="p-4 bg-white border-b border-slate-50 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-ink">社群動態</h2>
          <button 
            onClick={onNewReport}
            className="flex items-center gap-2 bg-babyblue text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-babyblue/90 transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4" />
            回報事故
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {reports.length === 0 ? (
          <div className="text-center py-12">
            <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShieldCheck className="w-8 h-8 text-slate-400" />
            </div>
            <p className="text-slate-500 font-medium">目前尚無安全事故回報。</p>
            <p className="text-slate-400 text-sm">成為第一個幫助社群的人吧！</p>
          </div>
        ) : (
          reports.map((report) => (
            <motion.div 
              layout
              key={report.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
            >
              <div className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase border ${getRiskBadge(report.risk_level)}`}>
                      {report.risk_level === 'high' ? '高' : report.risk_level === 'medium' ? '中' : '低'}風險
                    </span>
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {formatDistanceToNow(new Date(report.timestamp))} 前
                    </span>
                  </div>
                  <button className="text-slate-400 hover:text-slate-600">
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>

                <h3 className="font-bold text-slate-900 text-lg mb-1">{report.type}</h3>
                {report.location_name && (
                  <div className="flex items-center gap-1.5 text-slate-500 text-xs mb-2">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{report.location_name}</span>
                  </div>
                )}
                <p className="text-slate-600 text-sm mb-4 leading-relaxed">{report.description}</p>

                <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => handleExpand(report.id)}
                      className="flex items-center gap-1.5 text-slate-400 hover:text-babyblue transition-colors text-sm font-medium"
                    >
                      <MessageSquare className="w-4 h-4" />
                      {comments[report.id]?.length || 0} 則評論
                    </button>
                  </div>
                  <button 
                    onClick={() => handleExpand(report.id)}
                    className="text-slate-400"
                  >
                    {expandedId === report.id ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <AnimatePresence>
                {expandedId === report.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="bg-slate-50 border-t border-slate-100"
                  >
                    <div className="p-4 space-y-4">
                      {comments[report.id]?.map((comment) => (
                        <div key={comment.id} className="flex gap-3">
                          <div className="w-8 h-8 rounded-full bg-slate-200 flex-shrink-0 flex items-center justify-center text-xs font-bold text-slate-500">
                            {comment.user_email?.[0].toUpperCase() || 'U'}
                          </div>
                          <div className="flex-1">
                            <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-slate-200 shadow-sm">
                              <p className="text-sm text-slate-700">{comment.content}</p>
                            </div>
                            <div className="flex items-center gap-3 mt-1 px-1">
                              <span className="text-[10px] text-slate-400">
                                {formatDistanceToNow(new Date(comment.timestamp))} 前
                              </span>
                              <button 
                                onClick={() => handleLikeComment(report.id, comment.id)}
                                className="flex items-center gap-1 text-[10px] font-bold text-slate-400 hover:text-red-500 transition-colors"
                              >
                                <Heart className={`w-3 h-3 ${comment.likes > 0 ? 'fill-red-500 text-red-500' : ''}`} />
                                {comment.likes || 0}
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}

                      <div className="flex gap-2 pt-2">
                        <input
                          type="text"
                          value={newComment}
                          onChange={(e) => setNewComment(e.target.value)}
                          placeholder="新增評論..."
                          className="flex-1 bg-white border border-slate-100 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-babyblue/20 focus:border-babyblue"
                          onKeyDown={(e) => e.key === 'Enter' && handleSubmitComment(report.id)}
                        />
                        <button 
                          onClick={() => handleSubmitComment(report.id)}
                          className="bg-babyblue text-white p-2 rounded-full hover:bg-babyblue/90 transition-colors shadow-sm"
                        >
                          <Send className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};
