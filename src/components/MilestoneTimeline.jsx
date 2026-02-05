import React from 'react';
import { ChevronDown } from 'lucide-react';

const MilestoneTimeline = ({ milestones }) => {
    // Calculate progress width based on completed items
    const totalItems = milestones.length;
    const completedItems = milestones.filter(m => m.status === 'completed').length;
    // Calculate percentage: (completed - 1) because we want to reach the Nth item's center
    // If 1 item completed (index 0), width should be 0? No, usually starts filled? 
    // Let's assume the line connects completed dots.
    // If 3 items completed (0, 1, 2), line goes from 0 to 2.
    // Distance = 2 segments. Total segments = totalItems - 1.
    // Added + 0.25 to make the bar extend slightly past the last completed note as requested
    const percentage = totalItems > 1 ? ((completedItems - 1 + 0.25) / (totalItems - 1)) * 100 : 0; // percentage of the track to fill
    
    // Ensure 0 <= percentage <= 100
    const safePercentage = Math.max(0, Math.min(100, percentage));

    return (
        <div 
            className="bg-white p-6 rounded-[10px] border border-[#E0E8ED] font-sans relative box-border"
            style={{ width: '1136px', height: '159px' }}
        >
            <div className="flex justify-between items-center mb-4">
                <h3 
                    style={{
                        fontFamily: 'sans-serif',
                        fontWeight: 700,
                        fontSize: '16px',
                        lineHeight: '16px',
                        color: '#1D3557',
                        textTransform: 'capitalize'
                    }}
                >
                    Project Timeline
                </h3>
                <div className="relative">
                     <button className="flex items-center gap-2 px-3 py-1 bg-white border border-gray-200 rounded text-sm text-gray-600 hover:bg-gray-50 font-medium">
                        2026 <ChevronDown size={14} />
                     </button>
                </div>
            </div>

            <div className="relative pt-2 px-4 mx-4">
                {/* Line Background - Height 14px as requested, color #F5F8FB */}
                <div className="absolute top-2 left-0 right-0 h-[14px] bg-[#F5F8FB] rounded-[10px]"></div>
                
                {/* Progress Line - Green */}
                <div 
                    className="absolute top-2 left-0 h-[14px] bg-[#1EA54E] rounded-[10px] z-10 transition-all duration-1000"
                    style={{ width: `${safePercentage}%` }}
                ></div>

                <div className="flex justify-between relative z-20 w-full">
                    {milestones.map((ms, i) => {
                        const isCompleted = ms.status === 'completed';
                        
                        return (
                            <div key={i} className="flex flex-col items-center w-24 -ml-12 first:ml-0 last:mr-0"> 
                                <div className="flex flex-col items-center w-32">
                                     {/* Dot Container - Matches line height (14px) to center marks */}
                                    <div className="h-[14px] mb-2 flex items-center justify-center z-20 relative">
                                        {isCompleted ? (
                                            /* White dot strictly inside */
                                            <div className="w-[10px] h-[10px] rounded-full bg-white"></div>
                                        ) : (
                                            /* Red dot strictly inside */
                                            <div className="w-[10px] h-[10px] rounded-full bg-[#DB1F26]"></div>
                                        )}
                                    </div>
                                    
                                    {/* Text */}
                                    <div className="text-center">
                                        <p className="text-xs text-[#8597A8] mb-1 font-medium">{ms.date}</p>
                                        <p 
                                            style={{
                                                fontFamily: 'sans-serif',
                                                fontWeight: 500,
                                                fontSize: '14px',
                                                lineHeight: '16px',
                                                color: '#1D3557',
                                                textTransform: 'capitalize'
                                            }}
                                        >
                                            {ms.label}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default MilestoneTimeline;
