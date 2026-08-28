import { motion } from 'framer-motion';

export default function Screen4Agreement({ onNext }: { onNext: () => void }) {
  const articles = [
    "Both parties currently have absolutely no idea what company they are starting.",
    "Thanvi gets major influence over what business we build.",
    "Azan handles the heavy lifting — building, research, coding, testing, operations, and whatever else becomes necessary.",
    "Bad ideas may be rejected without mercy.",
    "Initial proposed ownership: 50 / 50.",
    "Both parties reserve the right to question why they agreed to this."
  ];

  return (
    <motion.div
      key="agreement"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="w-full flex flex-col items-center justify-center max-w-2xl mx-auto"
    >
      <div className="glass-panel w-full p-8 md:p-12 text-left relative overflow-hidden">
        {/* Fake watermark/seal */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-9xl text-white/[0.02] font-serif pointer-events-none rotate-12">
          CLASSIFIED
        </div>

        <h2 className="text-xl font-mono text-center tracking-widest mb-10 border-b border-white/10 pb-4">
          THE EXTREMELY SERIOUS AGREEMENT&trade;
        </h2>
        
        <div className="space-y-6 font-mono text-xs md:text-sm text-white/70">
          {articles.map((text, i) => (
            <div key={i} className="flex gap-4">
              <span className="text-white/40 shrink-0">ARTICLE 0{i + 1}</span>
              <p>{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center text-[10px] text-white/30 italic">
          "I have made a questionable decision."
        </div>
      </div>

      <button 
        onClick={onNext}
        className="mt-8 px-8 py-3 bg-white text-black font-medium rounded-md hover:bg-gray-200 transition-colors tracking-wide text-sm"
      >
        [ CONTINUE ]
      </button>
    </motion.div>
  );
}
