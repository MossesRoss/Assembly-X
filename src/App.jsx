// src/App.jsx
import React, { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Sidebar } from './components/layout/Sidebar';
import { Topbar } from './components/layout/Topbar';
import { MetricCard } from './components/ui/MetricCard';
import { RecentTransactionsTable } from './components/ui/RecentTransactionsTable';
import { KnowledgeBasePanel } from './components/ui/KnowledgeBasePanel';
import { FinancialVelocityChart } from './components/charts/FinancialVelocityChart';
import { TrialPipelineChart } from './components/charts/TrialPipelineChart';
import { CourseFunnelChart } from './components/charts/CourseFunnelChart';
import { SystemMetricsChart } from './components/charts/SystemMetricsChart';
import { SkillRadarChart } from './components/charts/SkillRadarChart';
import { CohortRetentionChart } from './components/charts/CohortRetentionChart';
import { 
  DollarSign, Activity, Users, ArrowUpRight, 
  AlertCircle, Loader2, PlayCircle, CreditCard, 
  Server, Book, GraduationCap, Award 
} from 'lucide-react';

import { fetchDashboardData } from './data/api';
import { CourseDeploymentList } from './components/ui/CourseDeploymentList';

// --- ENCAPSULATED VIEWS ---


const CommandCenter = ({ data, timeRange }) => {
  const filteredRevenue = useMemo(() => {
    if (timeRange === '24H') return data.revenue.slice(-2);
    if (timeRange === '30D' || timeRange === 'YTD') return data.revenue;
    return data.revenue; 
  }, [timeRange, data.revenue]);

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard title="Gross Revenue" value="$121,400" trend="up" trendValue="+18.4%" icon={DollarSign} />
        <MetricCard title="Credit Consumption" value="415,500" trend="up" trendValue="+22.1%" icon={Activity} />
        <MetricCard title="Active Trials" value="12,450" trend="up" trendValue="+8.2%" icon={Users} />
        <MetricCard title="Trial to Paid Conv." value="28.4%" trend="down" trendValue="-1.2%" icon={ArrowUpRight} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <FinancialVelocityChart data={filteredRevenue} />
        <TrialPipelineChart data={filteredRevenue} />
      </div>
      <CourseFunnelChart data={data.courses} />
      <RecentTransactionsTable />
    </div>
  );
};

const CourseAnalyticsView = ({ data }) => (
  <div className="max-w-7xl mx-auto space-y-8">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <MetricCard title="Total Enrollments" value="26,400" trend="up" trendValue="+14.2%" icon={Book} />
      <MetricCard title="Avg Course Completion" value="74.4%" trend="up" trendValue="+4.1%" icon={GraduationCap} />
      <MetricCard title="Avg Assessment Score" value="88.2" trend="up" trendValue="+1.5" icon={Award} />
    </div>
    
    {/* Primary Data Row: Chart + List Integration */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
         <CourseFunnelChart data={data.courses} />
      </div>
      <div className="lg:col-span-1">
         <CourseDeploymentList data={data.deployments} />
      </div>
    </div>

    {/* Secondary Data Row */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1">
        <SkillRadarChart data={data.skills} />
      </div>
      {/* Reserved column space for future non-chart modules */}
      <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-xl p-6 flex items-center justify-center text-zinc-500 border-dashed">
         <p className="text-sm">Module Expansion Zone</p>
      </div>
    </div>
  </div>
);
const UserTelemetryView = ({ data }) => (
  <div className="max-w-7xl mx-auto space-y-8">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
       <MetricCard title="Active Daily Students" value="13,400" trend="up" trendValue="+12%" icon={Users} />
       <MetricCard title="Avg Session Duration" value="42m" trend="up" trendValue="+5m" icon={Activity} />
       <MetricCard title="System Churn Rate" value="4.2%" trend="down" trendValue="-0.8%" icon={ArrowUpRight} />
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <CohortRetentionChart data={data.cohorts} />
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
        <h2 className="text-sm font-medium text-zinc-100 uppercase tracking-wide mb-6">Student Activity Pulse</h2>
        <div className="flex flex-col space-y-4">
           {[
             { label: 'Video Playbacks', val: '1.2M', pct: 85 },
             { label: 'Code Executions', val: '450K', pct: 60 },
             { label: 'Forum Posts', val: '24K', pct: 30 }
           ].map((stat, i) => (
             <div key={i}>
               <div className="flex justify-between text-sm mb-1">
                 <span className="text-zinc-400">{stat.label}</span>
                 <span className="text-zinc-100 font-medium">{stat.val}</span>
               </div>
               <div className="w-full bg-zinc-950 rounded-full h-2">
                 <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${stat.pct}%` }}></div>
               </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  </div>
);

const RevenueView = ({ data }) => (
  <div className="max-w-7xl mx-auto space-y-8">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
       <MetricCard title="Net MRR" value="$342,000" trend="up" trendValue="+8.4%" icon={DollarSign} />
       <MetricCard title="Credit Purchase Vol" value="$84,500" trend="up" trendValue="+12%" icon={CreditCard} />
    </div>
    <div className="max-w-4xl">
      <FinancialVelocityChart data={data.revenue} />
    </div>
    <RecentTransactionsTable />
  </div>
);

const SystemPerformanceView = ({ data }) => (
  <div className="max-w-7xl mx-auto space-y-8">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
       <MetricCard title="Avg API Latency" value="145ms" trend="down" trendValue="-12ms" icon={Server} />
       <MetricCard title="Peak CPU Load" value="88%" trend="up" trendValue="+5%" icon={Activity} />
       <MetricCard title="Uptime" value="99.99%" trend="up" trendValue="+0.01%" icon={ArrowUpRight} />
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
       <SystemMetricsChart data={data.system} />
    </div>
  </div>
);

const AdminSettingsView = ({ betaEnabled, setBetaEnabled }) => (
  <div className="max-w-4xl mx-auto space-y-8">
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
       <div className="mb-6">
         <h2 className="text-sm font-medium text-zinc-100 uppercase tracking-wide">System Configuration</h2>
         <p className="text-xs text-zinc-500 mt-1">Manage global environment variables and feature flags.</p>
       </div>
       
       <div className="space-y-4">
          <div className="flex justify-between items-center p-4 bg-zinc-950 rounded-lg border border-zinc-800 transition-colors hover:border-zinc-700">
             <div>
                <span className="block text-zinc-200 font-medium text-sm">Enable Beta Features</span>
                <span className="block text-xs text-zinc-500 mt-1">Activates experimental visualization modules (Internal Use Only).</span>
             </div>
             <div 
                onClick={() => setBetaEnabled(!betaEnabled)}
                className={`w-11 h-6 rounded-full relative cursor-pointer transition-colors duration-300 ${betaEnabled ? 'bg-blue-500' : 'bg-zinc-700'}`}
             >
                <div className={`absolute top-1 w-4 h-4 bg-zinc-50 rounded-full transition-transform duration-300 ${betaEnabled ? 'translate-x-6' : 'translate-x-1'}`}></div>
             </div>
          </div>

          <div className="flex justify-between items-center p-4 bg-zinc-950 rounded-lg border border-zinc-800 opacity-50">
             <div>
                <span className="block text-zinc-200 font-medium text-sm">Strict Data Anonymization</span>
                <span className="block text-xs text-zinc-500 mt-1">Masks PII in the transaction ledger. (Coming Soon)</span>
             </div>
             <div className="w-11 h-6 bg-zinc-800 rounded-full relative cursor-not-allowed border border-zinc-700">
                <div className="absolute top-1 left-1 w-4 h-4 bg-zinc-600 rounded-full"></div>
             </div>
          </div>
       </div>
    </div>
  </div>
);

// --- MAIN APPLICATION ---

export default function App() {
  const [timeRange, setTimeRange] = useState('7D');
  const [activeView, setActiveView] = useState('command');
  
  // States
  const [betaEnabled, setBetaEnabled] = useState(false);
  const [isKbOpen, setIsKbOpen] = useState(false);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['dashboardTelemetry'],
    queryFn: fetchDashboardData,
  });

  const handleDownload = () => {
    if (!data) return;
    const reportPayload = {
      generatedAt: new Date().toISOString(),
      reportParameters: { timeRange, view: activeView, betaFeaturesActive: betaEnabled },
      telemetry: data.revenue,
      funnelData: data.courses,
      systemData: data.system
    };
    
    const blob = new Blob([JSON.stringify(reportPayload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `assembly-x-report-${timeRange.toLowerCase()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const renderView = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-zinc-400 space-y-4">
          <Loader2 size={32} className="animate-spin text-blue-500" />
          <p className="text-sm tracking-wide uppercase">Establishing Secure Uplink...</p>
        </div>
      );
    }
    if (isError) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-red-400 space-y-4">
          <AlertCircle size={48} className="text-red-500" />
          <h2 className="text-xl font-medium text-zinc-100">Telemetry Uplink Failed</h2>
          <p className="text-sm">{error.message}</p>
        </div>
      );
    }

    switch (activeView) {
      case 'command': return <CommandCenter data={data} timeRange={timeRange} />;
      case 'course': return <CourseAnalyticsView data={data} />;
      case 'users': return <UserTelemetryView data={data} />;
      case 'revenue': return <RevenueView data={data} />;
      case 'system': return <SystemPerformanceView data={data} />;
      case 'admin': return <AdminSettingsView betaEnabled={betaEnabled} setBetaEnabled={setBetaEnabled} />;
      default: return <CommandCenter data={data} timeRange={timeRange} />;
    }
  };

  return (
    <div className="flex h-screen bg-zinc-950 text-zinc-100 font-sans overflow-hidden">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <main className="flex-1 flex flex-col overflow-hidden relative">
        <Topbar 
          timeRange={timeRange} 
          setTimeRange={setTimeRange} 
          onDownload={handleDownload} 
          onOpenKb={() => setIsKbOpen(true)}
        />
        <div className="flex-1 overflow-auto p-8 bg-[#09090b]">
          {renderView()}
        </div>
        
        {/* Context-Aware Knowledge Base */}
        <KnowledgeBasePanel 
          isOpen={isKbOpen} 
          onClose={() => setIsKbOpen(false)} 
          currentAppView={activeView}
        />
      </main>
    </div>
  );
}