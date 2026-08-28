import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Screen6Payoff() {
  const [phase, setPhase] = useState<'loading' | 'error' | 'final'>('loading');
  const [progress, setProgress] = useState(0);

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

  return (
    <div className="w-full h-full flex flex-col items-center justify-center font-mono relative min-h-[400px]">
      <AnimatePresence mode="wait">
        {phase === 'loading' && (
          <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center">
            <p className="mb-4 text-sm text-subtle">INITIALISING COMPANY...</p>
            <div className="w-64 h-4 border border-[rgba(59,130,246,0.3)] p-[1px]">
              <div className="h-full bg-[#3B82F6] transition-all duration-300" style={{ width: `${progress}%` }} />
            </div>
            <p className="mt-2 text-xs text-[#60A5FA]">{progress}%</p>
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
            <h2 className="text-2xl font-bold text-glow mb-2 text-white">PICKLE CORP</h2>
            <p className="text-xs text-subtle uppercase tracking-widest border-b border-white/10 pb-6 mb-8">
              Founded before the business existed.
            </p>

            <div className="space-y-4 text-sm font-sans mb-12 text-white/90">
              <p>It started as a joke.</p>
              <p>Now let's see what happens.</p>
            </div>

            <div className="text-xs border border-[rgba(59,130,246,0.3)] p-4 inline-block rounded-md bg-[rgba(59,130,246,0.05)]">
              <p className="text-subtle mb-1">CO-FOUNDER STATUS:</p>
              <p className="text-[#3B82F6] font-bold tracking-widest">ACTIVE</p>
            </div>
            
            <p className="mt-12 text-[10px] text-white/20">Built specifically for Thanvi.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
