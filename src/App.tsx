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

  useEffect(() => {
    // Developer console message
    console.log("%cHey Thanvi.", "font-size: 16px; font-weight: bold; color: #fff;");
    console.log("%cYeah, you found the console. Congratulations.", "color: #ccc;");
    console.log("%cNow stop inspecting the website and go think of a business idea. 😂", "color: #3B82F6;");
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-4 sm:p-8 transition-colors duration-500">
      
      {/* Background ambient glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden flex items-center justify-center">
        <div className="absolute w-[1000px] h-[1000px] rounded-full blur-[120px] mix-blend-screen bg-[rgba(59,130,246,0.12)]" />
      </div>

      <main className="relative z-10 w-full max-w-4xl mx-auto flex-1 flex flex-col items-center justify-center min-h-[600px]">
        <AnimatePresence mode="wait">
          {currentScreen === 'boot' && (
            <Screen1Boot onComplete={() => setCurrentScreen('dashboard')} />
          )}
          {currentScreen === 'dashboard' && (
            <Screen2Dashboard onNext={() => setCurrentScreen('why_you')} />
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
