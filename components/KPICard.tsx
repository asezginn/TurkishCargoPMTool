import React from 'react';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';
import { KPIMetric } from '../types';

interface KPICardProps {
  metric: {
    label: string;
    value: string | number;
    change?: number;
    trend?: 'up' | 'down' | 'neutral';
    icon?: React.ReactNode;
  };
}

const KPICard: React.FC<KPICardProps> = ({ metric }) => {
  const { label, value, change, trend, icon } = metric;

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-slate-500 mb-1">{label}</p>
          <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
        </div>
        {icon && <div className="p-2 bg-red-50 text-brand-red rounded-lg">{icon}</div>}
      </div>
      
      {typeof change !== 'undefined' && (
        <div className="mt-4 flex items-center text-sm">
          {trend === 'up' && <ArrowUpRight className="w-4 h-4 text-green-500 mr-1" />}
          {trend === 'down' && <ArrowDownRight className="w-4 h-4 text-red-500 mr-1" />}
          {trend === 'neutral' && <Minus className="w-4 h-4 text-slate-400 mr-1" />}
          
          <span className={`font-medium ${
            trend === 'up' ? 'text-green-600' : 
            trend === 'down' ? 'text-red-600' : 'text-slate-500'
          }`}>
            {change > 0 ? '+' : ''}{change}%
          </span>
          <span className="text-slate-400 ml-2">vs last month</span>
        </div>
      )}
    </div>
  );
};

export default KPICard;