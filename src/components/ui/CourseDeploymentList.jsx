// src/components/ui/CourseDeploymentList.jsx
import React from 'react';

export const CourseDeploymentList = ({ data }) => {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 h-full flex flex-col">
      <div className="mb-6">
         <h2 className="text-sm font-medium text-zinc-100 uppercase tracking-wide">Active Deployment Pipeline</h2>
         <p className="text-xs text-zinc-500 mt-1">Real-time staging and production status of curriculum modules.</p>
      </div>
      
      <div className="flex-1 flex flex-col space-y-6">
         {data.map((course) => (
            <div key={course.id} className="group">
               <div className="flex justify-between items-end mb-2">
                  <div>
                     <h3 className="text-sm font-medium text-zinc-200 group-hover:text-blue-400 transition-colors">{course.name}</h3>
                     <div className="flex items-center text-xs text-zinc-500 mt-1">
                        <div className={`w-1.5 h-1.5 rounded-full mr-2 ${course.statusColor}`}></div>
                        {course.stage} <span className="mx-2 opacity-50">•</span> Updated {course.lastUpdate}
                     </div>
                  </div>
                  <span className="text-sm font-mono text-zinc-400">{course.progress}%</span>
               </div>
               
               {/* High-Contrast Progress Track */}
               <div className="w-full bg-zinc-950 rounded-full h-1.5 border border-zinc-800/50 overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${course.statusColor} transition-all duration-1000 ease-out`} 
                    style={{ width: `${course.progress}%` }}
                  ></div>
               </div>
            </div>
         ))}
      </div>
    </div>
  );
};