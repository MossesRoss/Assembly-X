// src/components/ui/MetricCard.jsx
import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

export const MetricCard = ({ title, value, trend, trendValue, icon: Icon }) => {
  const isPositive = trend === 'up';
  
  return (
    <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl flex flex-col justify-between">
      <div className="flex justify-between items-start mb-4">
        <div className="text-zinc-400 text-sm font-medium tracking-wide uppercase">{title}</div>
        <div className="p-2 bg-zinc-800/50 rounded-lg text-zinc-300">
          <Icon size={18} />
        </div>
      </div>
      <div>
        <div className="text-3xl font-semibold text-zinc-50 tracking-tight">{value}</div>
        <div className={`flex items-center mt-2 text-sm ${isPositive ? 'text-emerald-400' : 'text-red-400'}`}>
          {isPositive ? <TrendingUp size={14} className="mr-1" /> : <TrendingDown size={14} className="mr-1" />}
          <span className="font-medium">{trendValue}</span>
          <span className="text-zinc-500 ml-2">vs last 7 days</span>
        </div>
      </div>
    </div>
  );
};