import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ProjectList from './components/ProjectList';
import ProjectModal from './components/ProjectModal';
import { Project } from './types';
import { MOCK_PROJECTS } from './constants';
import { User } from 'lucide-react';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<'dashboard' | 'projects'>('dashboard');
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleProjectSave = (updatedProject: Project) => {
    setProjects(prev => prev.map(p => p.id === updatedProject.id ? updatedProject : p));
    setSelectedProject(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans text-slate-800">
      <Sidebar activeView={activeView} onViewChange={setActiveView} />
      
      <main className="flex-1 ml-64 p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              {activeView === 'dashboard' ? 'Executive Dashboard' : 'Project Portfolio'}
            </h2>
            <p className="text-slate-500 text-sm mt-1">Welcome back, Senior Manager</p>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
                Export Report
            </button>
            <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                <User className="w-5 h-5 text-slate-500" />
            </div>
          </div>
        </header>

        {activeView === 'dashboard' ? (
          <Dashboard projects={projects} />
        ) : (
          <ProjectList projects={projects} onProjectClick={setSelectedProject} />
        )}
      </main>

      {selectedProject && (
        <ProjectModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
          onSave={handleProjectSave}
        />
      )}
    </div>
  );
};

export default App;