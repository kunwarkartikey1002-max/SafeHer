import React, { useState } from 'react';
import GlassCard from '../common/GlassCard';
import Button from '../common/Button';
import { PhoneCall, Clock, User } from 'lucide-react';
import FakeCallScreen from './FakeCallScreen';
import toast from 'react-hot-toast';

const FakeCallWidget = () => {
  const [callerName, setCallerName] = useState('Dad');
  const [timerSeconds, setTimerSeconds] = useState(0); // 0 = immediate
  const [isScheduled, setIsScheduled] = useState(false);
  const [callActive, setCallActive] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const scheduleCall = () => {
    if (timerSeconds === 0) {
      setCallActive(true);
      return;
    }

    setIsScheduled(true);
    setCountdown(timerSeconds);
    toast.success(`Fake call scheduled in ${timerSeconds} seconds.`, { icon: '📞' });

    let timeLeft = timerSeconds;
    const interval = setInterval(() => {
      timeLeft -= 1;
      setCountdown(timeLeft);
      if (timeLeft <= 0) {
        clearInterval(interval);
        setIsScheduled(false);
        setCallActive(true);
      }
    }, 1000);
  };

  const endCall = () => {
    setCallActive(false);
  };

  return (
    <>
      <GlassCard className="h-full flex flex-col p-6 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800/50 dark:to-slate-900/50 border border-slate-200 dark:border-slate-700/50">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center">
            <PhoneCall size={20} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800 dark:text-white">Safety Call</h2>
            <p className="text-xs text-slate-500">Simulate an incoming phone call</p>
          </div>
        </div>

        <div className="space-y-4 flex-1">
          <div className="space-y-1">
             <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                <User size={12} /> Caller Name
             </label>
             <input 
                type="text" 
                value={callerName}
                onChange={(e) => setCallerName(e.target.value)}
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
             />
          </div>

          <div className="space-y-1">
             <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                <Clock size={12} /> Delay
             </label>
             <select 
                value={timerSeconds}
                onChange={(e) => setTimerSeconds(Number(e.target.value))}
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 appearance-none"
             >
                <option value={0}>Immediate</option>
                <option value={5}>5 Seconds</option>
                <option value={15}>15 Seconds</option>
                <option value={60}>1 Minute</option>
             </select>
          </div>
        </div>

        <div className="mt-6">
          {isScheduled ? (
            <Button variant="outline" className="w-full bg-slate-100 dark:bg-slate-800 border-dashed pointer-events-none text-slate-500">
               Call arriving in {countdown}s...
            </Button>
          ) : (
            <Button onClick={scheduleCall} className="w-full bg-primary hover:bg-primaryHover text-white">
               {timerSeconds === 0 ? 'Trigger Call Now' : 'Schedule Call'}
            </Button>
          )}
        </div>
      </GlassCard>

      {/* Render the fullscreen overlay when active */}
      {callActive && (
         <FakeCallScreen callerName={callerName} onEndCall={endCall} />
      )}
    </>
  );
};

export default FakeCallWidget;
