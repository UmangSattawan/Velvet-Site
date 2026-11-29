import {useEffect, useRef, useState} from 'react';
import {motion} from 'motion/react';
import {Pause, Play} from 'lucide-react';
import {VELVET_ASSETS} from '../data/velvetData';
import {ResilientImage} from './ResilientImage';

const WAVE_BARS = [
  0.28, 0.54, 0.82, 0.44, 0.96, 0.68, 0.36, 0.78, 0.92, 0.52, 0.66, 0.88,
  0.42, 0.74, 0.98, 0.6, 0.34, 0.84, 0.5, 0.72, 0.4, 0.62, 0.86, 0.32,
];

export function CapabilitiesBento() {
  const [glassIntensity, setGlassIntensity] = useState<'refractive' | 'obsidian'>(
    'refractive'
  );
  const [wavePlaying, setWavePlaying] = useState(true);
  const [phase, setPhase] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!wavePlaying) {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      return;
    }

    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setPhase((prev) => (prev + dt * 2.4) % (Math.PI * 2));
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [wavePlaying]);

  return (
    <section
      id="features"
      className="relative py-24 sm:py-32 border-t border-white/[0.07]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-[13px] text-[#a0a0ad] mb-3">
            Craft & Engineering · Built for Daily Listening
          </p>
          <h2
            className="leading-[1.06] tracking-[-0.03em] text-white font-semibold"
            style={{fontSize: 'clamp(2rem, 4vw, 3.25rem)'}}
          >
            Engineered natively for{' '}
            <span
              className="font-normal italic editorial-sheen"
              style={{fontFamily: 'var(--font-display)'}}
            >
              uninterrupted sound.
            </span>
          </h2>
        </div>

        {/* Asymmetric 3-Column Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Card 1 (Marquee, col-span-2): Liquid Glass Surface Craft with Generated Studio Photo */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-60px'}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-2 relative min-h-[360px] sm:min-h-[400px] rounded-2xl overflow-hidden border border-white/[0.09] bg-[#0c0c10] flex flex-col justify-between p-6 sm:p-8"
          >
            <ResilientImage
              src={VELVET_ASSETS.liquidBackdrop}
              alt="Sculpted smoked liquid glass waves over matte black anodized metal"
              className={`absolute inset-0 w-full h-full object-cover transition-transform duration-500 ${
                glassIntensity === 'refractive'
                  ? 'scale-105 opacity-75'
                  : 'scale-100 opacity-45'
              }`}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/70 to-[#050507]/30"
            />

            {/* Top Interactive Optics Switch */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
              <span className="text-[12px] font-mono tabular-nums text-[#d9ae73]">
                01. Liquid Glass Optics
              </span>

              <div className="inline-flex items-center p-1 rounded-full bg-black/60 backdrop-blur-md border border-white/12">
                <button
                  type="button"
                  onClick={() => setGlassIntensity('refractive')}
                  className={`px-3 py-1.5 rounded-full text-[12px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    glassIntensity === 'refractive'
                      ? 'bg-white text-[#050507]'
                      : 'text-[#bdbdc9] hover:text-white'
                  }`}
                >
                  Refractive Glass
                </button>
                <button
                  type="button"
                  onClick={() => setGlassIntensity('obsidian')}
                  className={`px-3 py-1.5 rounded-full text-[12px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    glassIntensity === 'obsidian'
                      ? 'bg-white text-[#050507]'
                      : 'text-[#bdbdc9] hover:text-white'
                  }`}
                >
                  True OLED
                </button>
              </div>
            </div>

            {/* Bottom Measured Copy Over Scrim */}
            <div
              className={`relative z-10 mt-16 max-w-xl rounded-xl p-5 transition-all duration-200 ${
                glassIntensity === 'refractive'
                  ? 'liquid-glass'
                  : 'bg-[#08080b]/85 border border-white/[0.08]'
              }`}
            >
              <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-white">
                Refractive floating chrome over pure obsidian.
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.6] text-[#c7c7d2]">
                Powered by Jetpack Compose and AndroidLiquidGlass Backdrop,
                floating docks and mini-players refract album art smoothly at
                120Hz without draining OLED displays.
              </p>
            </div>
          </motion.div>

          {/* Card 2: Background Media3 Engine */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-60px'}}
            transition={{duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1]}}
            className="rounded-2xl border border-white/[0.08] bg-[#0c0c10] p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <p className="text-[12px] font-mono tabular-nums text-[#d9ae73]">
                02. Media3 Engine
              </p>
              <h3 className="mt-4 text-[22px] font-semibold tracking-[-0.02em] text-white">
                Gapless background playback that stays alive.
              </h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#a5a5b2]">
                Built on AndroidX Media3 ExoPlayer and MediaSessionService.
                Queues survive app restarts via Room persistence, with full
                lock-screen and OEM Dynamic Island controls.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/[0.07] space-y-2 text-[13px] text-[#c8c8d4]">
              <div className="flex items-center justify-between">
                <span className="text-[#8c8c99]">Playback Core</span>
                <span className="font-mono text-white">Media3 ExoPlayer</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#8c8c99]">Queue Storage</span>
                <span className="font-mono text-white">Room SQLite</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#8c8c99]">System Surfaces</span>
                <span className="font-mono text-white">Lock & Media Pill</span>
              </div>
            </div>
          </motion.div>

          {/* Card 3: YouTube Premium Audio & Encrypted Auth */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-60px'}}
            transition={{duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
            className="rounded-2xl border border-white/[0.08] bg-[#0c0c10] p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <p className="text-[12px] font-mono tabular-nums text-[#d9ae73]">
                03. Premium Audio & Privacy
              </p>
              <h3 className="mt-4 text-[22px] font-semibold tracking-[-0.02em] text-white">
                Automatic 256 kbps+ bitrate unlock.
              </h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#a5a5b2]">
                Sign in securely to sync Liked Music and playlists. Velvet
                automatically detects YouTube Premium membership to stream high
                bitrate audio, storing credentials inside an Android Keystore
                AES-GCM SessionVault.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/[0.07] space-y-2 text-[13px] text-[#c8c8d4]">
              <div className="flex items-center justify-between">
                <span className="text-[#8c8c99]">Stream Quality</span>
                <span className="font-mono tabular-nums text-[#d9ae73]">
                  256 kbps+ AAC/Opus
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#8c8c99]">Session Vault</span>
                <span className="font-mono text-white">AES-GCM Keystore</span>
              </div>
            </div>
          </motion.div>

          {/* Card 4 (col-span-2): Interactive Acoustic Motion & Lyrics Stage */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-60px'}}
            transition={{duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-2 rounded-2xl border border-white/[0.08] bg-[#0c0c10] p-6 sm:p-8 flex flex-col justify-between"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="max-w-lg">
                <p className="text-[12px] font-mono tabular-nums text-[#d9ae73]">
                  04. Synced Lyrics & Instant Search
                </p>
                <h3 className="mt-3 text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-white">
                  Instant autocomplete, unified catalog, and line-synced lyrics.
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.65] text-[#a5a5b2]">
                  Search across Top Results, Songs, Artists, Albums, and
                  Playlists with live InnerTubeX suggestions—then open the Now
                  Playing stage for synchronized lyrics and track audio specs.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setWavePlaying((prev) => !prev)}
                aria-label={
                  wavePlaying
                    ? 'Pause acoustic waveform animation'
                    : 'Play acoustic waveform animation'
                }
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/12 bg-white/[0.04] hover:bg-white/[0.09] text-[13px] font-medium text-white whitespace-nowrap shrink-0 self-start transition-colors cursor-pointer"
              >
                {wavePlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>Pause Wave</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>Play Wave</span>
                  </>
                )}
              </button>
            </div>

            {/* Interactive Silky Harmonic Spectrum Stage */}
            <div
              aria-hidden="true"
              className="mt-8 h-28 sm:h-32 rounded-xl bg-[#07070a] border border-white/[0.06] px-5 sm:px-8 flex items-center justify-between gap-1.5 sm:gap-2 overflow-hidden"
            >
              {WAVE_BARS.map((base, idx) => {
                const wave = Math.sin(phase + idx * 0.45) * 0.32;
                const scaleY = Math.max(0.18, Math.min(1, base + (wavePlaying ? wave : 0)));
                const isAccent = idx >= 9 && idx <= 14;
                return (
                  <span
                    key={idx}
                    style={{
                      transform: `scaleY(${scaleY})`,
                      willChange: 'transform',
                    }}
                    className={`w-full max-w-[10px] h-20 rounded-full origin-center transition-colors duration-300 ${
                      isAccent
                        ? 'bg-gradient-to-t from-[#b6884c] via-[#d9ae73] to-[#f8ebd7]'
                        : 'bg-gradient-to-t from-white/15 via-white/45 to-white/80'
                    }`}
                  />
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
