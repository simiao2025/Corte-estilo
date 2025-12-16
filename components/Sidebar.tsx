import React from 'react';
import { LayoutDashboard, Calendar, Users, Scissors, DollarSign, Settings, LogOut } from 'lucide-react';
import { ViewState } from '../types';

interface SidebarProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onChangeView }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Painel', icon: LayoutDashboard },
    { id: 'agenda', label: 'Agenda', icon: Calendar },
    { id: 'clients', label: 'Clientes', icon: Users },
    { id: 'staff', label: 'Equipe', icon: Scissors },
    { id: 'services', label: 'Serviços', icon: Scissors }, // Reusing Scissors but distinct ID
    { id: 'financial', label: 'Financeiro', icon: DollarSign },
  ];

  return (
    <aside className="hidden md:flex flex-col w-72 bg-white border-r border-slate-200 h-full fixed left-0 top-0 z-20">
      <div className="p-6 flex items-center gap-3">
        <div className="size-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20">
          <Scissors className="text-white w-6 h-6" />
        </div>
        <div className="flex flex-col">
          <h1 className="text-slate-900 text-lg font-bold leading-tight">Blade & Fade</h1>
          <p className="text-slate-400 text-xs font-medium">Portal Admin</p>
        </div>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onChangeView(item.id as ViewState)}
            className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 group ${
              currentView === item.id
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/25'
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <item.icon
              className={`w-5 h-5 ${
                currentView === item.id ? 'text-white' : 'text-slate-400 group-hover:text-blue-600'
              }`}
            />
            <span className="text-sm font-semibold">{item.label}</span>
          </button>
        ))}
        
        <button
           onClick={() => onChangeView('dashboard')}
           className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-all duration-200 group mt-4"
        >
             <Settings className="w-5 h-5 text-slate-400 group-hover:text-blue-600" />
             <span className="text-sm font-semibold">Configurações</span>
        </button>
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
          <img
            src="https://i.pravatar.cc/150?u=admin"
            alt="Admin"
            className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm"
          />
          <div className="flex flex-col flex-1 min-w-0">
            <p className="text-slate-900 text-sm font-bold truncate">James Carter</p>
            <p className="text-slate-500 text-xs truncate">Gerente</p>
          </div>
          <button className="text-slate-400 hover:text-red-500 transition-colors">
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;