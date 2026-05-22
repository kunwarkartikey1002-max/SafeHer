import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, Fingerprint, Mic, MicOff } from 'lucide-react';
import GlassCard from '../common/GlassCard';
import toast from 'react-hot-toast';
import useVoiceCommand from '../../hooks/useVoiceCommand';

const SOSWidget = () => {
  const [isPressing, setIsPressing] = useState(false);
  const [isAlertActive, setIsAlertActive] = useState(false);

  const activateSOS = useCallback((method = 'manual') => {
    setIsAlertActive(true);
    
    if (method === 'voice') {
      toast.error('Voice command detected! SOS Triggered!', { duration: 5000, icon: '🚨' });
    } else {
      toast.success('SOS Alert triggered! Authorities notified.', { duration: 5000 });
    }
    
    // In a real app, emit socket event here: socket.emit('trigger_sos', locationData);
  }, []);

  const handleVoiceMatch = useCallback((transcript) => {
    if (!isAlertActive) {
      speakFeedback('SOS alert activated. Broadcasting your live location to police and emergency contacts.');
      activateSOS('voice');
    }
  }, [isAlertActive, activateSOS]);

  const { isListening, toggleListening, supported, speakFeedback } = useVoiceCommand(
    ['help', 'emergency', 'safeher'], 
    handleVoiceMatch
  );

  const handleSOSPress = () => {
    setIsPressing(true);
    // Simulate hold-to-trigger
    setTimeout(() => {
      setIsPressing(false);
      speakFeedback('SOS alert activated. Broadcasting your live location.');
      activateSOS('manual');
    }, 1500);
  };

  const cancelSOS = () => {
    setIsAlertActive(false);
    speakFeedback('SOS alert cancelled.');
    toast('SOS Alert cancelled. Status set to false alarm.', { icon: 'ℹ️' });
  };

  return (
    <GlassCard className="relative overflow-hidden flex flex-col items-center justify-center p-8 min-h-[300px]">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/5 pointer-events-none"></div>
      
      {/* Voice Toggle Button */}
      {supported && !isAlertActive && (
        <button 
          onClick={toggleListening}
          className={`absolute top-4 right-4 p-2 rounded-full backdrop-blur-md transition-all z-20 ${isListening ? 'bg-primary/20 text-primary border border-primary/50 shadow-[0_0_15px_rgba(225,29,72,0.5)] animate-pulse' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 border border-slate-200 dark:border-slate-700 hover:text-primary'}`}
          title={isListening ? "Voice active. Say 'Help'." : "Enable voice trigger"}
        >
          {isListening ? <Mic size={20} /> : <MicOff size={20} />}
        </button>
      )}

      <AnimatePresence mode="wait">
        {!isAlertActive ? (
          <motion.div 
            key="idle"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="flex flex-col items-center text-center w-full"
          >
            <h2 className="text-xl font-bold mb-2">Emergency SOS</h2>
            <p className="text-sm text-slate-500 mb-8 max-w-[250px]">
              {isListening ? 'Listening for "Help" or "Emergency"...' : 'Hold for 1.5 seconds to instantly alert police.'}
            </p>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onPointerDown={handleSOSPress}
              onPointerUp={() => setIsPressing(false)}
              onPointerLeave={() => setIsPressing(false)}
              className="relative group w-32 h-32 rounded-full flex items-center justify-center bg-gradient-to-br from-primary to-rose-600 shadow-xl shadow-primary/40 focus:outline-none"
            >
              <div className="absolute inset-0 rounded-full border-4 border-primary/30 animate-ping" style={{ animationDuration: '3s' }}></div>
              <div className="absolute inset-0 rounded-full border-2 border-primary/20 animate-ping" style={{ animationDuration: '2s', animationDelay: '0.5s' }}></div>
              
              <div className="relative z-10 text-white flex flex-col items-center">
                <Fingerprint size={48} className={`transition-opacity duration-300 ${isPressing ? 'opacity-0' : 'opacity-100'}`} />
                <span className={`absolute font-black text-2xl tracking-widest transition-opacity duration-300 ${isPressing ? 'opacity-100' : 'opacity-0'}`}>SOS</span>
              </div>

              {isPressing && (
                <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                  <motion.circle
                    initial={{ strokeDasharray: "0 1000" }}
                    animate={{ strokeDasharray: "300 1000" }}
                    transition={{ duration: 1.5, ease: "linear" }}
                    cx="64" cy="64" r="60"
                    stroke="white"
                    strokeWidth="4"
                    fill="none"
                    className="opacity-50"
                  />
                </svg>
              )}
            </motion.button>
          </motion.div>
        ) : (
          <motion.div 
            key="active"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center text-center w-full"
          >
             <div className="w-20 h-20 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-500 flex items-center justify-center mb-4 animate-pulse shadow-[0_0_30px_rgba(220,38,38,0.4)]">
               <ShieldAlert size={40} />
             </div>
             <h2 className="text-2xl font-bold text-red-600 dark:text-red-500 mb-2">SOS ACTIVE</h2>
             
             <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-xl p-4 mb-6 space-y-3 border border-red-500/30">
                <div className="flex items-center gap-3 text-sm font-medium">
                  <div className="w-2 h-2 rounded-full bg-success animate-pulse"></div>
                  Location broadcasting live
                </div>
                <div className="flex items-center gap-3 text-sm font-medium">
                  <div className="w-2 h-2 rounded-full bg-success animate-pulse"></div>
                  3 Contacts notified
                </div>
                <div className="flex items-center gap-3 text-sm font-medium">
                  <div className="w-2 h-2 rounded-full bg-warning animate-pulse"></div>
                  Dispatching nearest unit...
                </div>
             </div>

             <button onClick={cancelSOS} className="text-sm font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-white transition-colors underline">
               Cancel Alert (False Alarm)
             </button>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  );
};

export default SOSWidget;
