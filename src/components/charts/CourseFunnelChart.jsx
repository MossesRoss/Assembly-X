// src/components/charts/CourseFunnelChart.jsx
import React, { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Filter } from 'lucide-react';
import { CustomTooltip } from './CustomTooltip';

export const CourseFunnelChart = ({ data }) => {
  const [isSorted, setIsSorted] = useState(false);

  const displayData = useMemo(() => {
    if (!isSorted) return data;
    return [...data].sort((a, b) => b.dropoff - a.dropoff);
  }, [data, isSorted]);

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-sm font-medium text-zinc-100 uppercase tracking-wide">Course Funnel Efficiency (Enrollments → Completions)</h2>
        <button 
          onClick={() => setIsSorted(!isSorted)}
          className={`text-xs flex items-center px-2 py-1 rounded transition-colors ${
            isSorted ? 'bg-blue-500/20 text-blue-400' : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800'
          }`}
        >
          <Filter size={14} className="mr-1" /> {isSorted ? 'Clear Sort' : 'Sort by Drop-off'}
        </button>
      </div>
      <div className="w-full" style={{ height: 350 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={displayData} margin={{ top: 20, right: 0, left: 0, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
            <XAxis dataKey="course" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip cursor={{ fill: '#27272a', opacity: 0.4 }} content={<CustomTooltip />} />
            <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', color: '#a1a1aa' }} />
            {/* Synced Data Keys: enrollments and completed */}
            <Bar dataKey="enrollments" name="Total Enrollments" fill="#3f3f46" radius={[4, 4, 0, 0]} />
            <Bar dataKey="completed" name="Course Completions" fill="#10b981" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};