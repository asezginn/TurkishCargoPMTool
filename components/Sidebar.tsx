import React from 'react';
import { LayoutDashboard, FolderKanban, Settings, LogOut, Plane } from 'lucide-react';

interface SidebarProps {
  activeView: 'dashboard' | 'projects';
  onViewChange: (view: 'dashboard' | 'projects') => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, onViewChange }) => {
  return (
    <aside className="w-64 bg-slate-900 text-white flex flex-col h-screen fixed left-0 top-0">
      <div className="p-6 flex items-center gap-3 border-b border-slate-800">
        <div className="w-8 h-8 bg-brand-red rounded-lg flex items-center justify-center">
            <Plane className="w-5 h-5 text-white" />
        </div>
        <div>
            <h1 className="font-bold text-lg leading-tight">Turkish Cargo</h1>
            <p className="text-xs text-slate-400">Project Hub</p>
        </div>
      </div>

      <nav className="flex-1 py-6 px-3 space-y-1">
        <button 
          onClick={() => onViewChange('dashboard')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeView === 'dashboard' ? 'bg-brand-red text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
        >
          <LayoutDashboard className="w-5 h-5" />
          <span className="font-medium">Dashboard</span>
        </button>

        <button 
          onClick={() => onViewChange('projects')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeView === 'projects' ? 'bg-brand-red text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
        >
          <FolderKanban className="w-5 h-5" />
          <span className="font-medium">Portfolio</span>
        </button>
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors">
          <Settings className="w-5 h-5" />
          <span className="font-medium">Settings</span>
        </button>
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors">
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;