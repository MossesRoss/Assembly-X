// src/components/ui/RecentTransactionsTable.jsx
import React from 'react';
import { recentTransactions } from '../../data/mockTelemetry';

export const RecentTransactionsTable = () => {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-0 overflow-hidden">
      <div className="p-6 border-b border-zinc-800">
        <h2 className="text-sm font-medium text-zinc-100 uppercase tracking-wide">Real-time Transaction Ledger</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-zinc-500 uppercase bg-zinc-950/50">
            <tr>
              <th className="px-6 py-4 font-medium">Txn ID</th>
              <th className="px-6 py-4 font-medium">User Entity</th>
              <th className="px-6 py-4 font-medium">Event Type</th>
              <th className="px-6 py-4 font-medium">Capital</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium text-right">Timestamp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/50">
            {recentTransactions.map((txn, idx) => (
              <tr key={idx} className="hover:bg-zinc-800/20 transition-colors">
                <td className="px-6 py-4 font-mono text-zinc-400">{txn.id}</td>
                <td className="px-6 py-4 text-zinc-200">{txn.user}</td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium border
                    ${txn.type.includes('Reload') ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' : ''}
                    ${txn.type.includes('Upgrade') ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : ''}
                    ${txn.type.includes('Unlock') ? 'bg-purple-500/10 text-purple-400 border-purple-500/20' : ''}
                    ${txn.type.includes('Trial') ? 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20' : ''}
                  `}>
                    {txn.type}
                  </span>
                </td>
                <td className="px-6 py-4 font-mono text-zinc-100">{txn.amount}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <div className={`w-1.5 h-1.5 rounded-full mr-2 ${txn.status === 'Cleared' ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>
                    <span className="text-zinc-400">{txn.status}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-right text-zinc-500">{txn.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};