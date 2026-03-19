// src/components/ui/KnowledgeBasePanel.jsx
import React, { useState, useEffect } from 'react';
import { X, ChevronDown, ChevronRight, BookOpen } from 'lucide-react';

// Categorized Knowledge Dictionary
const kbDictionary = {
  command: {
    title: 'Command Center',
    articles: [
      { id: 'cmd-1', title: 'Understanding Financial Velocity', content: 'Financial Velocity measures the rate at which free trials convert to paid subscriptions against your total credit consumption. A higher velocity indicates efficient server-to-revenue scaling.' },
      { id: 'cmd-2', title: 'What is the Transaction Ledger?', content: 'The ledger provides a real-time, immutable record of all platform interactions involving monetary or credit exchange. Status "Cleared" means the payment gateway has settled.' }
    ]
  },
  course: {
    title: 'Course Analytics',
    articles: [
      { id: 'crs-1', title: 'How to Read the Course Funnel', content: 'The funnel tracks users from initial page view to free trial initiation, and finally to paid conversion. The "Drop-off" percentage helps you identify where friction exists in your onboarding pipeline.' },
      { id: 'crs-2', title: 'Completion Rate vs. Drop-off', content: 'Completion rate tracks users who finish a course after paying, whereas Drop-off tracks users abandoning the funnel before paying. Both require distinct intervention strategies.' }
    ]
  },
  users: {
    title: 'User Telemetry',
    articles: [
      { id: 'usr-1', title: 'Active Sessions', content: 'An active session is defined as a user maintaining an open WebSocket connection with the server for more than 30 seconds.' },
      { id: 'usr-2', title: 'Interpreting Pipeline Spikes', content: 'Sudden spikes in trial volume without corresponding revenue increases indicate a potential bot attack or a highly unqualified marketing traffic source.' }
    ]
  },
  revenue: {
    title: 'Revenue & Credits',
    articles: [
      { id: 'rev-1', title: 'Net MRR Calculation', content: 'Net Monthly Recurring Revenue (MRR) is calculated by adding new expansion revenue to baseline MRR, and subtracting churn and contraction. One-off credit purchases are excluded.' },
      { id: 'rev-2', title: 'Credit Consumption Baseline', content: 'Users consume credits based on render time and asset exports. Monitor high consumption rates to identify power users for enterprise upselling.' }
    ]
  },
  system: {
    title: 'System Performance',
    articles: [
      { id: 'sys-1', title: 'Server Telemetry Limits', content: 'CPU and Memory utilization should ideally remain below 85% during peak loads. If latency exceeds 200ms while CPU is normal, investigate database query efficiency.' },
      { id: 'sys-2', title: 'Understanding Uptime', content: 'Uptime is calculated using rolling 30-day windows. A 99.99% uptime allows for approximately 4.32 minutes of downtime per month.' }
    ]
  },
  admin: {
    title: 'Admin Settings',
    articles: [
      { id: 'adm-1', title: 'Managing Feature Flags', content: 'Toggles in this panel instantly manipulate global state across all active sessions. Exercise extreme caution when disabling legacy fallbacks.' }
    ]
  }
};

export const KnowledgeBasePanel = ({ isOpen, onClose, currentAppView }) => {
  const [activeTab, setActiveTab] = useState('command');
  const [expandedId, setExpandedId] = useState(null);

  // Sync panel tab with the application's current view when opened
  useEffect(() => {
    if (isOpen && currentAppView && kbDictionary[currentAppView]) {
      setActiveTab(currentAppView);
      setExpandedId(null); // Reset accordions on tab switch
    }
  }, [isOpen, currentAppView]);

  if (!isOpen) return null;

  const currentCategory = kbDictionary[activeTab];

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-sm transition-all">
      <div className="w-full max-w-md bg-zinc-950 border-l border-zinc-800 h-full flex flex-col shadow-2xl">
        
        {/* Panel Header */}
        <div className="flex flex-col p-6 border-b border-zinc-800 bg-zinc-950/80 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center text-zinc-100">
              <BookOpen size={20} className="mr-2 text-blue-500" />
              <h2 className="text-lg font-semibold tracking-tight">Knowledge Base</h2>
            </div>
            <button onClick={onClose} className="p-2 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 rounded-lg transition-colors">
              <X size={20} />
            </button>
          </div>

          {/* Internal Tab Navigation */}
          <div className="flex overflow-x-auto pb-2 space-x-2 scrollbar-hide">
            {Object.entries(kbDictionary).map(([key, category]) => (
              <button
                key={key}
                onClick={() => {
                  setActiveTab(key);
                  setExpandedId(null);
                }}
                className={`whitespace-nowrap px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
                  activeTab === key
                    ? 'bg-zinc-100 text-zinc-900'
                    : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200 border border-zinc-800'
                }`}
              >
                {category.title}
              </button>
            ))}
          </div>
        </div>

        {/* Panel Content (Accordions) */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <h3 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-2">
            {currentCategory.title} Documentation
          </h3>
          {currentCategory.articles.map(doc => (
            <div key={doc.id} className="border border-zinc-800 rounded-lg overflow-hidden bg-zinc-900/30">
              <button 
                onClick={() => setExpandedId(expandedId === doc.id ? null : doc.id)}
                className="w-full flex items-center justify-between p-4 text-left hover:bg-zinc-800/50 transition-colors focus:outline-none"
              >
                <span className="font-medium text-sm text-zinc-200 pr-4">{doc.title}</span>
                {expandedId === doc.id ? <ChevronDown size={16} className="text-zinc-500 flex-shrink-0" /> : <ChevronRight size={16} className="text-zinc-500 flex-shrink-0" />}
              </button>
              {expandedId === doc.id && (
                <div className="p-4 border-t border-zinc-800 text-sm text-zinc-400 leading-relaxed bg-zinc-900/80">
                  {doc.content}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};