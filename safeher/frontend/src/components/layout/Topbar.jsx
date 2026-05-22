import React, { useState, useRef, useEffect } from 'react';
import { Sun, Moon, Bell, Search, Menu, CheckCircle2, ShieldAlert, Info } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useNotification } from '../../context/NotificationContext';
import { motion, AnimatePresence } from 'framer-motion';

const Topbar = () => {
  const { theme, toggleTheme } = useTheme();
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotification();
  const [showNotifications, setShowNotifications] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getIcon = (type) => {
    switch(type) {
      case 'alert': return <ShieldAlert size={16} className="text-red-500" />;
      case 'success': return <CheckCircle2 size={16} className="text-success" />;
      default: return <Info size={16} className="text-secondary" />;
    }
  };

  return (
    <header className="h-20 glass sticky top-0 z-30 lg:ml-64 px-4 sm:px-8 flex items-center justify-between border-b border-slate-200 dark:border-slate-800">
      <div className="flex items-center gap-4">
        <button className="lg:hidden p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl">
          <Menu size={24} />
        </button>
        
        <div className="hidden md:flex items-center bg-slate-100 dark:bg-slate-800/50 rounded-xl px-4 py-2 border border-slate-200 dark:border-slate-700/50 focus-within:ring-2 ring-primary/50 transition-all">
          <Search size={18} className="text-slate-400" />
          <input 
            type="text" 
            placeholder="Search alerts, contacts..." 
            className="bg-transparent border-none focus:outline-none ml-2 text-sm w-64 text-slate-700 dark:text-slate-200 placeholder-slate-400"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 relative">
        <motion.button 
          whileTap={{ scale: 0.9 }}
          onClick={toggleTheme}
          className="p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </motion.button>

        <div ref={dropdownRef} className="relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors relative"
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="absolute top-2 right-2.5 w-2.5 h-2.5 bg-primary rounded-full animate-pulse border-2 border-white dark:border-slate-900"></span>
            )}
          </button>

          {/* Notification Dropdown */}
          <AnimatePresence>
            {showNotifications && (
              <motion.div 
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden z-50"
              >
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
                  <h3 className="font-bold text-slate-800 dark:text-white">Notifications</h3>
                  {unreadCount > 0 && (
                    <button onClick={markAllAsRead} className="text-xs font-semibold text-primary hover:text-primaryHover">
                      Mark all as read
                    </button>
                  )}
                </div>
                
                <div className="max-h-80 overflow-y-auto">
                  {notifications.length > 0 ? (
                    notifications.map((notif) => (
                      <div 
                        key={notif.id} 
                        onClick={() => markAsRead(notif.id)}
                        className={`p-4 border-b border-slate-100 dark:border-slate-800 cursor-pointer transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50 flex gap-3 ${!notif.read ? 'bg-primary/5' : ''}`}
                      >
                        <div className="mt-1">{getIcon(notif.type)}</div>
                        <div>
                          <h4 className={`text-sm ${!notif.read ? 'font-bold text-slate-900 dark:text-white' : 'font-medium text-slate-700 dark:text-slate-300'}`}>
                            {notif.title}
                          </h4>
                          <p className="text-xs text-slate-500 mt-1 leading-relaxed">{notif.message}</p>
                          <p className="text-[10px] text-slate-400 mt-2 font-medium uppercase tracking-wider">
                            {new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: 'numeric' }).format(notif.createdAt)}
                          </p>
                        </div>
                        {!notif.read && (
                          <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-2"></div>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="p-8 text-center text-slate-500">
                      <Bell size={32} className="mx-auto mb-3 opacity-20" />
                      <p className="text-sm font-medium">No new notifications</p>
                    </div>
                  )}
                </div>
                
                <div className="p-3 bg-slate-50 dark:bg-slate-800/50 text-center border-t border-slate-200 dark:border-slate-700">
                  <button className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-primary transition-colors uppercase tracking-wider">
                    View All History
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-primary to-secondary p-[2px] ml-2 cursor-pointer transition-transform hover:scale-105">
          <div className="h-full w-full rounded-full bg-white dark:bg-slate-900 border-2 border-white dark:border-slate-900 overflow-hidden">
            <img src="https://ui-avatars.com/api/?name=Jane+Doe&background=random" alt="Profile" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
