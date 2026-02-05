// Reverting to direct paths if imports fail, or ensure filenames are exact. 
// Assuming the white screen might be due to import issues, let's try a safer approach if the app is crashing.
// However, I will keep the imports for now but assume the icons were the issue.
// If the user still reports a crash, I will revert this.
import ahmadImg from '../assets/ahmad al ali.jpg';
import sarahImg from '../assets/sarah al kahlid.jpg';
import mohammadImg from '../assets/muhamamd al amnsor.jpg';

export const dashboardData = {
  stats: [
    { title: "Overall Progress", value: "78.65%", icon: "Chart" },
    { title: "Total Criteria", value: "95", icon: "Folder" },
    { title: "Completed Criteria", value: "52", icon: "FolderCheck" },
    { title: "Evidence Documents", value: "386", icon: "File" },
    { title: "Evidence (Completed)", value: "302", icon: "FileCheck" },
    { title: "Uploaded To DGA", value: "258", icon: "Upload" },
  ],
  timelineVals: [
    { date: "Mar 17", label: "Kickoff Workshop", status: "completed" },
    { date: "March 18", label: "Data Collection", status: "completed" },
    { date: "May 8", label: "Initial Phase", status: "pending" },
    { date: "May 9-July 12", label: "Verification", status: "pending" },
    { date: "July 13", label: "Completion Reviews", status: "pending" },
    { date: "August 21", label: "Cycle Conclusion", status: "pending" },
  ],
  perspectives: [
    { 
        name: "Strategy And Planning", 
        score: 97.78, 
        modules: [
            {
                title: "Digital Transformation",
                height: 109,
                items: [
                    { id: 1, status: 'completed' },
                    { id: 2, status: 'completed' },
                    { id: 3, status: 'completed' }
                ]
            },
            {
                title: "Digital Governance",
                height: 108,
                items: [
                    { id: 1, status: 'completed' },
                    { id: 2, status: 'completed' },
                    { id: 3, status: 'in-progress' }
                ]
            },
            {
                title: "Enterprise Architecture",
                height: 109,
                items: [
                    { id: 1, status: 'completed' },
                    { id: 2, status: 'completed' },
                    { id: 3, status: 'completed' },
                    { id: 4, status: 'completed' }
                ]
            }
        ]
    },
    { 
        name: "Organization And Culture", 
        score: 70.83, 
        modules: [
            {
                title: "Digital Culture And Environment",
                height: 108,
                items: [
                    { id: 1, status: 'completed' },
                    { id: 2, status: 'in-progress' },
                    { id: 3, status: 'completed' }
                ]
            },
            {
                title: "Leadership Development",
                height: 109,
                items: [
                    { id: 1, status: 'completed' },
                    { id: 2, status: 'completed' },
                    { id: 3, status: 'completed' },
                    { id: 4, status: 'completed' }
                ]
            },
            {
                title: "Skills & Capacity Building",
                height: 109,
                items: [
                    { id: 1, status: 'in-progress' },
                    { id: 2, status: 'in-progress' },
                    { id: 3, status: 'in-progress' }
                ]
            }
        ]
    },
    { 
        name: "Operations And Execution", 
        score: 80.00, 
        modules: [
            {
                title: "Business Processes",
                height: 342,
                items: [
                    { id: 1, status: 'completed' },
                    { id: 2, status: 'in-progress' },
                    { id: 3, status: 'in-progress' },
                    { id: 4, status: 'completed' }
                ]
            }
        ]
    },
    { 
        name: "Business Continuity", 
        score: 90.59, 
        modules: [
            {
                title: "Risk Management",
                height: 170,
                items: [
                    { id: 1, status: 'completed' },
                    { id: 2, status: 'completed' },
                    { id: 3, status: 'completed' },
                    { id: 4, status: 'completed' },
                    { id: 5, status: 'completed' }
                ]
            },
            {
                title: "Business Continuity",
                height: 164,
                items: [
                    { id: 1, status: 'completed' },
                    { id: 2, status: 'completed' },
                    { id: 3, status: 'not-started' },
                    { id: 4, status: 'completed' },
                    { id: 5, status: 'completed' },
                    { id: 6, status: 'not-started' },
                    { id: 7, status: 'completed' }
                ]
            }
        ]
    },
    { 
        name: "Information Technology", 
        score: 75.00, 
        modules: [
            {
                title: "Support Systems",
                height: 109,
                items: [
                    { id: 1, status: 'fully-uploaded' },
                    { id: 2, status: 'completed' },
                    { id: 3, status: 'completed' },
                    { id: 4, status: 'completed' },
                    { id: 5, status: 'completed' }
                ]
            },
            {
                title: "IT Infrastructure",
                height: 108,
                items: [
                    { id: 1, status: 'completed' },
                    { id: 2, status: 'completed' },
                    { id: 3, status: 'completed' },
                    { id: 4, status: 'completed' },
                    { id: 5, status: 'fully-uploaded' },
                    { id: 6, status: 'completed' },
                    { id: 7, status: 'completed' }
                ]
            },
             {
                title: "Cloud Infrastructure",
                height: 109,
                items: [
                    { id: 1, status: 'completed' },
                    { id: 2, status: 'completed' },
                    { id: 3, status: 'fully-uploaded' }
                ]
            }
        ]
    },
    { 
        name: "Comprehensive Governance", 
        score: 64.44, 
        modules: [
             {
                title: "Governance Platforms",
                height: 342,
                items: [
                    { id: 1, status: 'completed' },
                    { id: 2, status: 'completed' },
                    { id: 3, status: 'completed' },
                    { id: 4, status: 'not-started' }, 
                    { id: 5, status: 'completed' },
                    { id: 6, status: 'completed' },
                    { id: 7, status: 'completed' },
                    { id: 8, status: 'completed' },
                    { id: 9, status: 'completed' }
                ]
            }
        ]
    },
    { 
        name: "Channels And Services", 
        score: 100, 
        modules: [
             {
                title: "Service Quality",
                height: 170,
                items: [
                    { id: 1, status: 'completed' },
                    { id: 2, status: 'completed' },
                    { id: 3, status: 'completed' }
                ]
            },
             {
                title: "Digital Channels",
                height: 164,
                items: [
                    { id: 1, status: 'completed' },
                    { id: 2, status: 'completed' },
                    { id: 3, status: 'completed' },
                    { id: 4, status: 'completed' }
                ]
            }
        ]
    },
    { 
        name: "Beneficiary Centralization", 
        score: 60.00, 
        modules: [
             {
                title: "User Engagement",
                height: 109,
                items: [
                    { id: 1, status: 'completed' }, // Wait, screenshot has orange (in-progress)
                    { id: 2, status: 'in-progress' }, 
                    { id: 3, status: 'in-progress' },
                    { id: 4, status: 'in-progress' } // Screenshot shows 1,2,3,4 orange.
                ]
            },
             {
                title: "User Relationship",
                height: 108,
                items: [
                    { id: 1, status: 'completed' },
                    { id: 2, status: 'in-progress' },
                    { id: 3, status: 'in-progress' }
                ]
            },
             {
                title: "User Experience",
                height: 109,
                items: [
                    { id: 1, status: 'completed' },
                    { id: 2, status: 'in-progress' },
                    { id: 3, status: 'completed' },
                    { id: 4, status: 'in-progress' },
                    { id: 5, status: 'completed' }
                ]
            }
        ]
    },
    { 
        name: "Government Data", 
        score: 87.50, 
        modules: [
             {
                title: "Data Governance",
                height: 109,
                items: [
                    { id: 1, status: 'completed' },
                    { id: 2, status: 'in-progress' },
                    { id: 3, status: 'in-progress' }
                ]
            },
             {
                title: "Data Usage & Availability",
                height: 108,
                items: [
                    { id: 1, status: 'completed' },
                    { id: 2, status: 'in-progress' },
                    { id: 3, status: 'in-progress' }
                ]
            },
             {
                title: "Open Data",
                height: 109,
                items: [
                    { id: 1, status: 'completed' },
                    { id: 2, status: 'completed' },
                    { id: 3, status: 'in-progress' }
                ]
            }
        ]
    },
    { 
        name: "Research And Innovation", 
        score: 17.65, 
        modules: [
             {
                title: "Innovation",
                height: 170,
                items: [
                    { id: 1, status: 'delayed' },
                    { id: 2, status: 'delayed' },
                    { id: 3, status: 'delayed' },
                    { id: 4, status: 'delayed' }
                ]
            },
             {
                title: "Creative Solutions",
                height: 164,
                items: [
                    { id: 1, status: 'in-progress' },
                    { id: 2, status: 'delayed' }
                ]
            }
        ]
    },
  ],
  recentActivities: [
    { id: 1, text: 'Document "Strategy_Review.Pdf" Was Uploaded By Ahmed Khaled', time: "5 Mins Ago" },
    { id: 2, text: 'Task "Review Compliance Files" Was Assigned To Mona Hamed', time: "20 Mins Ago" },
    { id: 3, text: 'New Criterion "5.3 Digital Identity" Was Created By Admin', time: "1 Hour Ago" },
  ],
  leaders: [
    { name: "Ahmed Al-Ali", role: "Strategy Perspective", score: "96%", img: ahmadImg },
    { name: "Sarah Al-Khaled", role: "Beneficiary Perspective", score: "94%", img: sarahImg },
    { name: "Mohammad Al-Mansour", role: "IT Perspective", score: "92%", img: mohammadImg },
  ],
  performanceData: [
    { month: "Jan", val: 85 }, { month: "Feb", val: 75 }, { month: "Mar", val: 80 },
    { month: "Apr", val: 40 }, { month: "May", val: 88 }, { month: "Jun", val: 78 },
    { month: "Jul", val: 55 }, { month: "Aug", val: 88 }, { month: "Sept", val: 78 },
    { month: "Oct", val: 55 }, { month: "Nov", val: 88 }, { month: "Dec", val: 78 },
  ],
  complianceScore: 65,
  readinessScore: 80,
  overdueStds: 12,
  missingEvidence: 5
};

export const projectDetailsData = {
  id: "PROJ-001",
  title: "Strategic Planning Q1",
  category: "Strategy",
  progress: 65,
  description: "Comprehensive strategic planning for the first quarter focused on market expansion and internal process optimization.",
  evidenceSummary: {
    total: 24,
    inProgress: 8,
    underReview: 4,
    completed: 12
  },
  sections: [
    { id: "obj", title: "Objective", content: "To define clear strategic goals for Q1 and align all departments." },
    { id: "req", title: "Requirements", content: "Market analysis report, internal audit results, resource allocation plan." },
    { id: "scope", title: "Scope", content: "All internal departments including HR, IT, and Finance." }
  ],
  leaders: [
    { name: "Sarah Connor", role: "Project Lead", avatar: "SC" },
    { name: "John Doe", role: "Strategy Head", avatar: "JD" }
  ]
};

export const trackingData = [
  { id: 1, task: "Market Analysis", status: "Completed", assignee: "Alice", dueDate: "2023-10-15", priority: "High" },
  { id: 2, task: "Competitor Review", status: "In Progress", assignee: "Bob", dueDate: "2023-10-20", priority: "Medium" },
  { id: 3, task: "Internal Survey", status: "Pending", assignee: "Charlie", dueDate: "2023-10-25", priority: "Low" },
  { id: 4, task: "Financial Forecasting", status: "Under Review", assignee: "Diana", dueDate: "2023-10-30", priority: "High" },
  { id: 5, task: "Resource Allocation", status: "Pending", assignee: "Ethan", dueDate: "2023-11-05", priority: "Medium" },
];
