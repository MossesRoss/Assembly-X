// src/components/charts/CohortRetentionChart.jsx
import React from 'react';
import { ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { CustomTooltip } from './CustomTooltip';

export const CohortRetentionChart = ({ data }) => {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 lg:col-span-2">
      <h2 className="text-sm font-medium text-zinc-100 uppercase tracking-wide mb-6">Longitudinal Cohort Retention (%)</h2>
      <div className="w-full" style={{ height: 350 }}>
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 20, right: 0, bottom: 20, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
            <XAxis dataKey="month" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: '#27272a', opacity: 0.4 }} />
            <Legend wrapperStyle={{ fontSize: '12px', color: '#a1a1aa' }} />
            <Bar dataKey="m1" name="Month 1" barSize={20} fill="#3b82f6" radius={[4, 4, 0, 0]} />
            <Bar dataKey="m2" name="Month 2" barSize={20} fill="#6366f1" radius={[4, 4, 0, 0]} />
            <Bar dataKey="m3" name="Month 3" barSize={20} fill="#8b5cf6" radius={[4, 4, 0, 0]} />
            <Line type="monotone" dataKey="m4" name="Month 4 Trend" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#09090b' }} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};