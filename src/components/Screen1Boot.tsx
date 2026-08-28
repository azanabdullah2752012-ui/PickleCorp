import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const lines = [
  "INITIALISING PICKLE CORP...",
  "Founder 01: AZAN — VERIFIED",
  "Founder 02: THANVI — VERIFIED",
  "Ownership: 50 / 50",
  "Business: UNKNOWN",
  "Revenue: ₹0",
  "Company Name: PICKLE CORP",
  "SYSTEM NOTE: Somehow the name came first.",
  "Business model not found.",
  "Don't worry about it."
];

export default function Screen1Boot({ onComplete }: { onComplete: () => void }) {
  const [displayedLines, setDisplayedLines] = useState<number>(0);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    if (displayedLines < lines.length) {
      const timer = setTimeout(() => {
        setDisplayedLines(prev => prev + 1);
      }, 600); // 600ms per line
      return () => clearTimeout(timer);
    } else {
      const buttonTimer = setTimeout(() => setShowButton(true), 800);
      return () => clearTimeout(buttonTimer);
    }
  }, [displayedLines]);

  return (
    <motion.div
      key="boot"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      className="w-full font-mono text-sm sm:text-base text-subtle flex flex-col items-start max-w-lg mx-auto min-h-[400px]"
    >
      <div className="flex flex-col gap-2">
        {lines.slice(0, displayedLines).map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className={`${line.includes('VERIFIED') || line.includes('PICKLE CORP') ? 'text-foreground' : ''}`}
          >
            {line.startsWith('SYSTEM NOTE') ? (
              <span className="text-yellow-500/80">{line}</span>
            ) : (
              `> ${line}`
            )}
          </motion.div>
        ))}
      </div>
      
      {showButton && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-12 w-full flex justify-center"
        >
          <button 
            onClick={onComplete}
            className="px-8 py-3 border border-white/20 rounded-md hover:bg-white/10 hover:border-white/40 transition-all text-foreground tracking-widest text-sm"
          >
            [ ENTER ]
          </button>
        </motion.div>
      )}
    </motion.div>
  );
}
