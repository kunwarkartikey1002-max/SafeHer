import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { useSocket } from './SocketContext';

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const socket = useSocket();
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'System Security Active', message: 'Your network connection is fully secured.', type: 'success', read: false, createdAt: new Date(Date.now() - 3600000) },
    { id: 2, title: 'SafeZone Update', message: 'A new police dispatch node has been added near your home location.', type: 'info', read: true, createdAt: new Date(Date.now() - 86400000) }
  ]);

  const [permission, setPermission] = useState('default');

  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setPermission(Notification.permission);
      if (Notification.permission === 'default') {
        Notification.requestPermission().then(setPermission);
      }
    }
  }, []);

  useEffect(() => {
    if (!socket) return;

    const handleNewNotification = (data) => {
      const newNotif = {
        id: Date.now(),
        title: data.title || 'Emergency Alert',
        message: data.message,
        type: data.type || 'alert',
        read: false,
        createdAt: new Date()
      };

      setNotifications((prev) => [newNotif, ...prev]);

      // Fire in-app hot-toast
      if (data.type === 'alert' || data.type === 'danger') {
        toast.error(
          <div>
            <b>{newNotif.title}</b>
            <p className="text-sm mt-1">{newNotif.message}</p>
          </div>, 
          { duration: 8000 }
        );
      } else {
        toast.success(
          <div>
            <b>{newNotif.title}</b>
            <p className="text-sm mt-1">{newNotif.message}</p>
          </div>
        );
      }

      // Fire Native Browser Notification if backgrounded
      if (permission === 'granted' && document.visibilityState === 'hidden') {
        new Notification(newNotif.title, {
          body: newNotif.message,
          icon: '/favicon.ico'
        });
      }
    };

    socket.on('new_notification', handleNewNotification);
    
    // Simulate receiving an alert update
    socket.on('alert_status_update', (data) => {
      handleNewNotification({
        title: 'SOS Status Update',
        message: data.message || 'Police have been dispatched to your location.',
        type: 'success'
      });
    });

    return () => {
      socket.off('new_notification', handleNewNotification);
      socket.off('alert_status_update');
    };
  }, [socket, permission]);

  const markAsRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <NotificationContext.Provider value={{ notifications, unreadCount, markAsRead, markAllAsRead }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => useContext(NotificationContext);
