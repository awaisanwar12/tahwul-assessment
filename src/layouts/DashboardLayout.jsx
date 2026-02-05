import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import TopBar from '../components/TopBar';
import { Menu, X } from 'lucide-react';

const DashboardLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-50 font-sans">
      <Sidebar className="hidden md:flex" />
      
      {/* Mobile Sidebar Overlay */}
        {isSidebarOpen && (
            <div className="fixed inset-0 bg-black/50 z-50 md:hidden" onClick={() => setIsSidebarOpen(false)}>
                <div className="bg-[#1e293b] h-full w-64" onClick={e => e.stopPropagation()}>
                    <Sidebar />
                </div>
            </div>
        )}

      <div className="flex-1 md:ml-64 flex flex-col h-screen overflow-hidden">
        {/* Mobile Header */}
        <div className="md:hidden bg-white p-4 flex items-center justify-between border-b border-gray-200">
             <div className="flex items-center gap-2">
                 <div className="w-6 h-6 rounded-full bg-red-500"></div>   
                 <h1 className="text-lg font-bold text-slate-800">TAHWUL</h1>
             </div>
             <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2">
                {isSidebarOpen ? <X /> : <Menu />}
             </button>
        </div>
        
        {/* Desktop TopBar */}
        <div className="hidden md:block">
            <TopBar />
        </div>

        <main className="flex-1 overflow-auto p-6 md:p-8 bg-white">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
