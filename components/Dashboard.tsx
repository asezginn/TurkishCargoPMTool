import React from 'react';
import { Project } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import KPICard from './KPICard';
import { DollarSign, Activity, AlertCircle, Clock } from 'lucide-react';

interface DashboardProps {
  projects: Project[];
}

const Dashboard: React.FC<DashboardProps> = ({ projects }) => {
  const totalBudget = projects.reduce((acc, p) => acc + p.budgetTotal, 0);
  const totalSpent = projects.reduce((acc, p) => acc + p.budgetSpent, 0);
  const activeProjects = projects.filter(p => p.status !== 'Completed').length;
  const delayedProjects = projects.filter(p => p.status === 'Delayed' || p.status === 'At Risk').length;

  const statusData = [
    { name: 'On Track', value: projects.filter(p => p.status === 'On Track').length, color: '#10B981' },
    { name: 'At Risk', value: projects.filter(p => p.status === 'At Risk').length, color: '#F59E0B' },
    { name: 'Delayed', value: projects.filter(p => p.status === 'Delayed').length, color: '#EF4444' },
    { name: 'Completed', value: projects.filter(p => p.status === 'Completed').length, color: '#3B82F6' },
  ].filter(d => d.value > 0);

  const budgetData = projects.map(p => ({
    name: p.title.length > 15 ? p.title.substring(0, 15) + '...' : p.title,
    Budget: p.budgetTotal,
    Spent: p.budgetSpent
  }));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard 
          metric={{ 
            label: 'Total Budget Portfolio', 
            value: `$${(totalBudget / 1000000).toFixed(1)}M`, 
            change: 12, 
            trend: 'up',
            icon: <DollarSign className="text-brand-red" />
          }} 
        />
        <KPICard 
          metric={{ 
            label: 'Active Projects', 
            value: activeProjects, 
            change: 0, 
            trend: 'neutral',
            icon: <Activity className="text-brand-red" />
          }} 
        />
        <KPICard 
          metric={{ 
            label: 'Budget Utilization', 
            value: `${((totalSpent / totalBudget) * 100).toFixed(1)}%`, 
            change: 5, 
            trend: 'up',
            icon: <Clock className="text-brand-red" />
          }} 
        />
        <KPICard 
          metric={{ 
            label: 'Projects At Risk/Delayed', 
            value: delayedProjects, 
            change: -10, 
            trend: 'down', // down is good here contextually but lets keep it simple visually red usually means warning
            icon: <AlertCircle className="text-brand-red" />
          }} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Status Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Project Status Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Budget vs Spent Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Budget vs Spent (Top Projects)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={budgetData}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <XAxis dataKey="name" fontSize={12} tick={{fill: '#64748B'}} />
                <YAxis fontSize={12} tick={{fill: '#64748B'}} tickFormatter={(val) => `$${val/1000}k`} />
                <Tooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
                <Legend />
                <Bar dataKey="Budget" fill="#E2E8F0" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Spent" fill="#C8102E" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
