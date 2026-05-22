import React from 'react';
import { motion } from 'framer-motion';
import { FileText, BellRing, ChevronRight } from 'lucide-react';
import LiveMapWidget from '../components/dashboard/LiveMapWidget';
import SOSWidget from '../components/dashboard/SOSWidget';
import AlertHistoryChart from '../components/dashboard/AlertHistoryChart';
import ContactsWidget from '../components/dashboard/ContactsWidget';
import FakeCallWidget from '../components/dashboard/FakeCallWidget';
import GlassCard from '../components/common/GlassCard';
import Button from '../components/common/Button';

const Dashboard = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-10">
      
      {/* Welcome & Top Stats */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h1 className="text-3xl font-bold tracking-tight text-slate-800 dark:text-white">Dashboard Overview</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Network status is secure. Live tracking is active.</p>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex gap-3">
          <Button variant="outline" className="hidden sm:flex">
            <FileText size={18} className="mr-2" /> Report Incident
          </Button>
        </motion.div>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-12 gap-6"
      >
        
        {/* Left Column: SOS & Contacts (4 cols) */}
        <div className="md:col-span-12 xl:col-span-4 flex flex-col gap-6">
          <motion.div variants={itemVariants}>
            <SOSWidget />
          </motion.div>
          
          <motion.div variants={itemVariants} className="flex-1 min-h-[350px]">
            <ContactsWidget />
          </motion.div>
        </div>

        {/* Center/Right Column: Map & Analytics (8 cols) */}
        <div className="md:col-span-12 xl:col-span-8 flex flex-col gap-6">
          
          {/* Top row of right col: Quick Notifications & Incident link */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <GlassCard className="flex items-center justify-between p-5 bg-gradient-to-r from-primary/10 to-transparent">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center">
                  <BellRing size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 dark:text-white">2 New Notifications</h3>
                  <p className="text-sm text-slate-500">System updates available</p>
                </div>
              </div>
              <Button variant="ghost" size="icon"><ChevronRight size={20} /></Button>
            </GlassCard>
            
            <GlassCard className="flex items-center justify-between p-5 bg-gradient-to-r from-secondary/10 to-transparent">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary/20 text-secondary flex items-center justify-center">
                  <FileText size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 dark:text-white">Incident Reports</h3>
                  <p className="text-sm text-slate-500">View community logs</p>
                </div>
              </div>
              <Button variant="ghost" size="icon"><ChevronRight size={20} /></Button>
            </GlassCard>
          </motion.div>

          {/* Map & Call Row */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2 h-[400px]">
               <LiveMapWidget />
            </div>
            <div className="xl:col-span-1 h-[400px]">
               <FakeCallWidget />
            </div>
          </motion.div>

          {/* Chart */}
          <motion.div variants={itemVariants} className="h-[350px]">
             <AlertHistoryChart />
          </motion.div>

        </div>

      </motion.div>
    </div>
  );
};

export default Dashboard;
