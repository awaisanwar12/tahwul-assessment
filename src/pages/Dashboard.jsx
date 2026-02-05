import React from 'react';
import StatsCards from '../components/StatsCards';
import MilestoneTimeline from '../components/MilestoneTimeline';
import PerspectivesGrid from '../components/PerspectivesGrid';
import GaugeChart from '../components/GaugeChart';
import PerformanceChart from '../components/PerformanceChart';
import { dashboardData } from '../data/mockData';

const Dashboard = () => {
    const { stats, timelineVals, perspectives, recentActivities, leaders, performanceData, complianceScore, readinessScore } = dashboardData;

  return (
    <div className="space-y-6">
      
      {/* Timeline */}
      <MilestoneTimeline milestones={timelineVals} />

      {/* Stats Cards */}
      <StatsCards data={stats} />

      {/* Perspectives Grid */}
      <PerspectivesGrid perspectives={perspectives} />

      {/* Box Row: Compliance, Leaders, Recent Activities */}
      <div className="flex flex-wrap gap-4">
          
          {/* Column 1: Compliance */}
          <div>
             <GaugeChart 
                score={complianceScore} 
                color="#DB1F26" 
                label="Overall Compliance Score" 
                subtext="Basic Standards 2025"
             />
          </div>

          {/* Column 2: Leaders */}
          <div 
            className="bg-white p-4 rounded-[10px] flex flex-col overflow-hidden relative"
            style={{ width: '368px', height: '283.45px', border: '1px solid #E0E8ED' }}
          >
            <h3 
                className="mb-4"
                style={{
                    fontFamily: 'sans-serif',
                    fontWeight: 700,
                    fontSize: '16px',
                    lineHeight: '16px',
                    color: '#1D3557',
                    textTransform: 'capitalize'
                }}
            >
                Top Performing Perspective Leaders
            </h3>
            <div className="flex flex-col gap-4">
                {leaders.map((leader, i) => (
                    <React.Fragment key={i}>
                        <div className="flex items-center gap-3">
                            <div 
                                className="rounded-full bg-slate-200 overflow-hidden flex-shrink-0"
                                style={{
                                    width: '47.11px',
                                    height: '47.11px'
                                }}
                            >
                                {/* Real images from assets */}
                            <img src={leader.img} alt={leader.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-center">
                                    <h4 className="text-sm font-bold text-slate-800 truncate">{leader.name}</h4>
                                    <span className="text-sm font-bold text-slate-800">{leader.score}</span>
                                </div>
                                <p className="text-xs text-gray-500 truncate">{leader.role}</p>
                            </div>
                        </div>
                        {i < leaders.length - 1 && (
                            <div style={{
                                width: '336px',
                                height: '0px',
                                border: '1px solid #E0E8ED',
                                opacity: 1,
                                transform: 'rotate(-180deg)' // User specified angle: -180 deg
                            }} />
                        )}
                    </React.Fragment>
                ))}
            </div>
          </div>

          {/* Column 3: Recent Activities */}
          <div 
            className="bg-white p-4 rounded-[10px] flex flex-col overflow-hidden"
            style={{ width: '368px', height: '283.45px', border: '1px solid #E0E8ED' }}
          >
             <h3 
                className="mb-4"
                style={{
                    fontFamily: 'sans-serif',
                    fontWeight: 700,
                    fontSize: '16px',
                    lineHeight: '16px',
                    color: '#1D3557',
                    textTransform: 'capitalize'
                }}
             >
                Recent Activities
             </h3>
             <div className="flex flex-col gap-4">
                 {recentActivities.map((act, i) => (
                     <React.Fragment key={act.id}>
                        <div className="flex items-start gap-3 text-sm">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 flex-shrink-0"></span>
                            <div className="flex-1">
                                <p className="text-slate-700 leading-relaxed text-xs">
                                    {act.text}
                                </p>
                            </div>
                            <span className="text-[10px] text-gray-400 whitespace-nowrap">{act.time}</span>
                        </div>
                        {i < recentActivities.length - 1 && (
                            <div style={{
                                width: '336px',
                                height: '0px',
                                border: '1px solid #E0E8ED',
                                opacity: 1,
                                transform: 'rotate(-180deg)'
                            }} />
                        )}
                     </React.Fragment>
                 ))}
             </div>
          </div>
      </div>

      <div className="flex flex-wrap gap-4">
          {/* Bottom Chart: Performance */}
          <PerformanceChart data={performanceData} />

          {/* Bottom Right: Readiness */}
          <GaugeChart 
             score={readinessScore} 
             color="#1EA54E" 
             label="Audit Readiness"
             height="322.09px"
             percentSize="44px"
             stats={[
                { value: dashboardData.overdueStds, label: 'Overdue Stds' },
                { value: dashboardData.missingEvidence, label: 'Missing Evidence' }
             ]}
          />
      </div>
    </div>
  );
};

export default Dashboard;
