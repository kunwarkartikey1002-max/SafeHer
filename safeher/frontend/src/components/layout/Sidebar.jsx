import React from 'react';
import { NavLink } from 'react-router-dom';
import { Shield, Home, Bell, Users, MapPin, Settings, LogOut } from 'lucide-react';
import { cn } from '../../utils/cn';
import { motion } from 'framer-motion';

const Sidebar = () => {
  const navItems = [
    { icon: Home, label: 'Dashboard', path: '/' },
    { icon: MapPin, label: 'Live Map', path: '/map' },
    { icon: Bell, label: 'Alerts', path: '/alerts' },
    { icon: Users, label: 'Contacts', path: '/contacts' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <div className="hidden lg:flex flex-col w-64 h-screen fixed left-0 top-0 glass border-r border-slate-200 dark:border-slate-800 z-40">
      <div className="flex items-center gap-3 px-6 py-8">
        <div className="bg-primary p-2 rounded-xl text-white">
          <Shield size={24} />
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-800 dark:text-white">Safe<span className="text-primary">Her</span></h1>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium",
                isActive 
                  ? "bg-primary/10 text-primary dark:bg-primary/20" 
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              )
            }
          >
            {({ isActive }) => (
              <>
                <item.icon size={20} className={isActive ? "text-primary" : ""} />
                <span>{item.label}</span>
                {isActive && (
                  <motion.div 
                    layoutId="sidebar-active"
                    className="absolute left-0 w-1 h-8 bg-primary rounded-r-full"
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 mb-4">
        <button className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-slate-600 hover:bg-red-50 hover:text-red-500 dark:text-slate-400 dark:hover:bg-red-500/10 dark:hover:text-red-400 transition-all">
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
