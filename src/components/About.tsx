import { motion } from 'motion/react';
import { Eye, ShieldCheck, Zap } from 'lucide-react';
import { ABOUT_ME_TEXT } from '../data';

export default function About() {
  const highlights = [
    {
      icon: Eye,
      title: 'Pixel-Perfect Vision',
      desc: 'Meticulous eye for lighting, contrast, and alignment down to the single pixel.',
    },
    {
      icon: ShieldCheck,
      title: 'Confidence & Trust',
      desc: 'Delivering world-class professional standards with clean source files.',
    },
    {
      icon: Zap,
      title: 'High-Impact Delivery',
      desc: 'Transforming complex ideas into stunning visual realities with speed and accuracy.',
    },
  ];

  return (
    <section id="about" className="py-24 bg-obsidian-900 px-6 border-y border-obsidian-800/40 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Big Typographical Statement & Section Title */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs tracking-[0.2em] text-glint-neon uppercase font-bold">
                  // Brief
                </span>
              </div>
              <h3 className="font-display font-black text-3xl sm:text-4xl text-zinc-100 tracking-tight leading-none uppercase italic">
                ABOUT ME
              </h3>
              <div className="w-12 h-1 bg-glint-neon mt-3" />
            </motion.div>

            {/* Giant Monospace Backdrop (Minimalist and very design-centric) */}
            <div className="mt-12 hidden lg:block select-none opacity-5">
              <span className="font-display font-black text-7xl xl:text-8xl tracking-tighter text-zinc-400 block uppercase leading-none">
                PHOTOSHOP
              </span>
              <span className="font-mono font-medium text-4xl xl:text-5xl text-glint-neon tracking-widest block mt-4 uppercase leading-none">
                EXPERT.
              </span>
            </div>
          </div>

          {/* Right Column: Confident Intro and Minimal Highlights */}
          <div className="lg:col-span-7 space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="space-y-6"
            >
              {/* Confident 3-sentence introduction */}
              <p className="text-zinc-200 text-lg sm:text-xl leading-relaxed font-sans font-light">
                {ABOUT_ME_TEXT}
              </p>
            </motion.div>

            {/* Minimal highlights - no fluff, pure focus on results */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-obsidian-800/80">
              {highlights.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className="p-4 rounded bg-obsidian-950/40 border border-glint-neon/10 hover:border-glint-neon/30 transition-all duration-300"
                  >
                    <div className="w-8 h-8 rounded bg-glint-emerald/10 border border-glint-emerald/20 flex items-center justify-center mb-3">
                      <Icon className="w-4 h-4 text-glint-neon" />
                    </div>
                    <h4 className="font-display font-semibold text-sm text-zinc-100 mb-1.5 uppercase tracking-wide">
                      {item.title}
                    </h4>
                    <p className="font-sans text-xs text-zinc-400 leading-relaxed font-light">
                      {item.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
