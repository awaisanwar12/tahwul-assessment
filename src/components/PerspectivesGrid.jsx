import React from 'react';
import clsx from 'clsx';

// Status color mapping based on the legend
const statusColors = {
    'not-started': 'bg-[#8597A8] text-white',
    'in-progress': 'bg-[#F59F0A] text-white',
    'completed': 'bg-[#1EA54E] text-white',
    'partially-uploaded': 'bg-[#0078D7] text-white',
    'fully-uploaded': 'bg-[#0078D7] text-white',
    'delayed': 'bg-[#F59F0A] text-white'
};

const legendItems = [
    { label: 'Not Started', color: 'bg-[#8597A8]' },
    { label: 'In Progress', color: 'bg-[#F59F0A]' },
    { label: 'Completed', color: 'bg-[#1EA54E]' },
    { label: 'Partially Uploaded', color: 'bg-[#0078D7]' },
    { label: 'Fully Uploaded', color: 'bg-[#0078D7]' },
    { label: 'Delayed', color: 'bg-[#F59F0A]' },
];

const PerspectiveCard = ({ name, score, modules, isWide }) => {
    return (
        <div className={`flex flex-col min-w-[96px] w-[96px] flex-shrink-0 gap-2`}>
            {/* Header Card */}
            <div className="bg-[#1D3557] rounded-[10px] p-2 text-center flex flex-col items-center justify-between h-[90px] shadow-sm relative">
                <h4 className="text-white text-[10px] font-bold leading-tight line-clamp-3 flex items-center justify-center flex-1 w-full">
                    {name}
                </h4>
                <div className="w-[63px] h-[22px] rounded-[10px] flex items-center justify-center bg-[#ffffff1a] text-white text-[10px] font-bold">
                    {Number.isInteger(score) ? `${score}%` : `${score.toFixed(2)}%`}
                </div>
            </div>
            
            {/* Body - Column of modules */}
            <div className="space-y-2 flex-1">
                 {modules.map((module, idx) => {
                     // Determine grid layout based on item count
                     // 3 cols for: 3 items (usually 1 row), or >= 5 items (dense).
                     // 2 cols for: 2 or 4 items.
                     // Exception handling can be added if needed, but this heuristic matches the visual evidence.
                     const useThreeCols = module.items.length === 3 || module.items.length >= 5;

                     return (
                     <div 
                        key={idx} 
                        className={clsx(
                            "rounded-[10px] flex flex-col items-center shadow-sm relative box-border",
                            // Use stricter padding/gap for wide cards (3 cols) to fit in 96px
                            useThreeCols ? "p-[4px]" : "p-[10px]"
                        )}
                        style={{ 
                            height: module.height ? `${module.height}px` : 'auto',
                            backgroundColor: '#F5F8FB', // User requested #F5F8FB
                            border: '1px solid #E0E8ED' // User requested #E0E8ED
                        }}
                    >
                        <p 
                            className="text-center text-[#1D3557] font-medium mb-1 leading-[16px] w-full"
                            style={{
                                fontSize: '10px', // User requested 10px
                                fontFamily: 'sans-serif'
                            }}
                        >
                            {module.title}
                        </p>
                        {/* Grid layout for bubbles */}
                        <div 
                            className={clsx(
                                "grid justify-items-center w-full content-center flex-1",
                                useThreeCols ? "grid-cols-3 gap-x-[8px] gap-y-[4px]" : "grid-cols-2 gap-x-[10px] gap-y-[4px]"
                            )}
                        >
                            {module.items.map((item) => (
                                <div 
                                    key={item.id}
                                    className={clsx(
                                        "w-[24px] h-[24px] rounded-[50px] text-[10px] font-bold flex items-center justify-center shadow-sm",
                                        statusColors[item.status] || statusColors['not-started']
                                    )}
                                >
                                    {item.id}
                                </div>
                            ))}
                        </div>
                     </div>
                 )})}
            </div>
        </div>
    );
};

const PerspectivesGrid = ({ perspectives }) => {
    return (
        <div 
            className="bg-white p-6 rounded-[10px] border border-[#E0E8ED] mb-6 relative overflow-hidden flex flex-col justify-between"
            style={{ width: '1136px', height: '529px' }}
        >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <h3 className="font-bold text-slate-800 text-lg">Progress Status</h3>
                
                {/* Legend */}
                <div className="flex flex-wrap gap-4 text-xs text-gray-500 font-medium">
                    {legendItems.map((item) => (
                        <div key={item.label} className="flex items-center gap-1.5">
                            <span className={`w-2.5 h-2.5 rounded-full ${item.color}`}></span> 
                            <span>{item.label}</span>
                        </div>
                    ))}
                </div>
            </div>
            
            {/* Grid Container - No Scroll - Flex with justify-between */}
            <div className="flex justify-between gap-2 w-full flex-1">
                {perspectives.map((p, i) => (
                    <PerspectiveCard 
                        key={i} 
                        {...p} 
                    />
                ))}
            </div>
        </div>
    );
};

export default PerspectivesGrid;
