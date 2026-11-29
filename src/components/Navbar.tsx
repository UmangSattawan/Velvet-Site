import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {Download, Menu, X} from 'lucide-react';
import {VELVET_ASSETS, VELVET_LINKS} from '../data/velvetData';
import {ResilientImage} from './ResilientImage';

const NAV_ITEMS = [
  {label: 'Interface', href: '#interface'},
  {label: 'Features', href: '#features'},
  {label: 'Architecture', href: '#architecture'},
  {label: 'Download', href: '#download'},
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#050507]/80 backdrop-blur-xl border-b border-white/[0.08]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Clean single-line brand lockup */}
        <a
          href="#top"
          className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 group focus-visible:rounded-lg"
        >
          <span className="w-8 h-8 rounded-[9px] overflow-hidden border border-white/15 shrink-0 block shadow-sm">
            <ResilientImage
              src={VELVET_ASSETS.logo}
              fallbackSrc={VELVET_ASSETS.logoFallback}
              alt="Velvet app icon"
              className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
            />
          </span>
          <span className="text-[17px] font-semibold tracking-[-0.02em] text-white">
            Velvet
          </span>
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-[14px] text-[#a7a7b3]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-white transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-white/80 hover:after:w-full after:transition-all after:duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={VELVET_LINKS.downloadLatest}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#050507] text-[13px] font-semibold tracking-[-0.01em] whitespace-nowrap shrink-0 hover:bg-[#ececf0] active:scale-[0.98] transition-all duration-150"
          >
            <Download className="w-3.5 h-3.5" strokeWidth={2.2} />
            <span>Download APK</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/10 bg-white/[0.04] text-white hover:bg-white/[0.08] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{opacity: 0, y: -8}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -8}}
            transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
            className="md:hidden border-b border-white/[0.08] bg-[#08080c]/95 backdrop-blur-2xl"
          >
            <nav
              aria-label="Mobile navigation"
              className="max-w-[1200px] mx-auto px-5 py-5 flex flex-col gap-2"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 px-2 text-[16px] text-[#e4e4ea] hover:text-white border-b border-white/[0.06] last:border-b-0"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={VELVET_LINKS.downloadLatest}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-3 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white text-[#050507] text-[14px] font-semibold whitespace-nowrap"
              >
                <Download className="w-4 h-4" strokeWidth={2.2} />
                <span>Download Latest APK</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
