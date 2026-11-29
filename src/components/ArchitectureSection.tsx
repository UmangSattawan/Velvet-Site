import {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ARCHITECTURE_MODULES, type ArchitectureModule} from '../data/velvetData';

type FilterTab = 'all' | ArchitectureModule['category'];

const FILTER_TABS: {id: FilterTab; label: string}[] = [
  {id: 'all', label: 'All Modules'},
  {id: 'features', label: 'UI & Features'},
  {id: 'core', label: 'Core & Security'},
  {id: 'playback', label: 'Playback & Provider'},
];

export function ArchitectureSection() {
  const [filter, setFilter] = useState<FilterTab>('all');

  const visibleModules =
    filter === 'all'
      ? ARCHITECTURE_MODULES
      : ARCHITECTURE_MODULES.filter((mod) => mod.category === filter);

  return (
    <section
      id="architecture"
      className="relative py-24 sm:py-32 border-t border-white/[0.07]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="text-[13px] text-[#a0a0ad] mb-3">
              Clean Multi-Module MVVM · Kotlin & Jetpack Compose
            </p>
            <h2
              className="leading-[1.06] tracking-[-0.03em] text-white font-semibold"
              style={{fontSize: 'clamp(2rem, 4vw, 3.15rem)'}}
            >
              Modular by design,{' '}
              <span
                className="font-normal italic editorial-sheen"
                style={{fontFamily: 'var(--font-display)'}}
              >
                transparent in code.
              </span>
            </h2>
          </div>

          {/* Interactive Filter Segmented Control */}
          <div
            role="tablist"
            aria-label="Filter Velvet architecture modules"
            className="inline-flex items-center p-1 rounded-full bg-[#0e0e13] border border-white/[0.08] overflow-x-auto no-scrollbar max-w-full"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`relative px-3.5 py-2 rounded-full text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active ? 'text-[#050507]' : 'text-[#a5a5b2] hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="arch-filter-pill"
                      transition={{type: 'spring', stiffness: 420, damping: 32}}
                      className="absolute inset-0 rounded-full bg-white"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Hairline Editorial Module Directory */}
        <div className="border-t border-white/[0.09]">
          <AnimatePresence mode="popLayout">
            {visibleModules.map((mod) => (
              <motion.div
                key={mod.name}
                layout
                initial={{opacity: 0, y: 8}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -6}}
                transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
                className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 py-5 border-b border-white/[0.07] items-baseline hover:bg-white/[0.02] px-2 -mx-2 rounded-lg transition-colors"
              >
                <div className="md:col-span-3 font-mono text-[14px] font-medium text-white">
                  {mod.name}
                </div>
                <div className="md:col-span-2 text-[12px] text-[#d9ae73]">
                  {mod.layer}
                </div>
                <div className="md:col-span-7 text-[14px] sm:text-[15px] leading-[1.6] text-[#a7a7b4]">
                  {mod.responsibility}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Clean Stack Metadata Footer Line */}
        <p className="mt-8 text-[13px] text-[#858592] leading-relaxed">
          Stack: Kotlin 2.4 · Jetpack Compose Material 3 · Dagger Hilt · Ktor ·
          Coil 3 · AndroidX Media3 · Room · Coroutines & StateFlow
        </p>
      </div>
    </section>
  );
}
