import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, PhoneOff, Mic, MicOff, Volume2, Grid } from 'lucide-react';

const FakeCallScreen = ({ callerName = 'Dad', onEndCall }) => {
  const [callState, setCallState] = useState('ringing'); // 'ringing' | 'connected'
  const [callDuration, setCallDuration] = useState(0);

  // Handle call timer
  useEffect(() => {
    let interval;
    if (callState === 'connected') {
      interval = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [callState]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const acceptCall = () => {
    setCallState('connected');
  };

  return (
    <div className="fixed inset-0 z-[9999] bg-slate-900 flex flex-col justify-between overflow-hidden sm:max-w-md sm:mx-auto sm:h-screen sm:shadow-2xl">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-800 to-slate-950 opacity-90"></div>
      
      {/* Blurred background effect */}
      <div className="absolute inset-0 flex items-center justify-center opacity-20 filter blur-3xl">
        <div className="w-64 h-64 bg-slate-500 rounded-full mix-blend-multiply"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center pt-24 px-6 flex-1">
        <h2 className="text-4xl font-extrabold text-white tracking-wide">{callerName}</h2>
        <p className="text-slate-300 mt-2 text-lg">
          {callState === 'ringing' ? 'mobile' : formatTime(callDuration)}
        </p>

        {callState === 'ringing' && (
          <motion.div 
             animate={{ scale: [1, 1.1, 1] }}
             transition={{ repeat: Infinity, duration: 2 }}
             className="text-slate-400 mt-1"
          >
             Ringing...
          </motion.div>
        )}

        <div className="mt-12 w-28 h-28 bg-slate-700 rounded-full flex items-center justify-center text-4xl font-bold text-slate-300 shadow-2xl border-4 border-slate-600">
           {callerName.charAt(0)}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {callState === 'ringing' ? (
          <motion.div 
            key="ringing-controls"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="relative z-10 w-full px-12 pb-16 flex justify-between items-center"
          >
            {/* Decline Button */}
            <div className="flex flex-col items-center gap-2">
              <button 
                onClick={onEndCall}
                className="w-16 h-16 rounded-full bg-red-500 flex items-center justify-center text-white shadow-xl hover:bg-red-600 active:scale-95 transition-all"
              >
                <PhoneOff size={28} />
              </button>
              <span className="text-white text-sm">Decline</span>
            </div>

            {/* Accept Button */}
            <div className="flex flex-col items-center gap-2">
              <button 
                onClick={acceptCall}
                className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center text-white shadow-[0_0_20px_rgba(34,197,94,0.5)] animate-bounce hover:bg-green-600 active:scale-95 transition-all"
              >
                <Phone size={28} className="animate-pulse" />
              </button>
              <span className="text-white text-sm">Accept</span>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="connected-controls"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="relative z-10 w-full px-8 pb-12 flex flex-col gap-10"
          >
             {/* Fake in-call actions grid */}
             <div className="grid grid-cols-3 gap-y-8 place-items-center">
                <div className="flex flex-col items-center gap-2 opacity-50">
                   <div className="w-14 h-14 rounded-full bg-slate-700/50 flex items-center justify-center text-white">
                      <MicOff size={24} />
                   </div>
                   <span className="text-xs text-white">mute</span>
                </div>
                <div className="flex flex-col items-center gap-2 opacity-50">
                   <div className="w-14 h-14 rounded-full bg-slate-700/50 flex items-center justify-center text-white">
                      <Grid size={24} />
                   </div>
                   <span className="text-xs text-white">keypad</span>
                </div>
                <div className="flex flex-col items-center gap-2 opacity-50">
                   <div className="w-14 h-14 rounded-full bg-slate-700/50 flex items-center justify-center text-white">
                      <Volume2 size={24} />
                   </div>
                   <span className="text-xs text-white">speaker</span>
                </div>
             </div>

             {/* End Call Button */}
             <div className="flex justify-center">
                <button 
                  onClick={onEndCall}
                  className="w-16 h-16 rounded-full bg-red-500 flex items-center justify-center text-white shadow-xl hover:bg-red-600 active:scale-95 transition-all"
                >
                  <PhoneOff size={32} />
                </button>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FakeCallScreen;
