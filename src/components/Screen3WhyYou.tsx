import { motion } from 'framer-motion';

export default function Screen3WhyYou({ onNext }: { onNext: () => void }) {
  return (
    <motion.div
      key="why_you"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="w-full flex flex-col items-center justify-center text-center max-w-2xl mx-auto py-12"
    >
      <h2 className="text-2xl font-semibold tracking-widest text-glow mb-12 uppercase">Why You?</h2>
      
      <div className="space-y-8 text-white/80 font-serif text-lg md:text-xl leading-relaxed">
        <p>
          Because you're one of the few people I know who I can actually argue with about an idea without getting a completely useless answer.
        </p>
        <p>
          You're smart enough to challenge me instead of just agreeing with everything I say.
        </p>
        <p>
          And honestly, if we're going to build something, I want someone who can tell me when I'm being an idiot.
        </p>
      </div>

      <div className="mt-16 mb-12">
        <p className="font-mono text-sm text-subtle tracking-wide">
          Basically, I need someone who can keep up.
        </p>
      </div>

      <button 
        onClick={onNext}
        className="px-8 py-3 border border-white/20 rounded-md hover:bg-white/10 hover:border-white/40 transition-all text-foreground tracking-widest text-sm uppercase"
      >
        [ FAIR ENOUGH &rarr; ]
      </button>
    </motion.div>
  );
}
