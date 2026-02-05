import React from 'react';
import totalEvidenceImg from '../assets/total evidence.png';
import underReviewImg from '../assets/under review evidence.png';
import inProgressImg from '../assets/in progress evidence.png';
import completedImg from '../assets/complted evidence.png';

const EvidenceCard = ({ label, count, width = '272px', icon }) => (
    <div 
        className="bg-white rounded-[10px] border border-[#E0E8ED] relative box-border"
        style={{ width: width, height: '80px' }}
    >
        {/* Icon - Top 28px, Left 16px (24x24) */}
        <div 
            className="absolute rounded-full overflow-hidden"
            style={{
                top: '28px',
                left: '16px',
                width: '24px',
                height: '24px'
            }}
        >
            <img src={icon} alt="" className="w-full h-full object-contain" />
        </div>

        {/* Count - Top 18px approx (278 - 260) */}
        <div className="absolute top-[18px] left-[56px] flex items-center h-[16px]">
            <span 
                style={{
                    fontFamily: 'sans-serif',
                    fontWeight: 700,
                    fontSize: '24px',
                    lineHeight: '16px',
                    color: '#1D3557'
                }}
            >
                {count}
            </span>
        </div>
        
        {/* Label - Top 46px approx (306 - 260) */}
        <div className="absolute top-[46px] left-[56px] flex items-center h-[16px]">
            <span 
                style={{
                    fontFamily: 'sans-serif',
                    fontWeight: 400,
                    fontSize: '14px',
                    lineHeight: '16px',
                    color: '#8597A8',
                    textTransform: 'capitalize'
                }}
            >
                {label}
            </span>
        </div>

        {/* Decorator Icon/Box? Left 336 vs 280 card left. Diff 56px.
            The user prompt had "width: 14; height: 16; top: 278px; left: 336px".
            336 - 280 = 56px left margin for text.
            Maybe there is an icon at left? 
            "width: 14; height: 16" matches the text block size usually?
            Wait, user prompt: 
            "width: 14; height: 16; top: 278px; left: 336px; ... 4 ... font-size: 24px"
            So the text "4" starts at left 336.
            336 - 280 = 56px. 
            So padding-left is 56px. 
        */}
    </div>
);

const EvidenceSummary = ({ summary }) => {
  return (
    <div className="flex justify-between items-center w-[1136px]">
      <EvidenceCard 
        label="Total Evidence" 
        count={summary.total} 
        width="272px"
        icon={totalEvidenceImg}
      />
      <EvidenceCard 
        label="Under Review Evidence" 
        count={summary.underReview} 
        width="270px" // User specified 270 for the second one
        icon={underReviewImg}
      />
      <EvidenceCard 
        label="In Progress Evidence" 
        count={summary.inProgress} 
        width="272px"
        icon={inProgressImg}
      />
      <EvidenceCard 
        label="Completed Evidence" 
        count={summary.completed} 
        width="272px"
        icon={completedImg}
      />
    </div>
  );
};

export default EvidenceSummary;
