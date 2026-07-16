import { ArrowUp } from 'lucide-react';
import { PERSONAL_DETAILS } from '../data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="bg-obsidian-950 border-t border-glint-neon/10 py-12 px-6 relative">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Side: Brand and short tag */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-2">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-glint-neon tracking-wider text-base">AA</span>
            <span className="font-mono text-xs text-glint-neon font-bold">//</span>
            <span className="font-display font-bold text-sm text-zinc-100 uppercase tracking-widest">
              {PERSONAL_DETAILS.name}
            </span>
          </div>
          <p className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
            Graphic Designer & Photoshop Expert
          </p>
        </div>

        {/* Center Side: Copyright */}
        <div className="text-center">
          <p className="font-mono text-[10px] tracking-widest text-zinc-600 uppercase">
            &copy; {currentYear} Abdullah Ather. All rights reserved.
          </p>
        </div>

        {/* Right Side: Back to top */}
        <div className="flex items-center gap-4">
          <button
            onClick={handleScrollToTop}
            className="w-10 h-10 rounded-none bg-obsidian-900 border border-glint-neon/10 hover:border-glint-neon flex items-center justify-center text-zinc-500 hover:text-glint-neon transition-all duration-300 group cursor-pointer"
            title="Scroll to Top"
          >
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

      </div>
    </footer>
  );
}
