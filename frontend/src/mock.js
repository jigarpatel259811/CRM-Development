// Mock data for CRM system

export const mockUsers = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@company.com',
    role: 'Admin',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John'
  },
  {
    id: '2',
    name: 'Sarah Smith',
    email: 'sarah@company.com',
    role: 'Manager',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah'
  },
  {
    id: '3',
    name: 'Mike Johnson',
    email: 'mike@company.com',
    role: 'Sales Rep',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike'
  }
];

export const mockContacts = [
  {
    id: '1',
    name: 'Alice Cooper',
    email: 'alice@techcorp.com',
    phone: '+1 234-567-8901',
    company: 'TechCorp Inc',
    jobTitle: 'CTO',
    address: '123 Tech Street, San Francisco, CA',
    status: 'Active',
    createdAt: '2024-01-15',
    lastContact: '2024-07-10'
  },
  {
    id: '2',
    name: 'Bob Williams',
    email: 'bob@innovate.io',
    phone: '+1 234-567-8902',
    company: 'Innovate Solutions',
    jobTitle: 'VP Sales',
    address: '456 Innovation Ave, Austin, TX',
    status: 'Active',
    createdAt: '2024-02-20',
    lastContact: '2024-07-12'
  },
  {
    id: '3',
    name: 'Carol Martinez',
    email: 'carol@startup.com',
    phone: '+1 234-567-8903',
    company: 'StartUp Labs',
    jobTitle: 'CEO',
    address: '789 Startup Blvd, New York, NY',
    status: 'Lead',
    createdAt: '2024-03-10',
    lastContact: '2024-07-14'
  },
  {
    id: '4',
    name: 'David Chen',
    email: 'david@enterprise.com',
    phone: '+1 234-567-8904',
    company: 'Enterprise Systems',
    jobTitle: 'Director',
    address: '321 Enterprise Way, Seattle, WA',
    status: 'Active',
    createdAt: '2024-04-05',
    lastContact: '2024-07-11'
  }
];

export const mockCompanies = [
  {
    id: '1',
    name: 'TechCorp Inc',
    industry: 'Technology',
    website: 'www.techcorp.com',
    phone: '+1 555-0100',
    address: '123 Tech Street, San Francisco, CA',
    employees: 500,
    revenue: '$50M',
    contacts: 5,
    deals: 3
  },
  {
    id: '2',
    name: 'Innovate Solutions',
    industry: 'Software',
    website: 'www.innovate.io',
    phone: '+1 555-0200',
    address: '456 Innovation Ave, Austin, TX',
    employees: 250,
    revenue: '$25M',
    contacts: 3,
    deals: 2
  },
  {
    id: '3',
    name: 'StartUp Labs',
    industry: 'SaaS',
    website: 'www.startup.com',
    phone: '+1 555-0300',
    address: '789 Startup Blvd, New York, NY',
    employees: 50,
    revenue: '$5M',
    contacts: 2,
    deals: 1
  }
];

export const mockOpportunities = [
  {
    id: '1',
    title: 'Enterprise Software Deal',
    company: 'TechCorp Inc',
    amount: 150000,
    stage: 'Proposal',
    probability: 60,
    closeDate: '2024-08-30',
    owner: 'John Doe',
    contact: 'Alice Cooper'
  },
  {
    id: '2',
    title: 'Cloud Migration Project',
    company: 'Innovate Solutions',
    amount: 85000,
    stage: 'Negotiation',
    probability: 75,
    closeDate: '2024-08-15',
    owner: 'Sarah Smith',
    contact: 'Bob Williams'
  },
  {
    id: '3',
    title: 'Annual Support Contract',
    company: 'StartUp Labs',
    amount: 45000,
    stage: 'Qualified',
    probability: 40,
    closeDate: '2024-09-20',
    owner: 'Mike Johnson',
    contact: 'Carol Martinez'
  },
  {
    id: '4',
    title: 'Security Audit Service',
    company: 'Enterprise Systems',
    amount: 120000,
    stage: 'Discovery',
    probability: 30,
    closeDate: '2024-10-10',
    owner: 'John Doe',
    contact: 'David Chen'
  }
];

export const pipelineStages = [
  { id: 'lead', name: 'Lead', color: '#9ca3af' },
  { id: 'qualified', name: 'Qualified', color: '#3b82f6' },
  { id: 'discovery', name: 'Discovery', color: '#8b5cf6' },
  { id: 'proposal', name: 'Proposal', color: '#f59e0b' },
  { id: 'negotiation', name: 'Negotiation', color: '#10b981' },
  { id: 'closed-won', name: 'Closed Won', color: '#22c55e' },
  { id: 'closed-lost', name: 'Closed Lost', color: '#ef4444' }
];

export const mockActivities = [
  {
    id: '1',
    type: 'email',
    title: 'Follow-up email sent',
    contact: 'Alice Cooper',
    description: 'Sent proposal follow-up email',
    date: '2024-07-10T14:30:00',
    user: 'John Doe'
  },
  {
    id: '2',
    type: 'call',
    title: 'Discovery call',
    contact: 'Bob Williams',
    description: 'Discussed cloud migration requirements',
    date: '2024-07-12T10:00:00',
    user: 'Sarah Smith',
    duration: '45 min'
  },
  {
    id: '3',
    type: 'meeting',
    title: 'Product demo',
    contact: 'Carol Martinez',
    description: 'Demonstrated platform features',
    date: '2024-07-14T15:00:00',
    user: 'Mike Johnson',
    duration: '60 min'
  },
  {
    id: '4',
    type: 'note',
    title: 'Client feedback',
    contact: 'Alice Cooper',
    description: 'Client is interested in premium features',
    date: '2024-07-11T09:15:00',
    user: 'John Doe'
  }
];

export const mockTasks = [
  {
    id: '1',
    title: 'Send proposal to TechCorp',
    description: 'Prepare and send final proposal document',
    dueDate: '2024-07-20',
    priority: 'High',
    status: 'In Progress',
    assignedTo: 'John Doe',
    contact: 'Alice Cooper'
  },
  {
    id: '2',
    title: 'Schedule demo call',
    description: 'Book a demo call with StartUp Labs',
    dueDate: '2024-07-18',
    priority: 'Medium',
    status: 'Todo',
    assignedTo: 'Mike Johnson',
    contact: 'Carol Martinez'
  },
  {
    id: '3',
    title: 'Follow up on contract',
    description: 'Check contract status with Innovate Solutions',
    dueDate: '2024-07-15',
    priority: 'High',
    status: 'Completed',
    assignedTo: 'Sarah Smith',
    contact: 'Bob Williams'
  }
];

export const mockEmails = [
  {
    id: '1',
    from: 'alice@techcorp.com',
    to: 'john@company.com',
    subject: 'Re: Proposal Discussion',
    preview: 'Thanks for the detailed proposal. We have a few questions...',
    date: '2024-07-14T11:30:00',
    read: false,
    starred: false
  },
  {
    id: '2',
    from: 'bob@innovate.io',
    to: 'sarah@company.com',
    subject: 'Contract Review',
    preview: 'Please find attached the signed contract...',
    date: '2024-07-13T16:45:00',
    read: true,
    starred: true
  },
  {
    id: '3',
    from: 'carol@startup.com',
    to: 'mike@company.com',
    subject: 'Demo Follow-up',
    preview: 'Great demo yesterday! Our team is very impressed...',
    date: '2024-07-15T09:20:00',
    read: false,
    starred: false
  }
];

export const mockSocialAccounts = [
  {
    id: '1',
    platform: 'Facebook',
    username: '@yourcompany',
    connected: true,
    followers: 15420,
    icon: 'facebook'
  },
  {
    id: '2',
    platform: 'Twitter',
    username: '@yourcompany',
    connected: true,
    followers: 8932,
    icon: 'twitter'
  },
  {
    id: '3',
    platform: 'LinkedIn',
    username: 'Your Company',
    connected: true,
    followers: 5621,
    icon: 'linkedin'
  },
  {
    id: '4',
    platform: 'Instagram',
    username: '@yourcompany',
    connected: false,
    followers: 0,
    icon: 'instagram'
  },
  {
    id: '5',
    platform: 'TikTok',
    username: '@yourcompany',
    connected: false,
    followers: 0,
    icon: 'music'
  }
];

export const mockSocialPosts = [
  {
    id: '1',
    platform: 'Facebook',
    content: 'Excited to announce our new product launch! 🚀',
    scheduled: false,
    publishedAt: '2024-07-14T10:00:00',
    engagement: { likes: 234, comments: 45, shares: 12 }
  },
  {
    id: '2',
    platform: 'Twitter',
    content: 'Join us for our webinar on digital transformation next week!',
    scheduled: true,
    scheduledFor: '2024-07-20T14:00:00',
    engagement: null
  },
  {
    id: '3',
    platform: 'LinkedIn',
    content: 'Check out our latest case study on cloud migration success...',
    scheduled: false,
    publishedAt: '2024-07-13T15:30:00',
    engagement: { likes: 156, comments: 23, shares: 34 }
  }
];

export const mockDashboardStats = {
  totalContacts: 124,
  totalCompanies: 45,
  activeDeals: 18,
  revenue: 1250000,
  pipelineValue: 2340000,
  tasksCompleted: 67,
  emailsSent: 234,
  socialEngagement: 15420
};

export const mockReports = [
  {
    id: '1',
    name: 'Sales Performance',
    type: 'Sales',
    lastRun: '2024-07-15',
    frequency: 'Weekly'
  },
  {
    id: '2',
    name: 'Pipeline Analysis',
    type: 'Pipeline',
    lastRun: '2024-07-14',
    frequency: 'Daily'
  },
  {
    id: '3',
    name: 'Team Activity',
    type: 'Activity',
    lastRun: '2024-07-15',
    frequency: 'Daily'
  }
];

export const mockChartData = {
  salesTrend: [
    { month: 'Jan', revenue: 45000 },
    { month: 'Feb', revenue: 52000 },
    { month: 'Mar', revenue: 48000 },
    { month: 'Apr', revenue: 61000 },
    { month: 'May', revenue: 55000 },
    { month: 'Jun', revenue: 67000 },
    { month: 'Jul', revenue: 73000 }
  ],
  pipelineByStage: [
    { stage: 'Lead', value: 150000 },
    { stage: 'Qualified', value: 280000 },
    { stage: 'Discovery', value: 420000 },
    { stage: 'Proposal', value: 650000 },
    { stage: 'Negotiation', value: 840000 }
  ],
  dealsByOwner: [
    { name: 'John Doe', deals: 12 },
    { name: 'Sarah Smith', deals: 9 },
    { name: 'Mike Johnson', deals: 7 }
  ]
};
