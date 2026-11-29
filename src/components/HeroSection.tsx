import {type MouseEvent, useRef} from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {ArrowUpRight, Download, Expand} from 'lucide-react';
import {
  VELVET_LINKS,
  VELVET_RELEASE,
  VELVET_SCREENS,
  type VelvetScreen,
} from '../data/velvetData';
import {ResilientImage} from './ResilientImage';

interface HeroSectionProps {
  activeScreenId: VelvetScreen['id'];
  onSelectScreen: (id: VelvetScreen['id']) => void;
  onInspectScreen: (id: VelvetScreen['id']) => void;
}

export function HeroSection({
  activeScreenId,
  onSelectScreen,
  onInspectScreen,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const activeScreen =
    VELVET_SCREENS.find((s) => s.id === activeScreenId) ?? VELVET_SCREENS[0];

  // Scroll-linked subtle parallax depth for the focal device stage
  const {scrollYProgress} = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const deviceParallaxY = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const glowScale = useTransform(scrollYProgress, [0, 1], [1, 1.16]);

  // Pointer-tracked 3D optical tilt & specular glass reflection
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const smoothX = useSpring(pointerX, {stiffness: 180, damping: 24});
  const smoothY = useSpring(pointerY, {stiffness: 180, damping: 24});

  const rotateY = useTransform(smoothX, [0, 1], [-10, 10]);
  const rotateX = useTransform(smoothY, [0, 1], [8, -8]);
  const sheenX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const sheenY = useTransform(smoothY, [0, 1], ['0%', '100%']);
  const specularGlare = useMotionTemplate`radial-gradient(320px circle at ${sheenX} ${sheenY}, rgba(255,255,255,0.16), transparent 65%)`;

  const handleStageMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    pointerX.set(Math.min(1, Math.max(0, x)));
    pointerY.set(Math.min(1, Math.max(0, y)));
  };

  const handleStageLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative pt-24 pb-20 sm:pt-32 sm:pb-28 lg:pt-36 lg:pb-32 overflow-hidden"
    >
      {/* Subtle architectural hairlines & dynamic ambient artwork wash */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <motion.div
          style={{scale: glowScale}}
          animate={{backgroundColor: activeScreen.glowColor}}
          transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
          className="absolute top-12 right-[-10%] lg:right-[8%] w-[460px] h-[460px] sm:w-[620px] sm:h-[620px] rounded-full blur-[130px] opacity-80"
        />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-center">
          {/* Left Column: Expressive Editorial Typography + Primary Conversion */}
          <div className="lg:col-span-6 xl:col-span-6">
            <motion.div
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
              className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-[#a2a2ae] mb-6"
            >
              <span>YouTube Music for Android</span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <span className="font-mono tabular-nums text-[#d9ae73]">
                {VELVET_RELEASE.version}
              </span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <span>Open Source</span>
            </motion.div>

            <motion.h1
              initial={{opacity: 0, y: 20}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1]}}
              className="leading-[0.98] tracking-[-0.035em] text-white"
              style={{fontSize: 'clamp(2.85rem, 6.2vw, 5.25rem)'}}
            >
              <span className="block font-semibold">Pure sound.</span>
              <span
                className="block font-normal italic editorial-sheen mt-1 pr-2"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(3.35rem, 7.2vw, 6.1rem)',
                  letterSpacing: '-0.02em',
                }}
              >
                Liquid glass.
              </span>
            </motion.h1>

            <motion.p
              initial={{opacity: 0, y: 18}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1]}}
              className="mt-7 text-[16px] sm:text-[17px] leading-[1.65] text-[#b4b4c0] max-w-[49ch]"
            >
              An independent YouTube Music client crafted natively in Kotlin,
              Jetpack Compose, and Media3. True obsidian dark surfaces,
              refractive floating chrome, synced lyrics, and automatic 256 kbps+
              Premium audio.
            </motion.p>

            {/* Primary & Secondary Actions */}
            <motion.div
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.45, delay: 0.2, ease: [0.16, 1, 0.3, 1]}}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href={VELVET_LINKS.downloadLatest}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-[#050507] text-[15px] font-semibold tracking-[-0.01em] whitespace-nowrap shrink-0 hover:bg-[#efeff2] active:scale-[0.98] transition-all duration-150 shadow-[0_12px_36px_-10px_rgba(255,255,255,0.35)]"
              >
                <Download className="w-4 h-4" strokeWidth={2.2} />
                <span>Download Latest APK</span>
              </a>

              <a
                href={VELVET_LINKS.githubRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-5 py-3.5 rounded-full text-[15px] font-medium text-[#d8d8e2] hover:text-white border border-white/[0.12] hover:border-white/25 bg-white/[0.02] hover:bg-white/[0.05] whitespace-nowrap shrink-0 transition-all duration-150"
              >
                <span>View Source</span>
                <ArrowUpRight className="w-4 h-4 text-[#9898a3]" />
              </a>
            </motion.div>

            {/* Unboxed Tabular Technical Strip */}
            <motion.dl
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              transition={{duration: 0.5, delay: 0.28}}
              className="mt-12 pt-8 border-t border-white/[0.08] grid grid-cols-3 gap-6 max-w-[480px]"
            >
              <div>
                <dt className="text-[12px] text-[#8d8d99]">Audio Engine</dt>
                <dd className="mt-1.5 text-[15px] sm:text-[16px] font-medium font-mono tabular-nums text-white">
                  256 kbps+
                </dd>
              </div>
              <div>
                <dt className="text-[12px] text-[#8d8d99]">Native Build</dt>
                <dd className="mt-1.5 text-[15px] sm:text-[16px] font-medium font-mono tabular-nums text-white">
                  {VELVET_RELEASE.sizeLabel}
                </dd>
              </div>
              <div>
                <dt className="text-[12px] text-[#8d8d99]">Minimum OS</dt>
                <dd className="mt-1.5 text-[15px] sm:text-[16px] font-medium font-mono tabular-nums text-white">
                  API 26+
                </dd>
              </div>
            </motion.dl>
          </div>

          {/* Right Column: Interactive 3D Liquid Glass Phone Stage (Portrait & Landscape Morph) */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col items-center">
            <motion.div
              style={{y: deviceParallaxY, perspective: 1200}}
              onMouseMove={handleStageMove}
              onMouseLeave={handleStageLeave}
              className={`relative w-full flex flex-col items-center transition-all duration-300 ${
                activeScreen.orientation === 'landscape'
                  ? 'max-w-[560px]'
                  : 'max-w-[330px] sm:max-w-[356px]'
              }`}
            >
              {/* 3D Tilting Anodized Phone Frame */}
              <motion.div
                layout
                style={{
                  rotateX,
                  rotateY,
                  transformStyle: 'preserve-3d',
                }}
                initial={{opacity: 0, y: 28, scale: 0.96}}
                animate={{opacity: 1, y: 0, scale: 1}}
                transition={{
                  duration: 0.55,
                  ease: [0.16, 1, 0.3, 1],
                  layout: {type: 'spring', stiffness: 260, damping: 28},
                }}
                className={`relative w-full device-frame group ${
                  activeScreen.orientation === 'landscape'
                    ? 'aspect-[19.5/9] rounded-[36px] sm:rounded-[42px] p-[9px] sm:p-[11px] my-10 sm:my-14'
                    : 'aspect-[9/19.5] rounded-[46px] p-[11px]'
                }`}
              >
                {/* Side Hardware Buttons */}
                {activeScreen.orientation === 'landscape' ? (
                  <>
                    <span
                      aria-hidden="true"
                      className="absolute -top-[3px] left-[24%] h-[3px] w-14 rounded-t-full bg-white/15"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute -top-[3px] left-[38%] h-[3px] w-9 rounded-t-full bg-white/12"
                    />
                  </>
                ) : (
                  <>
                    <span
                      aria-hidden="true"
                      className="absolute -right-[3px] top-[24%] w-[3px] h-14 rounded-r-full bg-white/15"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute -right-[3px] top-[36%] w-[3px] h-9 rounded-r-full bg-white/12"
                    />
                  </>
                )}

                {/* Screen Viewport */}
                <div
                  className={`relative w-full h-full overflow-hidden bg-[#050507] ring-1 ring-white/10 ${
                    activeScreen.orientation === 'landscape'
                      ? 'rounded-[28px] sm:rounded-[32px]'
                      : 'rounded-[36px]'
                  }`}
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeScreen.id}
                      initial={{opacity: 0, scale: 1.03}}
                      animate={{opacity: 1, scale: 1}}
                      exit={{opacity: 0, scale: 0.98}}
                      transition={{duration: 0.28, ease: [0.16, 1, 0.3, 1]}}
                      className="w-full h-full"
                    >
                      <ResilientImage
                        src={activeScreen.image}
                        fallbackSrc={activeScreen.fallbackUrl}
                        alt={`Velvet ${activeScreen.label} screen`}
                        fetchPriority="high"
                        className={`w-full h-full object-cover select-none ${
                          activeScreen.orientation === 'landscape'
                            ? 'object-center'
                            : 'object-top'
                        }`}
                      />
                    </motion.div>
                  </AnimatePresence>

                  {/* Dynamic Optical Specular Reflection Layer */}
                  <motion.div
                    aria-hidden="true"
                    style={{background: specularGlare}}
                    className="pointer-events-none absolute inset-0"
                  />

                  {/* Click-to-Inspect Fullscreen Affordance */}
                  <button
                    type="button"
                    onClick={() => onInspectScreen(activeScreen.id)}
                    aria-label={`Inspect ${activeScreen.label} screenshot fullscreen`}
                    className="absolute top-3.5 right-3.5 w-10 h-10 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-white flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-150 hover:bg-black/80 cursor-pointer"
                  >
                    <Expand className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>

              {/* Interactive Screen Switcher Control (Liquid Glass Dock) */}
              <div
                role="tablist"
                aria-label="Preview Velvet app screens"
                className="mt-7 p-1.5 rounded-full liquid-glass flex items-center gap-1 max-w-full overflow-x-auto no-scrollbar"
              >
                {VELVET_SCREENS.map((screen) => {
                  const isActive = screen.id === activeScreen.id;
                  return (
                    <button
                      key={screen.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => onSelectScreen(screen.id)}
                      className={`relative px-3.5 sm:px-4 py-2 rounded-full text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                        isActive ? 'text-[#050507]' : 'text-[#b5b5c2] hover:text-white'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="hero-screen-indicator"
                          transition={{type: 'spring', stiffness: 420, damping: 32}}
                          className="absolute inset-0 rounded-full bg-white"
                        />
                      )}
                      <span className="relative z-10">{screen.label}</span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-3 text-[12px] text-[#858592] text-center">
                {activeScreen.subtitle} · Tap image to inspect full resolution
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
