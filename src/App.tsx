import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Screen1Boot from './components/Screen1Boot';
import Screen2Dashboard from './components/Screen2Dashboard';
import Screen3WhyYou from './components/Screen3WhyYou';
import Screen4Agreement from './components/Screen4Agreement';
import Screen5Message from './components/Screen5Message';
import Screen6Payoff from './components/Screen6Payoff';

export type ScreenState = 'boot' | 'dashboard' | 'why_you' | 'agreement' | 'message' | 'payoff';

function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenState>('boot');
  const [teslaMode, setTeslaMode] = useState(false);
  const [pickleInput, setPickleInput] = useState('');
  const [showPickleTerminal, setShowPickleTerminal] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Secret Keyboard command: typing "pickle"
      if (e.key.length === 1 && e.key.match(/[a-zA-Z]/)) {
        setPickleInput(prev => {
          const next = (prev + e.key.toLowerCase()).slice(-6);
          if (next === "pickle") {
            setShowPickleTerminal(true);
            setTimeout(() => setShowPickleTerminal(false), 5000);
            return '';
          }
          return next;
        });
      }
      
      // Hidden shortcut 'T' for brief diagnostic
      if (e.key === 'T' && e.shiftKey) {
        console.log("INVENTION PROTOCOL: Think. Build. Test. Repeat.");
        console.log("Tesla would probably approve.");
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    // Developer console message
    console.log("%cHey Thanvi.", "font-size: 16px; font-weight: bold; color: #fff;");
    console.log("%cYeah, you found the console. Congratulations.", "color: #ccc;");
    console.log("%cNow stop inspecting the website and go think of a business idea. 😂", "color: #ff9900;");
  }, []);

  return (
    <div className={`min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-4 sm:p-8 transition-colors duration-500 ${teslaMode ? 'shadow-[inset_0_0_150px_rgba(0,150,255,0.3)]' : ''}`}>
      
      {/* Background ambient glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden flex items-center justify-center">
        <div className={`absolute w-[800px] h-[800px] rounded-full blur-3xl mix-blend-screen transition-colors duration-1000 ${teslaMode ? 'bg-blue-500/[0.05]' : 'bg-white/[0.02]'}`} />
      </div>

      {teslaMode && (
        <div className="fixed inset-0 pointer-events-none z-50 animate-pulse-fast border-2 border-blue-500/20" />
      )}

      {showPickleTerminal && (
        <div className="fixed inset-0 z-50 bg-black/95 flex flex-col items-start justify-center p-8 font-mono text-green-400">
          <p>&gt; PICKLE PROTOCOL INITIALISING...</p>
          <p className="mt-4">&gt; Searching company archives...</p>
          <p className="mt-2">&gt; Founder memory recovered.</p>
          <p className="mt-4 text-white">&gt; Company name: PICKLE CORP</p>
          <p className="text-white">&gt; Business model: still missing</p>
          <p className="text-white">&gt; Revenue: still ₹0</p>
          <p className="text-white">&gt; Founders: still 2 idiots with ambition</p>
        </div>
      )}

      <main className="relative z-10 w-full max-w-4xl mx-auto flex-1 flex flex-col items-center justify-center min-h-[600px]">
        <AnimatePresence mode="wait">
          {currentScreen === 'boot' && (
            <Screen1Boot onComplete={() => setCurrentScreen('dashboard')} />
          )}
          {currentScreen === 'dashboard' && (
            <Screen2Dashboard 
              onNext={() => setCurrentScreen('why_you')} 
              onTeslaMode={() => {
                setTeslaMode(true);
                setTimeout(() => setTeslaMode(false), 3000);
              }}
              onPickleTerminal={() => {
                setShowPickleTerminal(true);
                setTimeout(() => setShowPickleTerminal(false), 5000);
              }}
            />
          )}
          {currentScreen === 'why_you' && (
            <Screen3WhyYou onNext={() => setCurrentScreen('agreement')} />
          )}
          {currentScreen === 'agreement' && (
            <Screen4Agreement onNext={() => setCurrentScreen('message')} />
          )}
          {currentScreen === 'message' && (
            <Screen5Message onNext={() => setCurrentScreen('payoff')} />
          )}
          {currentScreen === 'payoff' && (
            <Screen6Payoff />
          )}
        </AnimatePresence>
      </main>
      
      <footer className="fixed bottom-4 right-4 text-[10px] text-subtle font-mono tracking-wider opacity-50 hover:opacity-100 transition-opacity">
        <button className="cursor-default" title="This website contains traces of excessive ambition.">
          v0.1.0 — classified
        </button>
      </footer>
    </div>
  );
}

export default App;
