import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Compass, ListTodo, FileText, BarChart3, Users } from 'lucide-react';
import clsx from 'clsx';

const Sidebar = ({ className }) => {
  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: Compass, label: 'Project Details', path: '/details' },
    { icon: ListTodo, label: 'Tracking', path: '/tracking' },
    // Keeping other items as placeholders or for completeness, but the core 3 are above
    { icon: FileText, label: 'Documents', path: '/documents' },
    { icon: BarChart3, label: 'Reports', path: '/reports' },
    { icon: Users, label: 'Users & Roles', path: '/users' },
  ];

  return (
    <aside className={clsx("w-64 bg-[#1e293b] text-white flex flex-col h-screen fixed left-0 top-0 z-50", className)}>
      <div className="p-6 border-b border-slate-700">
        <div className="flex items-center gap-2">
             <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-500 to-orange-500"></div>   
             <h1 className="text-xl font-bold tracking-wider">TAHWUL</h1>
        </div>
      </div>
      
      <nav className="flex-1 px-4 py-6 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            className={({ isActive }) =>
              clsx(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200",
                isActive
                  ? "bg-slate-700/50 text-white font-medium border-l-4 border-red-500"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              )
            }
          >
            <item.icon size={20} strokeWidth={1.5} />
            <span className="text-sm">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-700 mt-auto">
      </div>
    </aside>
  );
};

export default Sidebar;
