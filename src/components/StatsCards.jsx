import React from 'react';
// Import local assets
import overallProgressImg from '../assets/over all progress.png';
import totalCriteriaImg from '../assets/total criteria.png';
import completedCriteriaImg from '../assets/completed criteria.png';
import evidenceDocumentImg from '../assets/evidence document.png';
import evidenceCompletedImg from '../assets/evidence compelted.png';
import uploadedToDgaImg from '../assets/uplaoded to dga.png';

const iconMap = {
    Chart: overallProgressImg,
    Folder: totalCriteriaImg,
    FolderCheck: completedCriteriaImg,
    File: evidenceDocumentImg, 
    FileCheck: evidenceCompletedImg,
    Upload: uploadedToDgaImg 
};

const StatsCard = ({ title, value, icon }) => {
  const iconSrc = iconMap[icon];

  return (
    <div 
        className="bg-white rounded-[10px] border border-[#E0E8ED] relative box-border"
        style={{ width: '176px', height: '80px' }}
    >
        {/* Value - Top Left */}
        <div className="absolute top-[12px] left-[16px]">
            <span className="text-[20px] font-bold text-slate-800 leading-tight block">{value}</span>
        </div>

        {/* Title - Bottom Left */}
        <div 
            className="absolute left-[16px] bottom-[12px]"
            style={{
                fontFamily: 'sans-serif',
                fontWeight: 400,
                fontSize: '14px',
                lineHeight: '16px',
                color: '#64748B',
                textTransform: 'capitalize'
            }}
        >
            {title}
        </div>

        {/* Icon - Positioned specifically related to user coord (Left 140px inside 176px width) */}
        <div 
            className="absolute top-[12px] right-[12px]" 
        >
           {iconSrc && <img src={iconSrc} alt={title} style={{ width: '24px', height: '24px'}} />}
        </div>
    </div>
  );
};

const StatsCards = ({ data }) => {
  return (
    <div className="flex flex-wrap gap-4" style={{ width: '1136px' }}>
      {data.map((stat, index) => (
        <StatsCard key={index} {...stat} />
      ))}
    </div>
  );
};

export default StatsCards;
