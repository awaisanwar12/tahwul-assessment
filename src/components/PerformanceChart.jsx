import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

const PerformanceChart = ({ data }) => {
  return (
    <div 
        className="bg-white rounded-[10px] border border-[#E0E8ED] relative box-border"
        style={{ width: '751.5px', height: '322.09px' }}
    >
      <h3 
        className="absolute top-[24px] left-[16px]"
        style={{
            fontFamily: 'sans-serif',
            fontWeight: 700,
            fontSize: '16px',
            lineHeight: '16px',
            color: '#1D3557',
            textTransform: 'capitalize'
        }}
      >
        12-Month Performance
      </h3>
      
      <div className="absolute top-[60px] left-[16px] right-[16px] bottom-[16px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
            {/* Grid Lines - Solid, specific color */}
             <CartesianGrid vertical={false} stroke="#E6EDF54D" strokeWidth={1} />

            <XAxis 
                dataKey="month" 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: '#9ca3af', fontSize: 10}}
                dy={10}
            />
            <YAxis 
                axisLine={false}
                tickLine={false}
                ticks={[0, 20, 40, 60, 80, 100]}
                tick={{fill: '#9ca3af', fontSize: 10}}
            />
            <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0078D7" stopOpacity={1}/>
                    <stop offset="100%" stopColor="#FFFFFF" stopOpacity={0.5}/>
                </linearGradient>
            </defs>
            <Bar 
                dataKey="val" 
                fill="url(#barGradient)" 
                radius={[0, 0, 4, 4]} // Bottom corners rounded as per request
                barSize={40.42}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PerformanceChart;
