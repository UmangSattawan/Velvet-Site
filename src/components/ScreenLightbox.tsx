import {useEffect} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ChevronLeft, ChevronRight, X} from 'lucide-react';
import {VELVET_SCREENS, type VelvetScreen} from '../data/velvetData';
import {ResilientImage} from './ResilientImage';

interface ScreenLightboxProps {
  screenId: VelvetScreen['id'] | null;
  onClose: () => void;
  onNavigate: (id: VelvetScreen['id']) => void;
}

export function ScreenLightbox({
  screenId,
  onClose,
  onNavigate,
}: ScreenLightboxProps) {
  const currentIndex = screenId
    ? VELVET_SCREENS.findIndex((s) => s.id === screenId)
    : -1;
  const activeScreen = currentIndex >= 0 ? VELVET_SCREENS[currentIndex] : null;

  useEffect(() => {
    if (!activeScreen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const next = VELVET_SCREENS[(currentIndex + 1) % VELVET_SCREENS.length];
        onNavigate(next.id);
      } else if (e.key === 'ArrowLeft') {
        const prev =
          VELVET_SCREENS[
            (currentIndex - 1 + VELVET_SCREENS.length) % VELVET_SCREENS.length
          ];
        onNavigate(prev.id);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeScreen, currentIndex, onClose, onNavigate]);

  const goPrev = () => {
    if (currentIndex < 0) return;
    const prev =
      VELVET_SCREENS[
        (currentIndex - 1 + VELVET_SCREENS.length) % VELVET_SCREENS.length
      ];
    onNavigate(prev.id);
  };

  const goNext = () => {
    if (currentIndex < 0) return;
    const next = VELVET_SCREENS[(currentIndex + 1) % VELVET_SCREENS.length];
    onNavigate(next.id);
  };

  return (
    <AnimatePresence>
      {activeScreen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeScreen.label} fullscreen screenshot preview`}
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.2}}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[920px] grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-center"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close screenshot preview"
              className="fixed top-5 right-5 z-50 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Full-Resolution Phone Preview (Portrait or Landscape) */}
            <div
              className={`${
                activeScreen.orientation === 'landscape'
                  ? 'md:col-span-7'
                  : 'md:col-span-6'
              } flex items-center justify-center gap-3`}
            >
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous Velvet screenshot"
                className="w-11 h-11 rounded-full border border-white/12 bg-white/[0.04] hover:bg-white/[0.12] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <motion.div
                key={activeScreen.id}
                initial={{opacity: 0, scale: 0.96}}
                animate={{opacity: 1, scale: 1}}
                exit={{opacity: 0, scale: 0.96}}
                transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
                className={
                  activeScreen.orientation === 'landscape'
                    ? 'w-full max-w-[540px] aspect-[19.5/9] rounded-[28px] sm:rounded-[34px] p-2 device-frame'
                    : 'w-[240px] sm:w-[290px] max-h-[78vh] aspect-[9/19.5] rounded-[36px] p-2 device-frame'
                }
              >
                <div
                  className={`w-full h-full overflow-hidden bg-[#050507] ${
                    activeScreen.orientation === 'landscape'
                      ? 'rounded-[22px] sm:rounded-[26px]'
                      : 'rounded-[28px]'
                  }`}
                >
                  <ResilientImage
                    src={activeScreen.imageFull}
                    fallbackSrc={activeScreen.fallbackUrl}
                    alt={`Velvet ${activeScreen.label} full resolution screenshot`}
                    fetchPriority="high"
                    className={`w-full h-full object-cover ${
                      activeScreen.orientation === 'landscape'
                        ? 'object-center'
                        : 'object-top'
                    }`}
                  />
                </div>
              </motion.div>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next Velvet screenshot"
                className="w-11 h-11 rounded-full border border-white/12 bg-white/[0.04] hover:bg-white/[0.12] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Screen Details */}
            <div
              className={`${
                activeScreen.orientation === 'landscape'
                  ? 'md:col-span-5'
                  : 'md:col-span-6'
              } text-left`}
            >
              <p className="text-[12px] font-mono tabular-nums text-[#d9ae73]">
                {activeScreen.index} / 05 · {activeScreen.label}
              </p>
              <h3
                className="mt-2 text-[28px] sm:text-[34px] font-semibold tracking-[-0.02em] text-white leading-tight"
              >
                {activeScreen.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#b4b4c0]">
                {activeScreen.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {VELVET_SCREENS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className={`px-3.5 py-2 rounded-full text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      item.id === activeScreen.id
                        ? 'bg-white text-[#050507]'
                        : 'border border-white/12 text-[#b4b4c0] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
