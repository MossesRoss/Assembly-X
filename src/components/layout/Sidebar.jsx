// src/components/layout/Sidebar.jsx
import React from 'react';
import { LayoutDashboard, PlayCircle, Users, CreditCard, Activity, Settings } from 'lucide-react';

export const Sidebar = ({ activeView, setActiveView }) => {
  const navItems = [
    { id: 'command', name: 'Command Center', icon: LayoutDashboard },
    { id: 'course', name: 'Course Analytics', icon: PlayCircle },
    { id: 'users', name: 'User Telemetry', icon: Users },
    { id: 'revenue', name: 'Revenue & Credits', icon: CreditCard },
    { id: 'system', name: 'System Performance', icon: Activity },
  ];

  return (
    <aside className="w-64 border-r border-zinc-800 bg-zinc-950/50 backdrop-blur-xl flex flex-col">
      <div className="h-16 flex items-center px-6 border-b border-zinc-800">
        {/* Absolute Logo Injection */}
        <img 
          src="/srini corp logo.png" 
          alt="Srini Corp" 
          className="h-8 w-auto object-contain"
          onError={(e) => {
             // Fallback if image path is incorrect
             e.target.style.display = 'none';
             e.target.insertAdjacentHTML('afterend', '<span class="text-zinc-50 font-bold">LOGO ERROR</span>');
          }}
        />
      </div>
      <nav className="flex-1 py-6 px-3 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveView(item.id)}
            className={`w-full flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
              activeView === item.id
                ? 'bg-blue-500/10 text-blue-400'
                : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-100'
            }`}
          >
            <item.icon size={18} className="mr-3" />
            {item.name}
          </button>
        ))}
      </nav>
      <div className="p-4 border-t border-zinc-800">
        <button 
          onClick={() => setActiveView('admin')}
          className={`w-full flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
              activeView === 'admin'
                ? 'bg-blue-500/10 text-blue-400'
                : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-100'
          }`}
        >
          <Settings size={18} className="mr-3" />
          Admin Settings
        </button>
      </div>
    </aside>
  );
};