import React, { useState } from 'react';
import { Project } from '../types';
import { BUSINESS_UNITS, MANAGERS } from '../constants';
import { Search, Filter, AlertTriangle, CheckCircle, Clock, MoreHorizontal } from 'lucide-react';

interface ProjectListProps {
  projects: Project[];
  onProjectClick: (project: Project) => void;
}

const ProjectList: React.FC<ProjectListProps> = ({ projects, onProjectClick }) => {
  const [filterText, setFilterText] = useState('');
  const [selectedBU, setSelectedBU] = useState('All');
  const [selectedManager, setSelectedManager] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'On Track': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'At Risk': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'Delayed': return 'bg-red-100 text-red-700 border-red-200';
      case 'Completed': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const filteredProjects = projects.filter(p => {
    const matchesText = p.title.toLowerCase().includes(filterText.toLowerCase()) || 
                        p.description.toLowerCase().includes(filterText.toLowerCase());
    const matchesBU = selectedBU === 'All' || p.businessUnit === selectedBU;
    const matchesManager = selectedManager === 'All' || p.manager === selectedManager;
    const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
    const matchesCategory = categoryFilter === 'All' || p.category === categoryFilter;

    return matchesText && matchesBU && matchesManager && matchesStatus && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Filters Toolbar */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search projects..." 
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:border-brand-red focus:ring-1 focus:ring-brand-red outline-none transition-colors"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
          />
        </div>

        <div className="flex gap-3 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
          <select 
            className="px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm focus:border-brand-red outline-none cursor-pointer"
            value={selectedBU}
            onChange={(e) => setSelectedBU(e.target.value)}
          >
            <option value="All">Business Unit: All</option>
            {BUSINESS_UNITS.filter(x => x !== 'All').map(bu => (
              <option key={bu} value={bu}>{bu}</option>
            ))}
          </select>
          
          <select 
            className="px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm focus:border-brand-red outline-none cursor-pointer"
            value={selectedManager}
            onChange={(e) => setSelectedManager(e.target.value)}
          >
            <option value="All">PM: All</option>
            {MANAGERS.filter(x => x !== 'All').map(pm => (
              <option key={pm} value={pm}>{pm}</option>
            ))}
          </select>

           <select 
            className="px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm focus:border-brand-red outline-none cursor-pointer"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">Status: All</option>
            <option value="On Track">On Track</option>
            <option value="At Risk">At Risk</option>
            <option value="Delayed">Delayed</option>
            <option value="Completed">Completed</option>
          </select>

          <select 
            className="px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm focus:border-brand-red outline-none cursor-pointer"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="All">Category: All</option>
            <option value="Commercial">Commercial</option>
            <option value="Operational">Operational</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 gap-4">
        {filteredProjects.map((project) => (
          <div 
            key={project.id} 
            onClick={() => onProjectClick(project)}
            className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md hover:border-red-100 transition-all cursor-pointer group"
          >
            <div className="flex flex-col md:flex-row justify-between md:items-center mb-4 gap-4">
              <div className="flex items-start gap-3">
                 <div className={`mt-1 p-2 rounded-lg ${getStatusColor(project.status).split(' ')[0]}`}>
                    {project.status === 'On Track' && <CheckCircle className="w-5 h-5 text-emerald-600" />}
                    {project.status === 'At Risk' && <AlertTriangle className="w-5 h-5 text-amber-600" />}
                    {project.status === 'Delayed' && <Clock className="w-5 h-5 text-red-600" />}
                    {project.status === 'Completed' && <CheckCircle className="w-5 h-5 text-blue-600" />}
                 </div>
                 <div>
                   <h3 className="text-lg font-bold text-slate-800 group-hover:text-brand-red transition-colors">{project.title}</h3>
                   <div className="flex items-center gap-2 text-sm text-slate-500 mt-1">
                     <span>{project.businessUnit}</span>
                     <span>•</span>
                     <span>{project.category}</span>
                     <span>•</span>
                     <span>PM: {project.manager}</span>
                   </div>
                 </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(project.status)}`}>
                  {project.status}
                </span>
                <MoreHorizontal className="w-5 h-5 text-slate-300" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                <div>
                    <p className="text-slate-400 text-xs uppercase font-semibold mb-1">Timeline</p>
                    <p className="text-slate-700 font-medium">{project.startDate} <span className="text-slate-300 mx-1">→</span> {project.endDate}</p>
                </div>
                <div>
                    <p className="text-slate-400 text-xs uppercase font-semibold mb-1">Budget</p>
                    <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-slate-100 rounded-full w-24 overflow-hidden">
                            <div className="h-full bg-brand-red" style={{width: `${(project.budgetSpent / project.budgetTotal) * 100}%`}}></div>
                        </div>
                        <span className="text-slate-700 font-medium">${(project.budgetSpent/1000).toFixed(0)}k</span>
                    </div>
                </div>
                <div>
                    <p className="text-slate-400 text-xs uppercase font-semibold mb-1">Next Action</p>
                    <p className="text-slate-700 truncate">{project.nextAction}</p>
                </div>
            </div>
          </div>
        ))}
        {filteredProjects.length === 0 && (
            <div className="text-center py-20 bg-white rounded-xl border border-dashed border-slate-300">
                <p className="text-slate-400">No projects found matching your filters.</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default ProjectList;