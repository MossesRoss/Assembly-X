// src/data/mockTelemetry.js

export const revenueData = [
  { date: '03/01', revenue: 12400, newSubscriptions: 450, activeStudents: 12200 },
  { date: '03/02', revenue: 14200, newSubscriptions: 510, activeStudents: 12450 },
  { date: '03/03', revenue: 13800, newSubscriptions: 495, activeStudents: 12420 },
  { date: '03/04', revenue: 16500, newSubscriptions: 620, activeStudents: 12680 },
  { date: '03/05', revenue: 18900, newSubscriptions: 710, activeStudents: 12900 },
  { date: '03/06', revenue: 21000, newSubscriptions: 850, activeStudents: 13150 },
  { date: '03/07', revenue: 24500, newSubscriptions: 980, activeStudents: 13400 },
];

export const coursePerformance = [
  { course: 'Advanced React Patterns', enrollments: 4500, completed: 3100, avgScore: 92, dropoff: 12.5 },
  { course: 'WebGL & Three.js', enrollments: 3200, completed: 1800, avgScore: 88, dropoff: 35.0 },
  { course: 'UI/UX Cognitive Laws', enrollments: 8800, completed: 7200, avgScore: 96, dropoff: 8.6 },
  { course: 'Backend Node Architecture', enrollments: 5100, completed: 2100, avgScore: 76, dropoff: 46.4 },
  { course: 'Python Microservices', enrollments: 4800, completed: 3600, avgScore: 89, dropoff: 16.2 },
];

export const cohortRetention = [
  { month: 'Oct Cohort', m1: 100, m2: 85, m3: 72, m4: 65, m5: 60 },
  { month: 'Nov Cohort', m1: 100, m2: 88, m3: 76, m4: 70, m5: 68 },
  { month: 'Dec Cohort', m1: 100, m2: 90, m3: 82, m4: 78, m5: 0 },
  { month: 'Jan Cohort', m1: 100, m2: 92, m3: 85, m4: 0, m5: 0 },
  { month: 'Feb Cohort', m1: 100, m2: 94, m3: 0, m4: 0, m5: 0 },
];

export const skillAcquisitionRadar = [
  { subject: 'Frontend Dev', cohortA: 120, cohortB: 110, fullMark: 150 },
  { subject: 'Backend Systems', cohortA: 98, cohortB: 130, fullMark: 150 },
  { subject: 'Database Design', cohortA: 86, cohortB: 130, fullMark: 150 },
  { subject: 'UI/UX Design', cohortA: 140, cohortB: 90, fullMark: 150 },
  { subject: 'DevOps', cohortA: 85, cohortB: 85, fullMark: 150 },
  { subject: 'Algorithms', cohortA: 110, cohortB: 120, fullMark: 150 },
];

export const systemData = [
  { time: '00:00', cpu: 45, memory: 60, latency: 120, activeConnections: 1200 },
  { time: '04:00', cpu: 30, memory: 55, latency: 90, activeConnections: 800 },
  { time: '08:00', cpu: 75, memory: 82, latency: 210, activeConnections: 4500 },
  { time: '12:00', cpu: 88, memory: 86, latency: 250, activeConnections: 8900 },
  { time: '16:00', cpu: 65, memory: 70, latency: 150, activeConnections: 6200 },
  { time: '20:00', cpu: 50, memory: 65, latency: 130, activeConnections: 3100 },
  { time: '24:00', cpu: 42, memory: 62, latency: 115, activeConnections: 1500 },
];

export const recentTransactions = [
  { id: 'SUB-9021', user: 'enterprise_org@apex.edu', type: 'B2B License', amount: '$15,000.00', status: 'Cleared', time: '2m ago' },
  { id: 'SUB-9020', user: 'j.smith@student.net', type: 'Pro Annual', amount: '$299.00', status: 'Cleared', time: '14m ago' },
  { id: 'SUB-9019', user: 'a.wu@freelance.io', type: 'Single Course', amount: '$89.00', status: 'Cleared', time: '31m ago' },
  { id: 'SUB-9018', user: 'vfx_team@horizon.co', type: 'Team Seats (10)', amount: '$2,500.00', status: 'Cleared', time: '1h ago' },
  { id: 'SUB-9017', user: 'm.doe@student.edu', type: 'Free Trial', amount: '$0.00', status: 'Active', time: '1h 12m ago' },
];

// Add to the bottom of src/data/mockTelemetry.js

export const courseDeployments = [
  { id: 'cd-1', name: 'React Native Micro-Frontends', stage: 'Production Live', progress: 100, lastUpdate: '2h ago', statusColor: 'bg-emerald-500' },
  { id: 'cd-2', name: 'Advanced GraphQL Caching', stage: 'Beta QA', progress: 85, lastUpdate: '5h ago', statusColor: 'bg-blue-500' },
  { id: 'cd-3', name: 'Rust for Data Science', stage: 'Content Drafting', progress: 40, lastUpdate: '1d ago', statusColor: 'bg-amber-500' },
  { id: 'cd-4', name: 'Kubernetes Orchestration', stage: 'Syllabus Review', progress: 15, lastUpdate: '3d ago', statusColor: 'bg-zinc-500' },
  { id: 'cd-5', name: 'AI Prompt Engineering', stage: 'A/B Testing', progress: 92, lastUpdate: '10m ago', statusColor: 'bg-purple-500' }
];