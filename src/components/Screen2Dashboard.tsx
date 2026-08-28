import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Screen2Dashboard({ onNext, onTeslaMode, onPickleTerminal }: { onNext: () => void, onTeslaMode: () => void, onPickleTerminal: () => void }) {
  const [showArchivedMemory, setShowArchivedMemory] = useState(false);
  const [showSecretFile, setShowSecretFile] = useState(false);

  const [dateClicks, setDateClicks] = useState(0);
  const [showTeslaNote, setShowTeslaNote] = useState(false);

  const [revenueClicks, setRevenueClicks] = useState(0);
  const [minsClicks, setMinsClicks] = useState(0);

  const [potentialClicks, setPotentialClicks] = useState(0);
  const [scanning, setScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [showOverflow, setShowOverflow] = useState(false);
  
  const [titleClicks, setTitleClicks] = useState(0);
  const [showHeadGirl, setShowHeadGirl] = useState(false);

  // Easter Egg 1: Pickle click
  const handlePickleClick = () => setShowArchivedMemory(true);

  // Easter Egg 2: Tesla Date
  const handleDateClick = () => {
    const newClicks = dateClicks + 1;
    setDateClicks(newClicks);
    if (newClicks === 1) setShowTeslaNote(true);
    if (newClicks === 3) onTeslaMode();
  };

  // Easter Egg 3 & 4: Intelligence/Leadership Detector
  const handlePotentialClick = () => {
    const next = potentialClicks + 1;
    setPotentialClicks(next);
    
    if (next === 1) {
      setScanning(true);
      let p = 10;
      const interval = setInterval(() => {
        p += Math.floor(Math.random() * 20) + 10;
        if (p > 99) {
          clearInterval(interval);
          setScanProgress(100);
        } else {
          setScanProgress(p);
        }
      }, 300);
    } else if (next > 3) {
      setShowOverflow(true);
    }
  };

  // Mobile Alternative: Pickle Terminal trigger via title taps
  const handleTitleClick = () => {
    const next = titleClicks + 1;
    setTitleClicks(next);
    if (next === 5) {
      onPickleTerminal();
      setTitleClicks(0); // Reset
    }
  };

  return (
    <motion.div
      key="dashboard"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="w-full flex flex-col items-center gap-6 sm:gap-8"
    >
      <div className="text-center mb-2 sm:mb-4">
        <h1 
          className="text-xl sm:text-2xl font-semibold tracking-widest text-glow cursor-pointer select-none inline-flex items-center gap-1 group" 
          onClick={handleTitleClick}
        >
          PICKLE CORP<span className="animate-pulse text-white/40 font-mono">_</span>
        </h1>
        <p className="text-subtle font-mono text-[10px] sm:text-xs mt-2 uppercase tracking-widest">Internal Project Name</p>
      </div>

      <div className="glass-panel w-full p-4 sm:p-8 flex flex-col gap-6 relative">
        {/* Tesla Birthday */}
        <div className="absolute top-4 right-4 text-xs font-mono text-white/30 hover:text-white/60 cursor-pointer transition-colors z-10 p-2 -m-2 border-b border-dashed border-white/20 pb-0.5" onClick={handleDateClick}>
          10 JUL
        </div>
        {showTeslaNote && (
          <div className="absolute -top-6 sm:-top-8 right-0 text-[9px] sm:text-[10px] text-blue-400/80 font-mono text-right max-w-[200px] sm:max-w-none">
            Nikola Tesla was also born on this date. Coincidence? Probably.
          </div>
        )}

        {/* Secret + Icon for Classified File */}
        <div className="absolute bottom-4 left-4 text-[12px] font-mono text-white/20 cursor-pointer hover:text-white/40 transition-colors p-4 -m-4 z-10 animate-pulse-fast" onClick={() => setShowSecretFile(true)}>
          [+]
        </div>

        <div className="flex justify-between items-center border-b border-white/10 pb-4">
          <div className="text-left">
            <h2 className="text-base sm:text-lg font-medium text-foreground">AZAN</h2>
            <p className="text-[10px] sm:text-xs text-subtle font-mono">CO-FOUNDER</p>
          </div>
          <div className="text-lg sm:text-xl font-mono text-white/50">50 / 50</div>
          <div className="text-right cursor-pointer" onClick={() => setShowHeadGirl(true)}>
            <h2 className="text-base sm:text-lg font-medium text-foreground">
              THANVI<span className="text-white/30 text-xs align-top ml-0.5">*</span>
            </h2>
            {!showHeadGirl ? (
              <p className="text-[10px] sm:text-xs text-subtle font-mono border-b border-dashed border-white/20 inline-block pb-0.5">CO-FOUNDER</p>
            ) : (
              <p className="text-[9px] sm:text-xs text-yellow-400/80 font-mono max-w-[100px] sm:max-w-none leading-tight">Head Girl detected. Co-founder status remains unchanged.</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 font-mono text-sm">
          <div className="p-3 sm:p-4 bg-white/5 rounded-lg border border-white/5">
            <p className="text-subtle text-[10px] sm:text-xs mb-1">Status</p>
            <p className="text-green-400 text-xs sm:text-sm break-words">FOUNDERS ACTIVE</p>
          </div>
          <div className="p-3 sm:p-4 bg-white/5 rounded-lg border border-white/5 cursor-pointer select-none active:bg-white/10" onClick={handlePotentialClick}>
            <p className="text-subtle text-[10px] sm:text-xs mb-1">Potential</p>
            {!scanning ? (
              <p className="text-foreground text-xs sm:text-sm">UNKNOWN</p>
            ) : (
              <div className="text-xs text-yellow-400/80">
                {scanProgress < 100 ? (
                  <p>Scanning... {scanProgress}%</p>
                ) : (
                  <div>
                    <p className="text-red-400">ERROR</p>
                    <p className="text-[8px] sm:text-[9px] text-white/50 mt-1">LEADERSHIP INDEX: 100%</p>
                    <p className="text-[8px] sm:text-[9px] text-white/50 mt-1">"Head Girl detected... that explains the management experience."</p>
                  </div>
                )}
              </div>
            )}
            {showOverflow && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-red-900/90 text-white font-mono text-center p-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold mb-4">WARNING: COGNITIVE CAPACITY EXCEEDS DISPLAY LIMIT.</h2>
                  <p className="text-sm">Please stop being unnecessarily smart.</p>
                  <button className="mt-8 px-4 py-2 border border-white/20" onClick={() => setShowOverflow(false)}>Dismiss</button>
                </div>
              </div>
            )}
          </div>
          <div className="p-3 sm:p-4 bg-white/5 rounded-lg border border-white/5 cursor-pointer select-none active:bg-white/10" onClick={() => setRevenueClicks(c => c+1)}>
            <p className="text-subtle text-[10px] sm:text-xs mb-1">Revenue</p>
            <p className="text-foreground text-xs sm:text-sm">₹0</p>
            {revenueClicks > 0 && <p className="text-[9px] sm:text-[10px] text-white/40 mt-1">Projected: also ₹0</p>}
          </div>
          <div className="p-3 sm:p-4 bg-white/5 rounded-lg border border-white/5 cursor-pointer select-none active:bg-white/10" onClick={() => setMinsClicks(c => c+1)}>
            <p className="text-subtle text-[10px] sm:text-xs mb-1">Availability</p>
            <p className="text-foreground text-xs sm:text-sm">15 min/day</p>
            {minsClicks > 0 && <p className="text-[9px] sm:text-[10px] text-white/40 mt-1">Negotiations successful.</p>}
          </div>
        </div>

        <div className="mt-2 sm:mt-4 p-3 sm:p-4 border border-white/10 rounded-lg bg-black/20 text-center relative">
          <p className="text-[10px] sm:text-xs text-subtle font-mono mb-2">Founding lore:</p>
          <p className="text-xs sm:text-sm italic text-white/80">"Started as a joke. Unfortunately, it became real."</p>
          <span className="absolute bottom-2 right-2 text-xs opacity-30 sm:opacity-10 active:opacity-100 cursor-pointer p-2 -m-2 z-10" onClick={handlePickleClick}>🥒</span>
        </div>
      </div>

      <button 
        onClick={onNext}
        className="px-6 sm:px-8 py-3 sm:py-3 bg-white text-black font-medium rounded-md hover:bg-gray-200 transition-colors tracking-wide text-xs sm:text-sm mt-2"
      >
        [ VIEW PARTNERSHIP DATA ]
      </button>

      {/* Secret Pickle Modal */}
      {showArchivedMemory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="glass-panel max-w-sm sm:max-w-md w-full p-6 sm:p-8 font-mono text-xs sm:text-sm relative">
            <button className="absolute top-4 right-4 text-white/50 hover:text-white p-2 -m-2" onClick={() => setShowArchivedMemory(false)}>X</button>
            <h3 className="text-green-400 mb-4 sm:mb-6 border-b border-green-900/50 pb-2">ARCHIVED MEMORY FOUND</h3>
            <div className="space-y-3 sm:space-y-4 text-white/80">
              <p>&gt; "I need a company name."</p>
              <p>&gt; "Pickle Corp."</p>
              <div className="mt-6 sm:mt-8 text-[10px] sm:text-xs text-subtle space-y-2">
                <p>SOURCE: One person eating pickle. One person making questionable suggestions.</p>
                <p>STATUS: Still somehow relevant years later.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Secret Co-Founder File Modal */}
      {showSecretFile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="glass-panel max-w-sm sm:max-w-md w-full p-6 sm:p-8 font-mono text-xs sm:text-sm relative border-red-500/20 shadow-[0_0_30px_rgba(255,0,0,0.1)]">
            <button className="absolute top-4 right-4 text-white/50 hover:text-white p-2 -m-2" onClick={() => setShowSecretFile(false)}>X</button>
            <h3 className="text-red-400 mb-4 sm:mb-6 border-b border-red-900/50 pb-2">CLASSIFIED FILE</h3>
            
            <div className="space-y-4 text-white/80 text-[10px] sm:text-xs">
              <p><span className="text-white/40">SUBJECT:</span> THANVI</p>
              <p><span className="text-white/40">ROLE:</span> CO-FOUNDER</p>
              
              <div className="pt-2 sm:pt-4 space-y-1">
                <p><span className="text-white/40 block sm:inline">Leadership:</span> HIGH (Head Girl)</p>
                <p><span className="text-white/40 block sm:inline">Intelligence:</span> HIGH</p>
                <p><span className="text-white/40 block sm:inline">Availability:</span> 15 MIN/DAY</p>
                <p><span className="text-white/40 block sm:inline">Patience:</span> UNKNOWN</p>
              </div>

              <div className="mt-4 sm:mt-8 pt-4 border-t border-white/5 space-y-2 text-white/60">
                <p>Known characteristics:</p>
                <ul className="list-disc pl-4 space-y-1">
                  <li>Very smart</li>
                  <li>Extremely busy</li>
                  <li>Has somehow agreed to this</li>
                  <li>Will probably reject bad ideas immediately</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
