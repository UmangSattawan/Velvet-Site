import {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {
  ArrowUpRight,
  ChevronDown,
  Download,
  Send,
  ShieldCheck,
} from 'lucide-react';
import {
  VELVET_ASSETS,
  VELVET_LINKS,
  VELVET_RELEASE,
  VELVET_RELEASES,
} from '../data/velvetData';
import type {GitHubCreatorProfile} from '../hooks/useGitHubProfile';
import {ResilientImage} from './ResilientImage';

const INSTALL_STEPS = [
  {
    step: '01',
    title: 'Choose & download your APK version',
    detail:
      'Tap v1.0.2 (Latest) or pick v1.0.1 / v1.0.0 below to download the signed APK directly.',
  },
  {
    step: '02',
    title: 'Allow unknown app installation',
    detail:
      'Open the downloaded file on Android 8.0 or newer and approve your browser to install packages if prompted.',
  },
  {
    step: '03',
    title: 'Sign in & stream cleanly',
    detail:
      'Optional Google sign-in syncs your YouTube Music library and activates automatic 256 kbps+ Premium audio.',
  },
];

interface DownloadSectionProps {
  creator: GitHubCreatorProfile;
}

export function DownloadSection({creator}: DownloadSectionProps) {
  const [guideOpen, setGuideOpen] = useState(false);

  return (
    <section
      id="download"
      className="relative py-24 sm:py-32 border-t border-white/[0.07]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={{opacity: 0, y: 24}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-80px'}}
          transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
          className="relative rounded-[32px] overflow-hidden border border-white/[0.1] bg-[#0c0c10] p-8 sm:p-12 lg:p-16"
        >
          {/* Ambient Champagne-Obsidian Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[280px] rounded-full bg-[#d9ae73]/14 blur-[110px]"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: App Icon + Headline + Separate Version Downloads */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-4 mb-7">
                <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-[20px] overflow-hidden border border-white/15 shadow-[0_20px_40px_-14px_rgba(0,0,0,0.9)] shrink-0">
                  <ResilientImage
                    src={VELVET_ASSETS.logo}
                    fallbackSrc={VELVET_ASSETS.logoFallback}
                    alt="Velvet Android app icon"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-[16px] font-semibold text-white">
                    Velvet for Android
                  </p>
                  <p className="mt-0.5 text-[13px] text-[#9b9ba8] font-mono tabular-nums">
                    {VELVET_RELEASE.version} · {VELVET_RELEASE.sizeLabel} ·{' '}
                    {VELVET_RELEASE.minAndroid}
                  </p>
                </div>
              </div>

              <h2
                className="leading-[1.04] tracking-[-0.03em] text-white font-semibold"
                style={{fontSize: 'clamp(2.1rem, 4.4vw, 3.6rem)'}}
              >
                Ready to listen in{' '}
                <span
                  className="font-normal italic editorial-sheen"
                  style={{fontFamily: 'var(--font-display)'}}
                >
                  pure Velvet?
                </span>
              </h2>

              <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.65] text-[#aeaeba] max-w-[52ch]">
                Grab the latest v1.0.2 build directly, or download an earlier
                version (v1.0.1 / v1.0.0) from the direct mirrors below.
              </p>

              {/* Primary CTA Row */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={VELVET_LINKS.downloadLatest}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-white text-[#050507] text-[15px] font-semibold tracking-[-0.01em] whitespace-nowrap shrink-0 hover:bg-[#efeff2] active:scale-[0.98] transition-all duration-150 shadow-[0_14px_38px_-10px_rgba(255,255,255,0.32)]"
                >
                  <Download className="w-4 h-4" strokeWidth={2.2} />
                  <span>Download Latest v1.0.2 APK</span>
                </a>

                <a
                  href={VELVET_LINKS.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-full border border-white/12 bg-white/[0.03] hover:bg-white/[0.08] text-[14px] font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150"
                >
                  <Send className="w-3.5 h-3.5 text-[#d9ae73]" />
                  <span>Telegram Updates</span>
                </a>

                <a
                  href={VELVET_LINKS.githubRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-3 text-[14px] text-[#a7a7b4] hover:text-white whitespace-nowrap transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

              {/* Separate Direct Version Download List (v1.0.2, v1.0.1, v1.0.0) */}
              <div className="mt-8 pt-7 border-t border-white/[0.08]">
                <p className="text-[12px] font-mono text-[#9b9ba8] mb-3.5">
                  All Direct APK Builds
                </p>
                <div className="space-y-2.5">
                  {VELVET_RELEASES.map((build) => (
                    <a
                      key={build.version}
                      href={build.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl px-4 py-3.5 border transition-all duration-150 ${
                        build.isLatest
                          ? 'border-[#d9ae73]/40 bg-[#d9ae73]/[0.06] hover:bg-[#d9ae73]/[0.11]'
                          : 'border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/15'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                          <span className="font-mono tabular-nums text-[14px] font-semibold text-white">
                            {build.version}
                          </span>
                          {build.isLatest && (
                            <span className="text-[12px] font-medium text-[#d9ae73]">
                              · Latest Recommended
                            </span>
                          )}
                          <span aria-hidden="true" className="text-white/20">
                            ·
                          </span>
                          <span className="text-[12px] text-[#8f8f9c]">
                            {build.source}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[13px] text-[#a5a5b2] truncate">
                          {build.note}
                        </p>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[12px] font-semibold whitespace-nowrap shrink-0 self-start sm:self-center transition-colors ${
                          build.isLatest
                            ? 'bg-white text-[#050507] group-hover:bg-[#efeff2]'
                            : 'border border-white/15 bg-white/[0.04] text-white group-hover:bg-white group-hover:text-[#050507]'
                        }`}
                      >
                        <Download className="w-3.5 h-3.5" strokeWidth={2.2} />
                        <span>Download {build.version}</span>
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Authentic v1.0.2 Release Notes & Verification */}
            <div className="lg:col-span-5 rounded-2xl border border-white/[0.08] bg-[#07070a]/90 p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/[0.07]">
                <span className="text-[14px] font-semibold text-white">
                  Latest Release · {VELVET_RELEASE.version}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[12px] text-[#d9ae73]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>GPL-3.0</span>
                </span>
              </div>

              <ul className="mt-5 space-y-3.5 text-[14px] leading-[1.6] text-[#b4b4c0]">
                {VELVET_RELEASE.highlights.map((note) => (
                  <li key={note} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-[#d9ae73] shrink-0"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-5 border-t border-white/[0.07]">
                <button
                  type="button"
                  onClick={() => setGuideOpen((prev) => !prev)}
                  aria-expanded={guideOpen}
                  className="w-full flex items-center justify-between text-left text-[13px] font-medium text-white hover:text-[#d9ae73] transition-colors cursor-pointer py-1"
                >
                  <span>How to install the APK on Android</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      guideOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {guideOpen && (
                    <motion.ol
                      initial={{opacity: 0, height: 0}}
                      animate={{opacity: 1, height: 'auto'}}
                      exit={{opacity: 0, height: 0}}
                      transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
                      className="overflow-hidden mt-4 space-y-3.5"
                    >
                      {INSTALL_STEPS.map((item) => (
                        <li
                          key={item.step}
                          className="grid grid-cols-[26px_1fr] gap-2.5 text-[13px]"
                        >
                          <span className="font-mono tabular-nums text-[#d9ae73]">
                            {item.step}
                          </span>
                          <div>
                            <p className="font-medium text-white">
                              {item.title}
                            </p>
                            <p className="mt-0.5 text-[#9898a5] leading-[1.55]">
                              {item.detail}
                            </p>
                          </div>
                        </li>
                      ))}
                    </motion.ol>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Creator Attribution Card with Auto-Synced Live GitHub Profile Photo */}
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-60px'}}
          transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
          className="mt-6 rounded-2xl border border-white/[0.08] bg-[#0c0c10] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4 sm:gap-5">
            <a
              href={creator.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full overflow-hidden border border-white/15 shrink-0 block ring-2 ring-white/[0.05] hover:ring-[#d9ae73]/50 transition-all"
            >
              <ResilientImage
                src={creator.avatar}
                fallbackSrc={creator.avatarFallback}
                alt={`${creator.name} (${creator.handle}) GitHub profile photo`}
                className="w-full h-full object-cover"
              />
            </a>

            <div>
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                <h3 className="text-[17px] font-semibold tracking-[-0.01em] text-white">
                  {creator.name}
                </h3>
                <span className="font-mono text-[13px] text-[#d9ae73]">
                  {creator.handle}
                </span>
                <span aria-hidden="true" className="text-white/20">
                  ·
                </span>
                <span className="text-[13px] text-[#8d8d9a]">
                  {creator.location}
                </span>
              </div>
              <p className="mt-1.5 text-[14px] leading-[1.55] text-[#a7a7b4] max-w-[58ch]">
                {creator.bio}
              </p>
            </div>
          </div>

          <a
            href={creator.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-white/12 bg-white/[0.04] hover:bg-white hover:text-[#050507] text-[13px] font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 self-start sm:self-center"
          >
            <span>GitHub Profile</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
