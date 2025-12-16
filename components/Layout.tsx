import React, { ReactNode } from 'react';
import Sidebar from './Sidebar';
import { ViewState } from '../types';
import { Menu } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentView, onChangeView }) => {
  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar currentView={currentView} onChangeView={onChangeView} />
      
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="flex items-center gap-2">
          <div className="size-8 bg-blue-600 rounded-lg flex items-center justify-center">
             <span className="text-white font-bold text-lg">B</span>
          </div>
          <span className="font-bold text-lg text-slate-900">Blade & Fade</span>
        </div>
        <button className="p-2 text-slate-500">
          <Menu className="w-6 h-6" />
        </button>
      </div>

      <main className="md:pl-72 p-4 md:p-8 min-h-screen">
        <div className="max-w-[1600px] mx-auto h-full">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;