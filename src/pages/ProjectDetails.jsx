import React, { useState } from 'react';
import EvidenceSummary from '../components/EvidenceSummary';
import { projectDetailsData, dashboardData } from '../data/mockData';
import { ChevronRight } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const ProjectDetails = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const { title, category, progress, description, evidenceSummary, sections, leaders } = projectDetailsData;

    // Mini Gauge Data
    const gaugeData = [
        { name: 'val', value: 100 },
        { name: 'rest', value: 0 },
    ];

  return (
    <div className="flex flex-col items-start gap-8">
      {/* Breadcrumb / Top Area */}
      <div 
        className="flex items-center gap-2"
        style={{
            width: '309px',
            height: '16px',
            marginLeft: '0px' // Assuming page padding handles the 'left: 280px' relative to screen
        }}
      >
        {/* Placeholder for breadcrumb content based on "width: 309" */}
        <span className="text-[#8597A8] text-xs font-medium">Projects</span>
        <ChevronRight size={14} className="text-[#8597A8]" />
        <span className="text-[#1D3557] text-xs font-bold">Strategic Planning</span>
      </div>

      {/* Main Card */}
      <div 
        className="bg-white rounded-[10px] border border-[#E0E8ED] relative box-border flex items-center"
        style={{ 
            width: '1136px', 
            height: '109px'
        }}
      >
        {/* Left Content */}
        <div className="flex flex-col justify-center ml-4 h-full gap-2">
            {/* Badge */}
            <div 
                className="flex items-center justify-center border border-[#E0E8ED] rounded-[30px]"
                style={{
                    width: '122px',
                    height: '28px',
                    backgroundColor: '#FFFFFF'
                }}
            >
                <span 
                    style={{
                        fontFamily: 'sans-serif',
                        fontWeight: 500,
                        fontSize: '12px',
                        lineHeight: '22px',
                        color: '#8597A8',
                        textTransform: 'capitalize'
                    }}
                >
                    Strategy & Planning
                </span>
            </div>

            {/* Title & Desc */}
            <div className="flex flex-col">
                <h1 
                    className="mb-1"
                    style={{
                        fontFamily: 'sans-serif',
                        fontWeight: 700, // Bold
                        fontSize: '16px',
                        lineHeight: '16px',
                        color: '#1D3557',
                        textTransform: 'capitalize'
                    }}
                >
                    Digital Transformation Strategic Planning
                </h1>
                <p 
                    style={{
                        fontFamily: 'sans-serif',
                        fontWeight: 400, // Regular
                        fontSize: '14px',
                        lineHeight: '16px',
                        color: '#8597A8',
                        textTransform: 'capitalize'
                    }}
                >
                    Develop comprehensive strategic plans for digital transformation aligned with organizational goals
                </p>
            </div>
        </div>

        {/* Right Gauge - Absolute positioned to match "left: 1319" relative to page 280start */}
        {/* 1319 - 280 = 1039px from left of card */}
        <div 
            className="absolute"
            style={{
                left: '1039px', 
                top: '14px', // 152 (chart top) - 135 (card top) = 17px? User said top 152. Card top 135. Diff = 17.
                width: '80.56px', 
                height: '80.56px' 
            }}
        >
             <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={gaugeData}
                        cx="50%"
                        cy="50%"
                        startAngle={90}
                        endAngle={-270}
                        innerRadius={30}
                        outerRadius={40}
                        dataKey="value"
                        stroke="none"
                    >
                        <Cell key="val" fill="#1EA54E" cornerRadius={10} />
                        <Cell key="rest" fill="#e2e8f0" />
                    </Pie>
                </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center">
                <span 
                    style={{
                        fontFamily: 'sans-serif',
                        fontWeight: 700,
                        fontSize: '14px',
                        lineHeight: '16px',
                        color: '#1D3557'
                    }}
                >
                    100%
                </span>
            </div>
        </div>

      </div>

      <EvidenceSummary summary={evidenceSummary} />

      {/* Custom Tabs / Segmented Control */}
      <div 
        className="flex items-center mb-6"
        style={{
            width: '225px',
            height: '40px',
            backgroundColor: 'rgba(224, 232, 237, 0.5)', // #E0E8ED80
            borderRadius: '8px',
            padding: '3px',
            gap: '6px'
        }}
      >
        <button
            onClick={() => setActiveTab('overview')}
            style={{
                width: '99px',
                height: '34px',
                borderRadius: '8px',
                backgroundColor: activeTab === 'overview' ? '#FFFFFF' : 'transparent',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'sans-serif',
                fontWeight: activeTab === 'overview' ? 700 : 400,
                fontSize: '14px',
                lineHeight: '20px',
                color: activeTab === 'overview' ? '#1D3557' : '#8597A8',
                textTransform: 'capitalize'
            }}
        >
            Overview
        </button>
        <button
            onClick={() => setActiveTab('evidence')}
            style={{
                width: '114px',
                height: '34px',
                borderRadius: '8px',
                backgroundColor: activeTab === 'evidence' ? '#FFFFFF' : 'transparent',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'sans-serif',
                fontWeight: activeTab === 'evidence' ? 700 : 400,
                fontSize: '14px',
                lineHeight: '20px',
                color: activeTab === 'evidence' ? '#1D3557' : '#8597A8',
                textTransform: 'capitalize'
            }}
        >
            Evidence
        </button>
      </div>

      <div className="w-full">
         <div>
            {activeTab === 'overview' && (
                <>
                <div 
                    style={{
                        width: '1136px',
                        minHeight: '538px',
                        borderRadius: '10px',
                        borderWidth: '1px',
                        borderColor: '#E0E8ED',
                        padding: '25px',
                        display: 'flex', // Re-add display: flex explicitly here
                        flexDirection: 'column',
                        gap: '16px',
                        backgroundColor: '#FFFFFF',
                        boxSizing: 'border-box'
                    }}
                >
                    {/* Row 1: Description */}
                    <div className="flex" style={{ gap: '17px' }}>
                        <div style={{
                            width: '148px',
                            minWidth: '148px',
                            height: '40px',
                            backgroundColor: 'rgba(27, 53, 87, 0.05)', // #1B35570D
                            borderRadius: '10px',
                            display: 'flex',
                            alignItems: 'center',
                            paddingLeft: '16px',
                            color: '#1D3557',
                            fontSize: '16px',
                            fontFamily: 'sans-serif',
                            textTransform: 'capitalize'
                        }}>
                            Description
                        </div>
                        <div style={{
                            width: '919px',
                            minHeight: '40px',
                            backgroundColor: '#F5F8FA',
                            borderRadius: '10px',
                            display: 'flex',
                            alignItems: 'center',
                            paddingLeft: '16px',
                            paddingRight: '16px',
                            color: '#1D3557',
                            fontSize: '16px',
                            fontFamily: 'sans-serif'
                        }}>
                            Develop a digital transformation strategy aligned with the organization’s strategy and the objectives of Saudi Vision 2030.
                        </div>
                    </div>

                    {/* Row 2: Implementation Requirements */}
                    <div className="flex" style={{ gap: '17px' }}>
                         <div style={{
                            width: '148px',
                            minWidth: '148px',
                            height: '182px',
                            backgroundColor: 'rgba(27, 53, 87, 0.05)',
                            borderRadius: '10px',
                            padding: '12px 16px',
                            display: 'flex',
                            // removed alignItems: flex-start to prevent potential issues, let it flow or use padding
                            color: '#1D3557',
                            fontSize: '16px',
                            fontFamily: 'sans-serif',
                            textTransform: 'capitalize'
                        }}>
                            Implementation Requirements
                        </div>
                        <div style={{
                            width: '919px',
                            minHeight: '182px',
                            backgroundColor: '#F5F8FA',
                            borderRadius: '10px',
                            padding: '16px',
                            color: '#1D3557',
                            fontSize: '16px',
                            fontFamily: 'sans-serif',
                            lineHeight: '24px',
                            whiteSpace: 'pre-line' 
                        }}>
                            Prepare a digital transformation strategy for the transition to electronic government transactions, including the following:
                            {"\n"}a. The organization’s vision, mission, strategic pillars, and strategic objectives, and their alignment with the organization’s overall strategy.
                            {"\n"}b. Strategic initiatives, programs, and performance indicators.
                            {"\n"}c. A clear methodology for integration and coordination with relevant external entities to achieve the strategy’s objectives.
                            {"\n"}d. Required competencies, capabilities, and skills necessary to achieve the strategy’s objectives.
                        </div>
                    </div>

                    {/* Row 3: Evidence Documents */}
                    <div className="flex" style={{ gap: '17px' }}>
                        <div style={{
                            width: '148px',
                            minWidth: '148px',
                            height: '72px', 
                            backgroundColor: 'rgba(27, 53, 87, 0.05)',
                            borderRadius: '10px',
                            display: 'flex',
                            alignItems: 'center',
                            paddingLeft: '16px',
                            color: '#1D3557',
                            fontSize: '16px',
                            fontFamily: 'sans-serif',
                            textTransform: 'capitalize'
                        }}>
                            Evidence Documents
                        </div>
                        <div style={{
                            width: '919px',
                            minHeight: '72px',
                            backgroundColor: '#F5F8FA',
                            borderRadius: '10px',
                            display: 'flex',
                            alignItems: 'center',
                            padding: '0 16px',
                            color: '#1D3557',
                            fontSize: '16px',
                            fontFamily: 'sans-serif',
                            lineHeight: '1.2'
                        }}>
                            Submit the approved digital transformation strategy that includes all the requirements of this standard, provided that it has been approved within a period not exceeding 36 months.
                        </div>
                    </div>

                    {/* Row 4: Related Regulations */}
                    <div className="flex" style={{ gap: '17px' }}>
                         <div style={{
                            width: '148px',
                            minWidth: '148px',
                            height: '72px',
                            backgroundColor: 'rgba(27, 53, 87, 0.05)',
                            borderRadius: '10px',
                            display: 'flex',
                            alignItems: 'center',
                            paddingLeft: '16px',
                            color: '#1D3557',
                            fontSize: '16px',
                            fontFamily: 'sans-serif',
                            textTransform: 'capitalize'
                        }}>
                            Related Regulations
                        </div>
                        <div style={{
                            width: '919px',
                            minHeight: '72px',
                            backgroundColor: '#F5F8FA',
                            borderRadius: '10px',
                            display: 'flex',
                            alignItems: 'center',
                            padding: '0 16px',
                            color: '#1D3557',
                            fontSize: '16px',
                            fontFamily: 'sans-serif'
                        }}>
                            Council of Ministers Resolution No. (40) dated 27/2/1427H, Clause (16).
                        </div>
                    </div>

                    {/* Row 5: Scope */}
                    <div className="flex" style={{ gap: '17px' }}>
                         <div style={{
                            width: '148px',
                            minWidth: '148px',
                            height: '72px',
                            backgroundColor: 'rgba(27, 53, 87, 0.05)',
                            borderRadius: '10px',
                            display: 'flex',
                            alignItems: 'center',
                            paddingLeft: '16px',
                            color: '#1D3557',
                            fontSize: '16px',
                            fontFamily: 'sans-serif',
                            textTransform: 'capitalize'
                        }}>
                            Scope
                        </div>
                        <div style={{
                            width: '919px',
                            minHeight: '72px',
                            backgroundColor: '#F5F8FA',
                            borderRadius: '10px',
                            display: 'flex',
                            alignItems: 'center',
                            padding: '0 16px',
                            color: '#1D3557',
                            fontSize: '16px',
                            fontFamily: 'sans-serif'
                        }}>
                            All government entities.
                        </div>
                    </div>
                </div>

                {/* Leaders Section */}
                <div style={{
                    width: '1136px',
                    height: '130px', // 129.6px
                    marginTop: '24px', // Gap from previous box
                    borderRadius: '10px',
                    border: '1px solid #E0E8ED',
                    position: 'relative', // For absolute positioning relative to this box if needed, but flex is better
                    backgroundColor: '#FFFFFF', // Assuming white bg
                    padding: '16px', // Based on offsets
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '17px'
                }}>
                    <h3 style={{
                        fontFamily: 'sans-serif',
                        fontWeight: 700,
                        fontSize: '16px',
                        lineHeight: '16px',
                        color: '#1D3557',
                        textTransform: 'capitalize',
                        margin: 0
                    }}>
                        Leaders
                    </h3>

                    <div style={{ display: 'flex', gap: '16px' }}>
                        {[dashboardData.leaders[0], dashboardData.leaders[0]].map((leader, i) => (
                            <div key={i} style={{
                                width: '225px',
                                height: '63px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '11px'
                            }}>
                                {/* Avatar */}
                                <img 
                                    src={leader.img} 
                                    alt={leader.name}
                                    style={{
                                        width: '47px',
                                        height: '47px',
                                        borderRadius: '50%', // Assuming circle
                                        objectFit: 'cover'
                                    }}
                                />
                                
                                {/* Text */}
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', justifyContent: 'center' }}>
                                    <span style={{
                                        fontFamily: 'sans-serif',
                                        fontWeight: 500,
                                        fontSize: '16px',
                                        lineHeight: '22px',
                                        color: '#1D3557',
                                        textTransform: 'capitalize'
                                    }}>
                                        {leader.name}
                                    </span>
                                    <span style={{
                                        fontFamily: 'sans-serif',
                                        fontWeight: 500,
                                        fontSize: '16px',
                                        lineHeight: '22px',
                                        color: '#8597A8',
                                        textTransform: 'capitalize'
                                    }}>
                                        {leader.role}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                </>
            )}
            
            {activeTab === 'evidence' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}> {/* Wrapper for evidence content - adjusted gap to 16px */}
                
                <div 
                    style={{
                        width: '1136px',
                        height: '259px',
                        backgroundColor: '#FFFFFF',
                        border: '1px solid #E0E8ED',
                        borderRadius: '10px',
                        padding: '16px', // Calculated based on inner width 1103 (1136-1103 = 33 / 2 ~= 16.5)
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '16px'
                    }}
                >
                    {/* Header Row */}
                    <div style={{
                        width: '1103px',
                        height: '40px',
                        backgroundColor: '#F5F8FB',
                        borderRadius: '10px',
                        display: 'grid',
                        gridTemplateColumns: 'minmax(120px, 1fr) 2fr 1.5fr 1.5fr 1fr 1fr 1.2fr', // Approximate ratios
                        alignItems: 'center',
                        padding: '0 16px'
                    }}>
                        {[
                            'Document number', 'Document Name', 'Document Lead', 'Document Preparer', 'Date', 'Due Date', 'Status'
                        ].map((header, i) => (
                            <div key={i} style={{
                                fontFamily: 'sans-serif',
                                fontWeight: 400,
                                fontSize: '12px',
                                lineHeight: '100%',
                                letterSpacing: '0.02em',
                                textTransform: 'capitalize',
                                color: '#1D3557',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px'
                            }}>
                                {header}
                                {i === 0 && ( // Add sort icon for Document number
                                     <svg width="8" height="9" viewBox="0 0 8 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M4 1.5L1.5 4M4 1.5L6.5 4M4 1.5V7.5" stroke="#8597A8" strokeWidth="0.75" strokeLinecap="round" strokeLinejoin="round"/>
                                     </svg>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Data Rows */}
                    <div className="flex flex-col">
                        {[
                            { no: '5.4.1.1', name: 'Digital_Transformation_Plan.pdf', lead: 'Ahmed Khaled', prep: 'Ahmed Khaled', date: '2025-08-01', due: '2025-08-01', status: 'Approved' },
                            { no: '5.4.1.2', name: 'KPI_Framework.xlsx', lead: 'Mona Hamed', prep: 'Mona Hamed', date: '2025-08-01', due: '2025-08-01', status: 'Pending Review' },
                            { no: '5.4.1.3', name: 'Roadmap_Version1.docx', lead: 'Rami AlSharif', prep: 'Rami AlSharif', date: '2025-08-01', due: '2025-08-01', status: 'Pending Review' },
                        ].map((row, index) => (
                            <React.Fragment key={index}>
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'minmax(120px, 1fr) 2fr 1.5fr 1.5fr 1fr 1fr 1.2fr',
                                    alignItems: 'center',
                                    padding: '16px 16px', // Added vertical padding to space out rows around text
                                    fontFamily: 'sans-serif',
                                    fontSize: '14px',
                                    color: '#1D3557'
                                }}>
                                    <div>{row.no}</div>
                                    <div style={{
                                        fontFamily: 'sans-serif',
                                        fontWeight: 400,
                                        fontSize: '14px',
                                        lineHeight: '20px',
                                        color: '#1D3557',
                                        textTransform: 'capitalize'
                                    }}>
                                        {row.name}
                                    </div>
                                    <div>{row.lead}</div>
                                    <div>{row.prep}</div>
                                    <div className="text-gray-500">{row.date}</div>
                                    <div className="text-gray-500">{row.due}</div>
                                    <div>
                                        <span style={{
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            width: row.status === 'Approved' ? '77px' : '115px',
                                            height: '30px',
                                            borderRadius: '30px',
                                            backgroundColor: row.status === 'Approved' ? 'rgba(52, 199, 89, 0.1)' : 'rgba(255, 204, 0, 0.1)',
                                            color: row.status === 'Approved' ? '#34C759' : '#FFCC00',
                                            fontSize: '14px',
                                            fontWeight: 400,
                                            lineHeight: '20px'
                                        }}>
                                            {row.status}
                                        </span>
                                    </div>
                                </div>
                                {/* Divider Line */}
                                {index < 2 && (
                                    <div style={{
                                        width: '1103px',
                                        height: '0px',
                                        borderBottom: '1px solid #E0E8ED',
                                        alignSelf: 'center'
                                    }} />
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '16px' }}> {/* Row Container for Comments and Recent Activities */}
                    {/* Comments Section */}
                    <div style={{
                        width: '753px',
                        height: '433px',
                        borderRadius: '10px',
                        border: '1px solid #E0E8ED',
                        padding: '24px',
                        backgroundColor: '#FFFFFF',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '16px'
                    }}>
                        <h3 style={{
                            fontFamily: 'sans-serif',
                            fontWeight: 700,
                            fontSize: '16px',
                            lineHeight: '16px',
                            color: '#1D3557',
                            margin: 0
                        }}>
                            Comments
                        </h3>

                        {/* Comment 1 */}
                        <div style={{
                            width: '705px',
                            height: '84px',
                            borderRadius: '10px',
                            border: '1px solid #E0E8ED',
                            backgroundColor: '#FFFFFF',
                            padding: '16px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '8px'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <div className="flex items-center gap-2">
                                    <div style={{
                                        width: '24px', height: '24px', borderRadius: '50%', backgroundColor: '#E0E8ED',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        fontSize: '10px', color: '#8597A8', fontWeight: 'bold'
                                    }}>
                                        E
                                    </div>
                                    <span style={{ fontFamily: 'sans-serif', fontWeight: 700, fontSize: '14px', color: '#1D3557' }}>Sara Ibrahim</span>
                                </div>
                                <span style={{ fontFamily: 'sans-serif', fontWeight: 400, fontSize: '14px', color: '#8597A8' }}>2025-08-05</span>
                            </div>
                            <p style={{ fontFamily: 'sans-serif', fontWeight: 400, fontSize: '14px', color: '#1D3557', margin: 0, paddingLeft: '32px' }}>
                                Ensure the plan includes a clear governance model.
                            </p>
                        </div>

                        {/* Comment 2 */}
                        <div style={{
                            width: '705px',
                            height: '84px',
                            borderRadius: '10px',
                            border: '1px solid #E0E8ED',
                            backgroundColor: '#FFFFFF',
                            padding: '16px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '8px'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <div className="flex items-center gap-2">
                                    <div style={{
                                        width: '24px', height: '24px', borderRadius: '50%', backgroundColor: '#E0E8ED',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        fontSize: '10px', color: '#8597A8', fontWeight: 'bold'
                                    }}>
                                        M
                                    </div>
                                    <span style={{ fontFamily: 'sans-serif', fontWeight: 700, fontSize: '14px', color: '#1D3557' }}>Mona Hamed</span>
                                </div>
                                <span style={{ fontFamily: 'sans-serif', fontWeight: 400, fontSize: '14px', color: '#8597A8' }}>2025-08-05</span>
                            </div>
                            <p style={{ fontFamily: 'sans-serif', fontWeight: 400, fontSize: '14px', color: '#1D3557', margin: 0, paddingLeft: '32px' }}>
                                Ensure the plan includes a clear governance model.
                            </p>
                        </div>

                        {/* Input Area */}
                        <div style={{
                            width: '705px',
                            height: '111px',
                            borderRadius: '10px',
                            border: '1px solid #E0E8ED',
                            backgroundColor: '#FFFFFF',
                            marginBottom: '16px' // Push button down
                        }} />

                        {/* Post Button */}
                        <button style={{
                            width: '175px',
                            height: '34px',
                            borderRadius: '8px',
                            backgroundColor: '#1D3557',
                            display: 'flex',
                            alignItems: 'center', // Vertically center content
                            justifyContent: 'center', // Horizontally center content
                            gap: '10px',
                            border: 'none',
                            cursor: 'pointer'
                        }}>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M14.6666 1.33333L6.66663 9.33333M14.6666 1.33333L9.99996 14.6667L6.66663 9.33333M14.6666 1.33333L1.33329 6L6.66663 9.33333" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                            <span style={{
                                fontFamily: 'sans-serif',
                                fontWeight: 400,
                                fontSize: '16px',
                                color: '#FFFFFF',
                                textTransform: 'capitalize'
                            }}>
                                Post comment
                            </span>
                        </button>
                    </div>

                    {/* Recent Activities Section */}
                    <div style={{
                        width: '368px',
                        height: '294px',
                        borderRadius: '10px',
                        border: '1px solid #E0E8ED',
                        backgroundColor: '#FFFFFF',
                        padding: '24px 16px',
                        display: 'flex',
                        flexDirection: 'column'
                    }}>
                        <h3 style={{
                            fontFamily: 'sans-serif',
                            fontWeight: 700,
                            fontSize: '16px',
                            lineHeight: '16px',
                            color: '#1D3557',
                            margin: '0 0 24px 0',
                            paddingLeft: '8px'
                        }}>
                            Recent Activities
                        </h3>
                        
                        <div style={{ width: '100%', height: '1px', backgroundColor: '#E0E8ED', marginBottom: '20px' }} />

                        <div className="flex flex-col gap-6">
                            {[
                                { text: 'Roadmap_Version1.docx uploaded by Rami AlSharif', time: '5 mins ago', color: '#DB1F26' },
                                { text: 'KPI_Framework.xlsx uploaded by Mona Hamed', time: '20 mins ago', color: '#DB1F26' },
                                { text: 'Digital_Transformation_Plan.pdf approved by Advisory Team', time: '1 hour ago', color: '#DB1F26' }
                            ].map((item, i) => (
                                <div key={i} className="relative pl-4">
                                     <div style={{
                                         position: 'absolute',
                                         left: 0,
                                         top: '8px', 
                                         width: '6px',
                                         height: '6px',
                                         borderRadius: '50%',
                                         backgroundColor: item.color
                                     }} />
                                     
                                     <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                                        <p style={{
                                            fontFamily: 'sans-serif',
                                            fontWeight: 500,
                                            fontSize: '16px',
                                            lineHeight: '22px',
                                            color: '#1D3557',
                                            margin: 0,
                                            maxWidth: '244px' // Constrain width to force wrap if needed
                                        }}>
                                            {item.text}
                                        </p>
                                        <span style={{
                                            fontFamily: 'sans-serif',
                                            fontWeight: 400,
                                            fontSize: '12px',
                                            lineHeight: '16px',
                                            color: '#8597A8',
                                            minWidth: '60px',
                                            textAlign: 'right',
                                            marginTop: '4px' // Slight optical adjust
                                        }}>
                                            {item.time}
                                        </span>
                                     </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                </div>
            )}

            {activeTab !== 'overview' && activeTab !== 'evidence' && (
                 <div className="text-center py-12 text-gray-500">
                    <p>Tab content for {activeTab} would go here.</p>
                 </div>
            )}
         </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
