import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import GlassCard from '../common/GlassCard';
import { useTheme } from '../../context/ThemeContext';

const data = [
  { name: 'Mon', alerts: 0, safeJourneys: 4 },
  { name: 'Tue', alerts: 1, safeJourneys: 3 },
  { name: 'Wed', alerts: 0, safeJourneys: 5 },
  { name: 'Thu', alerts: 0, safeJourneys: 4 },
  { name: 'Fri', alerts: 2, safeJourneys: 6 },
  { name: 'Sat', alerts: 0, safeJourneys: 2 },
  { name: 'Sun', alerts: 0, safeJourneys: 3 },
];

const AlertHistoryChart = () => {
  const { theme } = useTheme();
  const textColor = theme === 'dark' ? '#94a3b8' : '#64748b';
  const gridColor = theme === 'dark' ? '#334155' : '#e2e8f0';

  return (
    <GlassCard className="h-full flex flex-col">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-slate-800 dark:text-white">Activity Overview</h2>
        <p className="text-sm text-slate-500">Your safety metrics for the last 7 days</p>
      </div>
      
      <div className="flex-1 w-full min-h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorAlerts" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#E11D48" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#E11D48" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorSafe" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="name" stroke={textColor} fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke={textColor} fontSize={12} tickLine={false} axisLine={false} />
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: theme === 'dark' ? '#1E293B' : '#FFFFFF',
                borderRadius: '12px',
                border: 'none',
                boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
                color: theme === 'dark' ? '#F8FAFC' : '#0F172A'
              }}
            />
            <Area type="monotone" dataKey="safeJourneys" name="Safe Journeys" stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#colorSafe)" />
            <Area type="monotone" dataKey="alerts" name="SOS Alerts" stroke="#E11D48" strokeWidth={3} fillOpacity={1} fill="url(#colorAlerts)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
};

export default AlertHistoryChart;
