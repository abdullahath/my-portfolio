import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { PERSONAL_DETAILS, CONTACT_INFO } from '../data';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Simple active section detection
      const sections = ['hero', 'about', 'services', 'work', 'contact'];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'work', label: 'Featured Work' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: string) => {
    setIsOpen(false);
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
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-obsidian-950/80 border-b border-obsidian-800/60 py-4 backdrop-blur-md shadow-lg shadow-black/30'
          : 'bg-transparent py-6 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo / Initials */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => handleNavClick('hero')}
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded bg-obsidian-900 border border-glint-emerald/30 group">
            <div className="absolute inset-0 bg-glint-emerald/10 opacity-0 group-hover:opacity-100 rounded transition-opacity duration-300" />
            <span className="font-display font-bold text-glint-neon tracking-wider text-lg">AA</span>
          </div>
          <div>
            <h1 className="font-display font-semibold text-sm tracking-widest text-zinc-100 uppercase">
              {PERSONAL_DETAILS.name}
            </h1>
            <p className="font-mono text-[9px] tracking-wider text-glint-emerald uppercase font-medium">
              Creative Expert
            </p>
          </div>
        </motion.div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-8">
            {navItems.map((item, index) => (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`font-mono text-xs tracking-widest uppercase py-2 cursor-pointer transition-colors duration-200 relative ${
                    activeSection === item.id
                      ? 'text-glint-neon font-medium'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-glint-neon"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              </motion.li>
            ))}
          </ul>

          <motion.a
            href={CONTACT_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-2 px-4 py-2 font-mono text-xs tracking-widest uppercase rounded border border-glint-neon text-glint-neon hover:bg-glint-neon hover:text-obsidian-950 transition-all duration-300 shadow-[0_0_15px_rgba(0,255,102,0.1)] hover:shadow-[0_0_20px_rgba(0,255,102,0.3)] font-semibold"
          >
            WhatsApp
            <ArrowUpRight className="w-3.5 h-3.5" />
          </motion.a>
        </nav>

        {/* Mobile Menu Button */}
        <div className="flex items-center md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-zinc-300 hover:text-glint-neon focus:outline-none p-1.5 rounded border border-obsidian-800/80 bg-obsidian-900/60"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-b border-obsidian-800 bg-obsidian-900/95 backdrop-blur-lg overflow-hidden"
          >
            <div className="px-6 py-6 space-y-6">
              <ul className="space-y-4">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => handleNavClick(item.id)}
                      className={`block w-full text-left font-mono text-sm tracking-widest uppercase py-1 ${
                        activeSection === item.id ? 'text-glint-neon' : 'text-zinc-400'
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-obsidian-800 flex flex-col gap-3">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="font-mono text-xs text-zinc-400 hover:text-glint-neon transition-colors duration-200"
                >
                  {CONTACT_INFO.email}
                </a>
                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-2.5 font-mono text-xs tracking-widest uppercase rounded bg-glint-neon text-obsidian-950 font-semibold text-center"
                >
                  Connect on WhatsApp
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
