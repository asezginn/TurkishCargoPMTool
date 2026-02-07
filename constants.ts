import { Project } from './types';

export const MOCK_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Istanbul Smart Warehouse Automation',
    description: 'Implementation of AS/RS (Automated Storage and Retrieval Systems) in the new IST hub to increase throughput by 40%.',
    budgetTotal: 15000000,
    budgetSpent: 8500000,
    startDate: '2023-01-15',
    endDate: '2024-06-30',
    status: 'On Track',
    category: 'Operational',
    businessUnit: 'Operations',
    manager: 'Ahmet Yilmaz',
    stakeholders: ['Operations', 'IT', 'Facilities'],
    updates: [
      { id: 'u1', date: '2023-10-15', content: 'Phase 2 robotics installation complete.', author: 'Ahmet Yilmaz' },
      { id: 'u2', date: '2023-09-01', content: 'Software integration testing started.', author: 'Ahmet Yilmaz' }
    ],
    nextAction: 'Finalize UAT with Ops team',
    tags: ['Automation', 'IST Hub', 'High Priority']
  },
  {
    id: '2',
    title: 'Cargo Tracking App 2.0',
    description: 'Revamp of the customer-facing mobile application to support real-time sensor data from IoT containers.',
    budgetTotal: 2500000,
    budgetSpent: 1800000,
    startDate: '2023-03-01',
    endDate: '2023-12-31',
    status: 'At Risk',
    category: 'Commercial',
    businessUnit: 'IT / Digital',
    manager: 'Elif Demir',
    stakeholders: ['Marketing', 'IT', 'Customer Service'],
    updates: [
      { id: 'u3', date: '2023-10-20', content: 'Backend API latency issues identified in load testing.', author: 'Elif Demir' }
    ],
    nextAction: 'Optimize database queries for tracking endpoints',
    tags: ['Mobile', 'Customer Experience', 'Digital']
  },
  {
    id: '3',
    title: 'Cold Chain Cert. Expansion',
    description: 'Expanding pharma certification capabilities for 3 new global destinations.',
    budgetTotal: 800000,
    budgetSpent: 150000,
    startDate: '2023-06-01',
    endDate: '2024-03-01',
    status: 'On Track',
    category: 'Commercial',
    businessUnit: 'Sales & Network',
    manager: 'Mehmet Oz',
    stakeholders: ['Quality Assurance', 'Sales', 'Ground Ops'],
    updates: [
      { id: 'u4', date: '2023-10-05', content: 'Initial audit passed for Chicago hub.', author: 'Mehmet Oz' }
    ],
    nextAction: 'Submit documentation for Singapore audit',
    tags: ['Pharma', 'Compliance', 'Network']
  },
  {
    id: '4',
    title: 'Sustainable Fuel Initiative',
    description: 'Integration of SAF (Sustainable Aviation Fuel) reporting into logistics dashboard for eco-conscious partners.',
    budgetTotal: 1200000,
    budgetSpent: 1250000,
    startDate: '2022-11-01',
    endDate: '2023-10-30',
    status: 'Delayed',
    category: 'Other',
    businessUnit: 'Sustainability',
    manager: 'Caner Erkin',
    stakeholders: ['Sustainability', 'Finance', 'Partners'],
    updates: [
      { id: 'u5', date: '2023-10-22', content: 'Budget overrun due to new regulatory reporting requirements.', author: 'Caner Erkin' }
    ],
    nextAction: 'Request budget approval for Phase 3 extension',
    tags: ['ESG', 'Sustainability', 'Compliance']
  },
  {
    id: '5',
    title: 'NextGen Freighter Fleet IT Integration',
    description: 'Onboarding new Airbus A350F data streams into central cargo planning systems.',
    budgetTotal: 5000000,
    budgetSpent: 500000,
    startDate: '2023-09-01',
    endDate: '2025-01-01',
    status: 'On Track',
    category: 'Operational',
    businessUnit: 'Fleet Management',
    manager: 'Ayse Kaya',
    stakeholders: ['Fleet', 'IT', 'Planning'],
    updates: [
      { id: 'u6', date: '2023-10-01', content: 'Project kickoff meeting held successfully.', author: 'Ayse Kaya' }
    ],
    nextAction: 'Define data schema for telemetry',
    tags: ['Fleet', 'Integration', 'Long-term']
  }
];

export const BUSINESS_UNITS = [
  'All',
  'Operations',
  'IT / Digital',
  'Sales & Network',
  'Sustainability',
  'Fleet Management'
];

export const MANAGERS = [
  'All',
  'Ahmet Yilmaz',
  'Elif Demir',
  'Mehmet Oz',
  'Caner Erkin',
  'Ayse Kaya'
];