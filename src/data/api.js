// src/data/api.js
import { revenueData, coursePerformance, recentTransactions, systemData, cohortRetention, skillAcquisitionRadar, courseDeployments } from './mockTelemetry';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const fetchDashboardData = async () => {
  await delay(600); 
  return {
    revenue: revenueData,
    courses: coursePerformance,
    transactions: recentTransactions,
    system: systemData,
    cohorts: cohortRetention,
    skills: skillAcquisitionRadar,
    deployments: courseDeployments // NEW INJECTION
  };
};