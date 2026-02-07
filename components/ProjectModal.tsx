import React, { useState } from 'react';
import { Project } from '../types';
import { X, Save } from 'lucide-react';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
  onSave: (updatedProject: Project) => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onSave }) => {
  const [editedProject, setEditedProject] = useState<Project>(project);
  const [activeTab, setActiveTab] = useState<'details' | 'updates'>('details');

  const handleInputChange = (field: keyof Project, value: any) => {
    setEditedProject(prev => ({ ...prev, [field]: value }));
  };

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    handleInputChange('status', e.target.value);
  };
  
  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    handleInputChange('category', e.target.value);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-brand-red text-white">
          <div>
            <h2 className="text-2xl font-bold">{project.title}</h2>
            <p className="text-red-100 opacity-90 text-sm">{project.businessUnit} • {project.manager}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-100 px-6 bg-white">
          <button 
            className={`py-4 px-6 font-medium text-sm border-b-2 transition-colors ${activeTab === 'details' ? 'border-brand-red text-brand-red' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('details')}
          >
            Project Details
          </button>
          <button 
            className={`py-4 px-6 font-medium text-sm border-b-2 transition-colors ${activeTab === 'updates' ? 'border-brand-red text-brand-red' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('updates')}
          >
            Updates & History
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
          
          {activeTab === 'details' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Status</label>
                  <select 
                    value={editedProject.status} 
                    onChange={handleStatusChange}
                    className="w-full p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none"
                  >
                    <option value="On Track">On Track</option>
                    <option value="At Risk">At Risk</option>
                    <option value="Delayed">Delayed</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>

                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Category</label>
                  <select 
                    value={editedProject.category} 
                    onChange={handleCategoryChange}
                    className="w-full p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none"
                  >
                    <option value="Commercial">Commercial</option>
                    <option value="Operational">Operational</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Next Action</label>
                  <input 
                    type="text" 
                    value={editedProject.nextAction} 
                    onChange={(e) => handleInputChange('nextAction', e.target.value)}
                    className="w-full p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
                  />
                </div>

                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                    <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Description</label>
                    <textarea
                        value={editedProject.description}
                        onChange={(e) => handleInputChange('description', e.target.value)}
                        className="w-full p-2 border border-gray-200 rounded-lg h-32 resize-none focus:ring-2 focus:ring-red-500 outline-none"
                    />
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                  <h4 className="font-semibold text-gray-800 mb-3">Financial Overview</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-gray-500">Total Budget</label>
                      <input 
                        type="number" 
                        value={editedProject.budgetTotal} 
                        onChange={(e) => handleInputChange('budgetTotal', Number(e.target.value))}
                        className="w-full font-mono text-sm p-1 border-b border-gray-200 focus:border-red-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500">Spent</label>
                      <input 
                        type="number" 
                        value={editedProject.budgetSpent} 
                        onChange={(e) => handleInputChange('budgetSpent', Number(e.target.value))}
                        className="w-full font-mono text-sm p-1 border-b border-gray-200 focus:border-red-500 outline-none"
                      />
                    </div>
                  </div>
                  <div className="mt-4 w-full bg-gray-100 rounded-full h-2">
                    <div 
                        className="bg-brand-red h-2 rounded-full transition-all duration-500" 
                        style={{ width: `${Math.min((editedProject.budgetSpent / editedProject.budgetTotal) * 100, 100)}%` }}
                    />
                  </div>
                </div>

                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                    <h4 className="font-semibold text-gray-800 mb-3">Timeline</h4>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs text-gray-500">Start Date</label>
                            <input 
                                type="date"
                                value={editedProject.startDate}
                                onChange={(e) => handleInputChange('startDate', e.target.value)}
                                className="w-full text-sm p-1 border-b border-gray-200 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-xs text-gray-500">End Date</label>
                            <input 
                                type="date"
                                value={editedProject.endDate}
                                onChange={(e) => handleInputChange('endDate', e.target.value)}
                                className="w-full text-sm p-1 border-b border-gray-200 outline-none"
                            />
                        </div>
                    </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'updates' && (
            <div className="space-y-4">
               {editedProject.updates.map((update) => (
                   <div key={update.id} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm relative pl-6">
                       <div className="absolute left-0 top-0 bottom-0 w-1 bg-gray-200 rounded-l-xl"></div>
                       <div className="flex justify-between items-start mb-2">
                           <span className="text-xs font-bold text-brand-red bg-red-50 px-2 py-1 rounded-full">{update.date}</span>
                           <span className="text-xs text-gray-400">{update.author}</span>
                       </div>
                       <p className="text-gray-700 text-sm leading-relaxed">{update.content}</p>
                   </div>
               ))}
               {editedProject.updates.length === 0 && (
                   <div className="text-center py-10 text-gray-400">No updates yet.</div>
               )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-100 bg-white flex justify-end gap-3">
          <button 
            onClick={onClose}
            className="px-6 py-2.5 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={() => onSave(editedProject)}
            className="px-6 py-2.5 rounded-lg bg-brand-red text-white font-medium hover:bg-red-700 shadow-md hover:shadow-lg transition-all flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;