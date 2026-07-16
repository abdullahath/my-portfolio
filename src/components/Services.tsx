import { motion } from 'motion/react';
import { Palette, Sparkles, Check } from 'lucide-react';
import { SERVICES } from '../data';

export default function Services() {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Palette':
        return <Palette className="w-6 h-6 text-glint-neon" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-glint-neon" />;
      default:
        return <Palette className="w-6 h-6 text-glint-neon" />;
    }
  };

  return (
    <section id="services" className="py-24 bg-obsidian-950 px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] rounded-full bg-glint-emerald/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-2 mb-3"
          >
            <span className="font-mono text-xs tracking-[0.2em] text-glint-neon uppercase font-bold">
              // Services
            </span>
          </motion.div>
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-black text-3xl sm:text-4xl text-zinc-100 tracking-tight uppercase italic"
          >
            MY CORE SERVICES
          </motion.h3>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-16 h-1 bg-glint-neon mx-auto mt-4 origin-center"
          />
        </div>

        {/* 2 Core Services Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative rounded-none bg-obsidian-900 border border-glint-neon/10 p-8 sm:p-10 hover:border-glint-neon/40 transition-all duration-500 shadow-xl shadow-black/40 group flex flex-col justify-between"
            >
              {/* Corner Glow Accent */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-glint-neon/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-tr" />

              <div>
                {/* Icon Circle */}
                <div className="w-12 h-12 rounded bg-obsidian-950 border border-obsidian-800/80 flex items-center justify-center mb-8 shadow-inner group-hover:border-glint-neon/30 transition-all duration-300">
                  {getIcon(service.iconName)}
                </div>

                {/* Title */}
                <h4 className="font-display font-bold text-xl sm:text-2xl text-zinc-100 mb-4 tracking-wide group-hover:text-glint-neon transition-colors duration-300">
                  {service.title}
                </h4>

                {/* Description */}
                <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-8 font-light">
                  {service.description}
                </p>
              </div>

              {/* Bullet Points */}
              <div className="border-t border-obsidian-800/80 pt-6 mt-6">
                <p className="font-mono text-[10px] tracking-widest text-glint-emerald uppercase mb-4 font-semibold">
                  What I Deliver
                </p>
                <ul className="space-y-3">
                  {service.bulletPoints.map((point, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="mt-1 flex-shrink-0 w-4 h-4 rounded-full bg-glint-neon/10 border border-glint-neon/20 flex items-center justify-center">
                        <Check className="w-2.5 h-2.5 text-glint-neon" />
                      </div>
                      <span className="font-sans text-xs sm:text-sm text-zinc-300 font-light">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Action Trigger underneath services */}
        <div className="text-center mt-16">
          <p className="font-mono text-xs text-zinc-500">
            Need custom requests?{' '}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-glint-neon hover:underline font-semibold"
            >
              Let's map out your exact needs.
            </a>
          </p>
        </div>

      </div>
    </section>
  );
}
