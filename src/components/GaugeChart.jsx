import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const GaugeChart = ({ score, color, label, subtext, height = '283.45px', percentSize = '32px', stats }) => {
    // Pie data for gauge effect
    const data = [
        { name: 'val', value: score },
        { name: 'rest', value: 100 - score },
    ];

    return (
        <div 
            className="bg-white border border-[#E0E8ED] flex flex-col items-center relative box-border shadow-sm"
            style={{
                width: '368px',
                height: height,
                borderRadius: '10px',
                borderWidth: '1px'
            }}
        >
            <h3 className="w-full text-left font-bold text-slate-800 text-sm absolute top-6 left-6"
                style={{
                    fontFamily: 'sans-serif',
                    fontWeight: 700,
                    fontSize: '16px',
                    lineHeight: '16px',
                    color: '#1D3557',
                    textTransform: 'capitalize'
                }}
            >
                {label}
            </h3>
            
            <div className="flex-1 w-full flex flex-col items-center justify-center pt-8">
                {/* Chart Container matches the 258px width roughly, keeping aspect for semi-circle */}
                <div style={{ width: '258.09px', height: '150px', position: 'relative' }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data}
                                cx="50%"
                                cy="100%"
                                startAngle={180}
                                endAngle={0}
                                innerRadius={105}
                                outerRadius={129} // 258.09 / 2
                                paddingAngle={0}
                                dataKey="value"
                                stroke="none"
                            >
                                <Cell key="val" fill={color} cornerRadius={10} />
                                <Cell key="rest" fill="#e2e8f0" />
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>
                    
                    {/* Inner Text Positioned */}
                    <div className="absolute bottom-0 left-0 right-0 flex flex-col items-center justify-center mb-0">
                        <span 
                            className="font-bold text-slate-800 leading-tight block"
                            style={{
                                fontSize: percentSize,
                                color: '#1D3557'
                            }}
                        >
                            {score}%
                        </span>
                        {subtext && (
                            <span 
                                className="block mt-1 font-regular"
                                style={{
                                    fontFamily: 'sans-serif',
                                    fontWeight: 400,
                                    fontSize: '14px',
                                    lineHeight: '16px',
                                    textAlign: 'center',
                                    color: '#8597A8',
                                    textTransform: 'capitalize'
                                }}
                            >
                                {subtext}
                            </span>
                        )}
                    </div>
                </div>
            </div>

            {/* Footer Stats - Only if stats provided */}
            {stats && (
                <div className="w-full pb-4 absolute bottom-0">
                    <div className="mx-auto border-t border-[#E0E8ED] mb-4" style={{ width: '336px' }}></div>
                    <div className="flex justify-around items-center px-4 w-[336px] mx-auto">
                        {stats.map((stat, i) => (
                             <div key={i} className="flex flex-col items-center gap-1">
                                 <span style={{ fontSize: '24px', fontWeight: 700, color: '#1D3557', lineHeight: '16px' }}>
                                    {stat.value}
                                 </span>
                                 <span style={{ fontSize: '14px', fontWeight: 400, color: '#8597A8', lineHeight: '16px', textAlign: 'center' }}>
                                    {stat.label}
                                 </span>
                             </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default GaugeChart;
