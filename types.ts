import React from 'react';

export type ProjectStatus = 'On Track' | 'At Risk' | 'Delayed' | 'Completed';
export type ProjectCategory = 'Commercial' | 'Operational' | 'Other';

export interface Update {
  id: string;
  date: string;
  content: string;
  author: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  budgetTotal: number;
  budgetSpent: number;
  startDate: string;
  endDate: string;
  status: ProjectStatus;
  category: ProjectCategory;
  businessUnit: string;
  manager: string;
  stakeholders: string[];
  updates: Update[];
  nextAction: string;
  tags: string[];
}

export interface KPIMetric {
  label: string;
  value: string | number;
  change?: number; // percentage
  trend?: 'up' | 'down' | 'neutral';
  icon?: React.ReactNode;
}