import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Screen6Payoff() {
  const [phase, setPhase] = useState<'loading' | 'error' | 'final' | 'secret'>('loading');
  const [progress, setProgress] = useState(0);
  const [secretClicks, setSecretClicks] = useState(0);

  useEffect(() => {
    if (phase === 'loading') {
      const p1 = setTimeout(() => setProgress(78), 800);
      const p2 = setTimeout(() => setProgress(100), 2000);
      const p3 = setTimeout(() => setPhase('error'), 3000);
      return () => { clearTimeout(p1); clearTimeout(p2); clearTimeout(p3); };
    } else if (phase === 'error') {
      const timer = setTimeout(() => setPhase('final'), 2500);
      return () => clearTimeout(timer);
    }
  }, [phase]);

  const handleSecretClick = () => {
    if (phase !== 'final') return;
    setSecretClicks(prev => {
      const next = prev + 1;
      if (next >= 5) setPhase('secret');
      return next;
    });
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center font-mono relative min-h-[400px]">
      <AnimatePresence mode="wait">
        {phase === 'loading' && (
          <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center">
            <p className="mb-4 text-sm text-subtle">INITIALISING COMPANY...</p>
            <div className="w-64 h-4 border border-white/20 p-[1px]">
              <div className="h-full bg-white transition-all duration-300" style={{ width: `${progress}%` }} />
            </div>
            <p className="mt-2 text-xs">{progress}%</p>
          </motion.div>
        )}

        {phase === 'error' && (
          <motion.div key="error" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="text-center text-red-500">
            <h1 className="text-4xl font-bold mb-4">ERROR 404</h1>
            <p className="text-xl">BUSINESS IDEA NOT FOUND 💀</p>
          </motion.div>
        )}

        {phase === 'final' && (
          <motion.div key="final" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center max-w-md w-full">
            <h2 className="text-2xl font-bold text-glow mb-2">PICKLE CORP</h2>
            <p className="text-xs text-subtle uppercase tracking-widest border-b border-white/10 pb-6 mb-8">
              Founded before the business existed.
            </p>

            <div className="space-y-4 text-sm font-sans mb-12">
              <p>It started as a joke.</p>
              <p>Now let's see what happens.</p>
            </div>

            <div 
              className="text-xs border border-white/5 p-4 inline-block rounded-md bg-white/5 cursor-pointer hover:bg-white/10 transition-colors"
              onClick={handleSecretClick}
            >
              <p className="text-subtle mb-1">CO-FOUNDER STATUS:</p>
              <p className="text-green-400 font-bold tracking-widest">ACTIVE</p>
            </div>
            
            <p className="mt-12 text-[10px] text-white/20">Built specifically for Thanvi.</p>
          </motion.div>
        )}

        {phase === 'secret' && (
          <motion.div key="secret" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-lg glass-panel p-8 text-left">
            <h2 className="text-2xl font-bold mb-2">WAIT.</h2>
            <p className="text-sm text-subtle mb-8">You actually found this? Fine. You've unlocked the completely unnecessary executive dashboard.</p>
            
            <div className="border-t border-b border-white/10 py-6 mb-8 text-sm grid grid-cols-2 gap-y-4">
              <div className="col-span-2 mb-2 font-bold text-white/80">FOUNDERS</div>
              <div>AZAN <span className="text-white/40 block text-xs">50%</span></div>
              <div>THANVI <span className="text-white/40 block text-xs">50%</span></div>
              
              <div className="col-span-2 my-2 border-t border-white/5"></div>
              
              <div>BUSINESS <span className="text-white/40 block text-xs">UNKNOWN</span></div>
              <div>REVENUE <span className="text-white/40 block text-xs">₹0</span></div>
              <div>EMPLOYEES <span className="text-white/40 block text-xs">2</span></div>
              <div>OFFICE <span className="text-white/40 block text-xs">2 BEDROOMS</span></div>
              <div>FUNDING <span className="text-white/40 block text-xs">PERSONAL POCKETS</span></div>
              <div>STATUS <span className="text-white/40 block text-xs text-green-400">ACTIVE</span></div>
            </div>

            <div className="bg-white/5 p-4 rounded border border-white/10 text-xs">
              <p className="font-bold mb-2 text-yellow-400/80">BOARD MEETING SCHEDULED</p>
              <p className="text-white/50 mb-1">NEXT MEETING:</p>
              <p className="mb-4">WHEN THANVI HAS 15 MINUTES</p>
              <p className="text-white/50 mb-1">AGENDA:</p>
              <p className="text-white text-sm">FIGURE OUT WHAT THE HELL WE'RE BUILDING</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
