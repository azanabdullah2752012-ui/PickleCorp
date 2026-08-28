import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Screen2Dashboard({ onNext }: { onNext: () => void }) {
  const [foundOrigin, setFoundOrigin] = useState(false);
  const [foundTesla, setFoundTesla] = useState(false);
  const [foundAnalysis, setFoundAnalysis] = useState(false);
  const [foundFinancial, setFoundFinancial] = useState(false);
  const [foundAvailability, setFoundAvailability] = useState(false);
  
  const [activeModal, setActiveModal] = useState<'none' | 'origin' | 'tesla' | 'financial' | 'availability' | 'executive'>('none');

  const [scanning, setScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);

  const discoveriesCount = [foundOrigin, foundTesla, foundAnalysis, foundFinancial, foundAvailability].filter(Boolean).length;
  const allFound = discoveriesCount === 5;

  const handlePickleClick = () => {
    setFoundOrigin(true);
    setActiveModal('origin');
  };

  const handleDateClick = () => {
    setFoundTesla(true);
    setActiveModal('tesla');
  };

  const handleFinancialClick = () => {
    setFoundFinancial(true);
    setActiveModal('financial');
  };

  const handleAvailabilityClick = () => {
    setFoundAvailability(true);
    setActiveModal('availability');
  };

  const handleAnalysisClick = () => {
    if (scanning || foundAnalysis) return;
    setScanning(true);
    let p = 10;
    const interval = setInterval(() => {
      p += Math.floor(Math.random() * 20) + 10;
      if (p > 99) {
        clearInterval(interval);
        setScanProgress(100);
        setFoundAnalysis(true);
      } else {
        setScanProgress(p);
      }
    }, 300);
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
        <h1 className="text-xl sm:text-2xl font-semibold tracking-widest text-glow select-none">
          PICKLE CORP
        </h1>
        <p className="text-subtle font-mono text-[10px] sm:text-xs mt-2 uppercase tracking-widest">Internal Project Name</p>
      </div>

      <div className="text-center font-mono text-xs">
        <p className={`${allFound ? 'text-[#3B82F6]' : 'text-subtle'} transition-colors font-bold`}>SYSTEM DATA — {discoveriesCount} / 5 RECOVERED</p>
        {allFound && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[#60A5FA] mt-1 font-bold">
            ALL SYSTEM DATA RECOVERED.
          </motion.p>
        )}
      </div>

      <div className="glass-panel w-full p-4 sm:p-8 flex flex-col gap-6 relative">
        <div className="flex justify-between items-center border-b border-white/10 pb-4">
          <div className="text-left">
            <h2 className="text-base sm:text-lg font-medium text-foreground">AZAN</h2>
            <p className="text-[10px] sm:text-xs text-subtle font-mono">CO-FOUNDER</p>
          </div>
          <div className="text-lg sm:text-xl font-mono text-[#3B82F6]">50 / 50</div>
          <div className="text-right">
            <h2 className="text-base sm:text-lg font-medium text-foreground">THANVI</h2>
            <p className="text-[10px] sm:text-xs text-subtle font-mono">CO-FOUNDER</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 font-mono text-sm">
          {/* Status */}
          <div className="p-3 sm:p-4 bg-[rgba(59,130,246,0.05)] rounded-lg border border-[rgba(59,130,246,0.1)]">
            <p className="text-subtle text-[10px] sm:text-xs mb-1">Status</p>
            <p className="text-[#3B82F6] text-xs sm:text-sm break-words font-bold">FOUNDERS ACTIVE</p>
          </div>

          {/* Availability */}
          <div className="p-3 sm:p-4 bg-white/5 rounded-lg border border-white/5 cursor-pointer select-none hover:bg-[rgba(59,130,246,0.1)] transition-colors group" onClick={handleAvailabilityClick}>
            <p className="text-subtle text-[10px] sm:text-xs mb-1 group-hover:text-white transition-colors">Availability</p>
            <p className="text-foreground text-xs sm:text-sm">15 min/day</p>
          </div>

          {/* Revenue */}
          <div className="p-3 sm:p-4 bg-white/5 rounded-lg border border-white/5 cursor-pointer select-none hover:bg-[rgba(59,130,246,0.1)] transition-colors group" onClick={handleFinancialClick}>
            <p className="text-subtle text-[10px] sm:text-xs mb-1 group-hover:text-white transition-colors">Revenue</p>
            <p className="text-foreground text-xs sm:text-sm mb-2">₹0</p>
            <p className="text-[9px] text-[#60A5FA]">VIEW FINANCIAL REPORT →</p>
          </div>

          {/* Tesla Date */}
          <div className="p-3 sm:p-4 bg-white/5 rounded-lg border border-white/5 cursor-pointer select-none hover:bg-[rgba(59,130,246,0.1)] transition-colors group" onClick={handleDateClick}>
            <p className="text-subtle text-[10px] sm:text-xs mb-1 group-hover:text-white transition-colors">System Data</p>
            <p className="text-foreground text-xs sm:text-sm">10 JUL</p>
          </div>
        </div>

        {/* Co-Founder Analysis */}
        <div className="p-4 border border-white/10 rounded-lg bg-black/20 text-center relative font-mono">
          {!scanning && !foundAnalysis ? (
            <button className="text-[#3B82F6] text-xs hover:text-[#60A5FA] transition-colors font-bold" onClick={handleAnalysisClick}>
              [ ANALYSE CO-FOUNDER ]
            </button>
          ) : (
            <div className="text-xs text-left w-full max-w-xs mx-auto">
              <p className="text-subtle mb-2">ANALYSING...</p>
              {scanProgress < 100 ? (
                <div className="w-full h-1 bg-white/10 mb-2">
                  <div className="h-full bg-[#3B82F6]" style={{ width: `${scanProgress}%` }} />
                </div>
              ) : (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <p className="text-white/60 mb-1">INTELLIGENCE <span className="text-red-400 float-right">██████████ ERROR</span></p>
                  <p className="text-white/60 mb-2">LEADERSHIP <span className="text-[#3B82F6] float-right">██████████ 100%</span></p>
                  <p className="text-subtle mt-4">STATUS: <span className="text-white">Head Girl detected.</span></p>
                  <p className="text-[#60A5FA] mt-2">RESULT: "Unfair advantage acquired."</p>
                </motion.div>
              )}
            </div>
          )}
        </div>

        {/* Pickle Corp Origin */}
        <div className="text-center font-mono">
          <button className="text-xs text-white/50 hover:text-[#60A5FA] hover:border-[#60A5FA] border border-dashed border-white/20 px-4 py-2 rounded transition-colors" onClick={handlePickleClick}>
            🥒 COMPANY ORIGIN
          </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mt-2">
        <button 
          onClick={onNext}
          className="px-6 py-3 bg-[#3B82F6] text-white font-medium rounded-md hover:bg-[#60A5FA] transition-colors tracking-wide text-xs sm:text-sm"
        >
          [ VIEW PARTNERSHIP DATA ]
        </button>

        {allFound && (
          <motion.button 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={() => setActiveModal('executive')}
            className="px-6 py-3 bg-[rgba(59,130,246,0.15)] border border-[#3B82F6] text-[#60A5FA] font-medium rounded-md hover:bg-[#3B82F6] hover:text-white transition-colors tracking-wide text-xs sm:text-sm"
          >
            EXECUTIVE DASHBOARD
          </motion.button>
        )}
      </div>

      <AnimatePresence>
        {activeModal !== 'none' && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          >
            <div className="glass-panel max-w-sm sm:max-w-md w-full p-6 sm:p-8 font-mono text-xs sm:text-sm relative">
              <button className="absolute top-4 right-4 text-white/50 hover:text-white p-2 -m-2" onClick={() => setActiveModal('none')}>X</button>
              
              {activeModal === 'origin' && (
                <>
                  <h3 className="text-[#3B82F6] mb-4 border-b border-[rgba(59,130,246,0.3)] pb-2 font-bold">ARCHIVED MEMORY FOUND</h3>
                  <div className="space-y-4 text-white/80">
                    <p>AZAN:<br/><span className="text-white">"I need a company name."</span></p>
                    <p>THANVI:<br/><span className="text-white">"Pickle Corp."</span></p>
                    <div className="mt-8 text-[10px] sm:text-xs text-subtle space-y-2 border-t border-[rgba(59,130,246,0.2)] pt-4">
                      <p>SOURCE:<br/><span className="text-white/60">One person eating pickle. One person making questionable suggestions.</span></p>
                      <p>STATUS:<br/><span className="text-[#3B82F6]">Still somehow relevant years later.</span></p>
                    </div>
                  </div>
                </>
              )}

              {activeModal === 'tesla' && (
                <>
                  <h3 className="text-[#3B82F6] mb-4 border-b border-[rgba(59,130,246,0.3)] pb-2 font-bold">HISTORICAL MATCH FOUND</h3>
                  <div className="space-y-4 text-white/80">
                    <p className="text-lg text-white">Nikola Tesla</p>
                    <p className="text-subtle">Born: 10 July 1856</p>
                    <div className="mt-8 text-xs text-subtle space-y-2 border-t border-[rgba(59,130,246,0.2)] pt-4">
                      <p className="text-[#60A5FA]">SYSTEM NOTE:</p>
                      <p>"Same birthday."</p>
                      <p>"Coincidence? Probably."</p>
                      <p>"Probably."</p>
                    </div>
                  </div>
                </>
              )}

              {activeModal === 'financial' && (
                <>
                  <h3 className="text-[#3B82F6] mb-4 border-b border-[rgba(59,130,246,0.3)] pb-2 font-bold">PICKLE CORP FINANCIAL REPORT</h3>
                  <div className="space-y-6 text-white/80">
                    <div>
                      <p className="text-subtle mb-1">CURRENT REVENUE:</p>
                      <p className="text-2xl text-white">₹0</p>
                    </div>
                    <div>
                      <p className="text-subtle mb-1">PROJECTED REVENUE:</p>
                      <p className="text-white">Hopefully more than ₹0.</p>
                    </div>
                    <div>
                      <p className="text-subtle mb-1">INVESTOR CONFIDENCE:</p>
                      <p className="text-[#60A5FA]">Concerningly high.</p>
                    </div>
                  </div>
                </>
              )}

              {activeModal === 'availability' && (
                <>
                  <h3 className="text-[#3B82F6] mb-4 border-b border-[rgba(59,130,246,0.3)] pb-2 font-bold">SYSTEM DETECTED:</h3>
                  <div className="space-y-6 text-white/80">
                    <div>
                      <p className="text-subtle mb-1">AVAILABLE CO-FOUNDER TIME:</p>
                      <p className="text-lg text-white">15 MINUTES / DAY</p>
                    </div>
                    <div>
                      <p className="text-subtle mb-1">NEGOTIATION STATUS:</p>
                      <p className="text-[#3B82F6] font-bold">SUCCESSFUL</p>
                    </div>
                    <div className="mt-4 border-t border-[rgba(59,130,246,0.2)] pt-4">
                      <p className="text-[#60A5FA] mb-2">SYSTEM NOTE:</p>
                      <p className="text-subtle">"Apparently that was enough to start a company."</p>
                    </div>
                  </div>
                </>
              )}

              {activeModal === 'executive' && (
                <div className="w-full">
                  <h2 className="text-xl font-bold mb-6 text-white text-glow">PICKLE CORP</h2>
                  
                  <div className="border-t border-b border-[rgba(59,130,246,0.3)] py-4 mb-6 text-xs sm:text-sm grid grid-cols-2 gap-y-4">
                    <div className="col-span-2 mb-1 font-bold text-[#60A5FA]">FOUNDERS</div>
                    <div>AZAN <span className="text-white/40 block text-[10px] mt-1">50%</span></div>
                    <div>THANVI <span className="text-white/40 block text-[10px] mt-1">50%</span></div>
                    
                    <div className="col-span-2 my-1 border-t border-[rgba(59,130,246,0.15)]"></div>
                    
                    <div>BUSINESS <span className="text-white/40 block text-[10px] mt-1">UNKNOWN</span></div>
                    <div>REVENUE <span className="text-white/40 block text-[10px] mt-1">₹0</span></div>
                    <div>EMPLOYEES <span className="text-white/40 block text-[10px] mt-1">2</span></div>
                    <div>FUNDING <span className="text-white/40 block text-[10px] mt-1">PERSONAL POCKETS</span></div>
                    <div>STATUS <span className="text-[#3B82F6] block text-[10px] mt-1 font-bold">SOMEHOW ACTIVE</span></div>
                  </div>

                  <div className="bg-[rgba(59,130,246,0.05)] p-4 rounded border border-[rgba(59,130,246,0.2)] text-[10px] sm:text-xs">
                    <p className="font-bold mb-2 text-[#60A5FA]">BOARD MEETING SCHEDULED</p>
                    <p className="text-white/50 mb-1">NEXT MEETING:</p>
                    <p className="mb-4 text-white">WHEN THANVI HAS 15 MINUTES</p>
                    <p className="text-white/50 mb-1">AGENDA:</p>
                    <p className="text-[#3B82F6] font-bold">FIGURE OUT WHAT THE HELL WE'RE BUILDING.</p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
