import { motion } from 'framer-motion';

export default function Screen5Message({ onNext }: { onNext: () => void }) {
  return (
    <motion.div
      key="message"
      initial={{ opacity: 0, filter: "blur(10px)" }}
      animate={{ opacity: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, filter: "blur(10px)" }}
      transition={{ duration: 0.8 }}
      className="w-full flex flex-col items-center justify-center text-center max-w-xl mx-auto py-12"
    >
      <h2 className="text-xs font-mono tracking-widest text-subtle mb-16 uppercase">
        OKAY, JOKES ASIDE.
      </h2>
      
      <div className="space-y-6 text-foreground font-sans text-lg md:text-xl font-light">
        <p>Thanks for saying yes.</p>
        
        <div className="py-4 space-y-2 text-white/60">
          <p>We don't have a company yet.</p>
          <p>We don't have a business idea yet.</p>
          <p>We have ₹0.</p>
        </div>

        <p>But we have a starting point.</p>
        
        <p>And whenever you have the time, we'll figure out what we're actually building.</p>
      </div>

      <button 
        onClick={onNext}
        className="mt-16 px-12 py-3 border border-white/20 rounded-md hover:bg-white/10 hover:border-white/40 transition-all text-foreground tracking-widest text-sm"
      >
        [ BEGIN ]
      </button>
    </motion.div>
  );
}
