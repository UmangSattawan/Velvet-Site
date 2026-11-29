import {motion} from 'motion/react';
import {Check, Expand} from 'lucide-react';
import {VELVET_SCREENS, type VelvetScreen} from '../data/velvetData';
import {ResilientImage} from './ResilientImage';

interface ScreenShowcaseProps {
  activeScreenId: VelvetScreen['id'];
  onSelectScreen: (id: VelvetScreen['id']) => void;
  onInspectScreen: (id: VelvetScreen['id']) => void;
}

export function ScreenShowcase({
  activeScreenId,
  onSelectScreen,
  onInspectScreen,
}: ScreenShowcaseProps) {
  const activeScreen =
    VELVET_SCREENS.find((s) => s.id === activeScreenId) ?? VELVET_SCREENS[0];

  return (
    <section
      id="interface"
      className="relative py-24 sm:py-32 border-t border-white/[0.07]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-[13px] text-[#a0a0ad] mb-3">
              Interface Gallery · Four Native Surfaces
            </p>
            <h2
              className="leading-[1.06] tracking-[-0.03em] text-white font-semibold"
              style={{fontSize: 'clamp(2rem, 4vw, 3.25rem)'}}
            >
              Every screen sculpted in{' '}
              <span
                className="font-normal italic editorial-sheen"
                style={{fontFamily: 'var(--font-display)'}}
              >
                monochrome glass.
              </span>
            </h2>
          </div>

          <p className="text-[15px] leading-[1.6] text-[#9b9ba8] max-w-[42ch]">
            Select any surface to inspect its real Android UI layout, ambient
            artwork optics, and touch ergonomics across phone and desktop.
          </p>
        </div>

        {/* Interactive 4-Screen Photo UI Gallery (Horizontal swipe on Phone, 4-col Staggered Motion Stage on Desktop) */}
        <div className="flex lg:grid lg:grid-cols-4 gap-5 sm:gap-6 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 snap-x snap-mandatory no-scrollbar -mx-5 px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0">
          {VELVET_SCREENS.map((screen, idx) => {
            const isSelected = screen.id === activeScreen.id;
            return (
              <motion.article
                key={screen.id}
                initial={{opacity: 0, y: 24}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-60px'}}
                transition={{
                  duration: 0.48,
                  delay: idx * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onMouseEnter={() => onSelectScreen(screen.id)}
                className="snap-center shrink-0 w-[262px] sm:w-[285px] lg:w-auto flex flex-col"
              >
                <div
                  className={`relative rounded-[30px] p-2.5 transition-all duration-200 ${
                    isSelected
                      ? 'bg-[#17171f] ring-1 ring-[#d9ae73]/60 shadow-[0_28px_70px_-25px_rgba(217,174,115,0.22)] lg:-translate-y-2'
                      : 'bg-[#0e0e13] ring-1 ring-white/[0.08] hover:ring-white/20'
                  }`}
                >
                  {/* Real App Screenshot Container */}
                  <button
                    type="button"
                    onClick={() => {
                      onSelectScreen(screen.id);
                      onInspectScreen(screen.id);
                    }}
                    aria-label={`Open ${screen.label} full preview`}
                    className="relative block w-full aspect-[9/19.5] rounded-[22px] overflow-hidden bg-[#050507] group cursor-pointer focus-visible:outline-none"
                  >
                    <ResilientImage
                      src={screen.image}
                      fallbackSrc={screen.fallbackUrl}
                      alt={`Velvet ${screen.label} interface screenshot`}
                      className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                    <span className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-white flex items-center justify-center opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-150">
                      <Expand className="w-3.5 h-3.5" />
                    </span>
                  </button>
                </div>

                {/* Editorial Caption Below Each Phone */}
                <button
                  type="button"
                  onClick={() => onSelectScreen(screen.id)}
                  className="mt-4 text-left px-1 group cursor-pointer"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3
                      className={`text-[16px] font-semibold tracking-[-0.01em] transition-colors ${
                        isSelected ? 'text-white' : 'text-[#c9c9d4] group-hover:text-white'
                      }`}
                    >
                      {screen.index}. {screen.label}
                    </h3>
                  </div>
                  <p className="mt-1 text-[13px] leading-[1.5] text-[#8f8f9c]">
                    {screen.subtitle}
                  </p>
                </button>
              </motion.article>
            );
          })}
        </div>

        {/* Synchronized Craft Inspector Bar (Adjacent Proof & Detail) */}
        <motion.div
          key={activeScreen.id}
          initial={{opacity: 0, y: 10}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
          className="mt-10 lg:mt-12 rounded-2xl border border-white/[0.08] bg-[#0c0c10] p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className="lg:col-span-6">
              <p className="text-[12px] font-mono tabular-nums text-[#d9ae73] mb-2">
                {activeScreen.index} · {activeScreen.label}
              </p>
              <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-white">
                {activeScreen.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.65] text-[#abaab7]">
                {activeScreen.description}
              </p>
            </div>

            <div className="lg:col-span-4">
              <ul className="space-y-2.5">
                {activeScreen.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-[14px] text-[#dcdce5]"
                  >
                    <Check
                      className="w-4 h-4 text-[#d9ae73] shrink-0"
                      strokeWidth={2}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2 flex lg:justify-end">
              <button
                type="button"
                onClick={() => onInspectScreen(activeScreen.id)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white hover:text-[#050507] text-[13px] font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer"
              >
                <Expand className="w-3.5 h-3.5" />
                <span>Inspect UI</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
