// src/components/layout/Topbar.jsx
import React from 'react';
import { Download, BookOpen } from 'lucide-react';

export const Topbar = ({ timeRange, setTimeRange, onDownload, onOpenKb }) => {
  const ranges = ['24H', '7D', '30D', 'YTD'];

  return (
    <header className="h-16 flex items-center justify-between px-8 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md z-10">
      <h1 className="text-lg font-semibold tracking-tight text-zinc-100">Executive Overview</h1>
      <div className="flex items-center space-x-4">
        
        {/* Unlocked, Persistent Help Trigger */}
        <button 
          onClick={onOpenKb}
          className="flex items-center px-3 py-1.5 text-xs font-medium text-zinc-300 bg-zinc-800 border border-zinc-700 hover:bg-zinc-700 hover:text-zinc-50 rounded-lg transition-all"
        >
          <BookOpen size={14} className="mr-2" />
          Help
        </button>

        <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-1">
          {ranges.map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                timeRange === range
                  ? 'bg-zinc-700 text-zinc-50'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
        <button 
          onClick={onDownload}
          className="p-2 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 rounded-lg border border-zinc-800 transition-all"
        >
          <Download size={16} />
        </button>
      </div>
    </header>
  );
};