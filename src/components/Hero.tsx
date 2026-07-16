import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowDown, Sliders, ArrowRight } from 'lucide-react';
import { PERSONAL_DETAILS, HEADLINE_OPTIONS, SUB_HEADLINE } from '../data';

export default function Hero() {
  const [activeHeadlineId, setActiveHeadlineId] = useState(HEADLINE_OPTIONS[0].id);

  const activeHeadline = HEADLINE_OPTIONS.find((h) => h.id === activeHeadlineId) || HEADLINE_OPTIONS[0];

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-32 pb-16 flex flex-col justify-center overflow-hidden bg-obsidian-950 px-6"
    >
      {/* Background glowing blurred circles for GLINT styling */}
      <div className="absolute top-1/4 left-1/4 w-[35vw] h-[35vw] rounded-full bg-glint-emerald/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[30vw] h-[30vw] rounded-full bg-glint-neon/5 blur-[150px] pointer-events-none" />

      {/* Abstract Design Grid Accent (Photoshop Grid representation) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f1d14_1px,transparent_1px),linear-gradient(to_bottom,#0f1d14_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Left Side: Bold Typography & CTAs */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          
          {/* Headline Option Selector Button (Premium agency touch) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-obsidian-900 border border-obsidian-800 self-start mb-8 shadow-inner"
          >
            <Sliders className="w-3.5 h-3.5 text-glint-neon" />
            <span className="font-mono text-[10px] tracking-widest text-zinc-400 uppercase">
              PREVIEW HEADLINES:
            </span>
            <div className="flex gap-1 bg-obsidian-950 p-0.5 rounded-full border border-obsidian-800">
              {HEADLINE_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  onClick={() => setActiveHeadlineId(option.id)}
                  className={`px-2.5 py-1 rounded-full font-mono text-[9px] tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                    activeHeadlineId === option.id
                      ? 'bg-glint-emerald text-obsidian-950 font-bold'
                      : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  {option.label.split(' ')[0]}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Subtitle Accent */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center gap-2.5 mb-4"
          >
            <div className="w-8 h-[1px] bg-glint-neon" />
            <span className="font-mono text-xs tracking-[0.2em] text-glint-neon uppercase font-bold">
              // {PERSONAL_DETAILS.role}
            </span>
          </motion.div>

          {/* The Punchy Headline */}
          <div className="h-[140px] sm:h-[180px] md:h-[200px] lg:h-[240px] flex items-center mb-6">
            <AnimatePresence mode="wait">
              <motion.h2
                key={activeHeadline.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="font-display font-black text-4xl sm:text-5xl md:text-6xl xl:text-7xl tracking-tighter text-zinc-100 leading-[0.95] uppercase italic"
              >
                {activeHeadline.text.split('. ').map((part, i, arr) => {
                  // If the part contains 'Realities' or 'Execution', highlight it with text-glint-neon
                  const isHighlight = part.includes('Realities') || part.includes('Execution') || part.includes('Pixel-Perfect');
                  return (
                    <span key={i} className="block">
                      {isHighlight ? (
                        <span className="text-glint-neon">{part}</span>
                      ) : (
                        part
                      )}
                      {i < arr.length - 1 ? '.' : ''}
                    </span>
                  );
                })}
              </motion.h2>
            </AnimatePresence>
          </div>

          {/* Supporting Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-xl mb-10 font-sans font-light"
          >
            <span className="text-zinc-200 font-normal">{SUB_HEADLINE.first}</span>{' '}
            {SUB_HEADLINE.second}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4"
          >
            <button
              onClick={() => handleScrollTo('work')}
              className="px-10 py-4 bg-glint-neon hover:bg-white text-black font-mono text-xs tracking-widest uppercase rounded-none font-bold transition-colors duration-300 flex items-center gap-2 group cursor-pointer"
            >
              View Work
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => handleScrollTo('contact')}
              className="px-10 py-4 bg-transparent border border-glint-neon/40 hover:bg-glint-neon/10 text-white font-mono text-xs tracking-widest uppercase rounded-none font-bold transition-colors duration-300 cursor-pointer"
            >
              Let's Connect
            </button>
          </motion.div>
        </div>

        {/* Right Side: High-impact Designer Portrait in Glint Styling */}
        <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="relative w-full max-w-[380px] aspect-square rounded-lg"
          >
            {/* Glowing Accent Border Lines */}
            <div className="absolute -top-3 -left-3 w-12 h-12 border-t-2 border-l-2 border-glint-neon" />
            <div className="absolute -bottom-3 -right-3 w-12 h-12 border-b-2 border-r-2 border-glint-neon" />
            
            {/* Rotating Outer Background Circle decoration */}
            <div className="absolute -inset-4 border border-obsidian-800/40 rounded-full pointer-events-none animate-[spin_20s_linear_infinite]" />
            <div className="absolute -inset-8 border border-glint-emerald/10 border-dashed rounded-full pointer-events-none animate-[spin_40s_linear_infinite]" />

            {/* Inner frame */}
            <div className="w-full h-full rounded bg-obsidian-900 border border-obsidian-800/80 p-2 overflow-hidden shadow-2xl shadow-black/80 group">
              <div className="w-full h-full rounded overflow-hidden relative">
                {/* Visual filter overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/80 via-transparent to-transparent z-10 opacity-60 transition-opacity duration-300 group-hover:opacity-40" />
                <div className="absolute inset-0 bg-glint-emerald/5 mix-blend-color z-10 pointer-events-none" />

                <img
                  src={PERSONAL_DETAILS.avatarUrl}
                  alt={PERSONAL_DETAILS.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Float badge: Experience status */}
            <div className="absolute -bottom-4 -left-4 bg-obsidian-900 border border-obsidian-800 rounded px-4 py-2.5 shadow-lg shadow-black/50 z-20 flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-glint-neon animate-pulse" />
              <div>
                <p className="font-mono text-[9px] tracking-widest text-zinc-500 uppercase leading-none mb-1">
                  AVAILABILITY
                </p>
                <p className="font-display font-semibold text-xs text-zinc-100 uppercase tracking-wider leading-none">
                  Open to Freelance
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Absolute Bottom Element: Scroll Indicator */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center z-10 pointer-events-none">
        <motion.button
          onClick={() => handleScrollTo('about')}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ repeat: Infinity, duration: 1.5, repeatType: 'reverse' }}
          className="flex flex-col items-center gap-1.5 cursor-pointer pointer-events-auto"
        >
          <span className="font-mono text-[9px] tracking-widest text-zinc-500 uppercase">
            Scroll Down
          </span>
          <ArrowDown className="w-4 h-4 text-glint-neon" />
        </motion.button>
      </div>
    </section>
  );
}
