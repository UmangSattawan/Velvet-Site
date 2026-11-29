export interface VelvetScreen {
  id: 'now-playing' | 'home' | 'library' | 'settings';
  index: string;
  label: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
  imageFull: string;
  fallbackUrl: string;
  glowColor: string;
}

export interface ArchitectureModule {
  name: string;
  category: 'features' | 'core' | 'playback';
  layer: string;
  responsibility: string;
}

const RAW_GITHUB = {
  logo: 'https://raw.githubusercontent.com/UmangSattawan/Velvet-App/main/app/src/main/res/drawable/ic_velvet_logo.png',
  nowPlaying:
    'https://raw.githubusercontent.com/UmangSattawan/Velvet-App/main/screenshots/now_playing.jpg',
  home: 'https://raw.githubusercontent.com/UmangSattawan/Velvet-App/main/screenshots/home.jpg',
  library:
    'https://raw.githubusercontent.com/UmangSattawan/Velvet-App/main/screenshots/library.jpg',
  settings:
    'https://raw.githubusercontent.com/UmangSattawan/Velvet-App/main/screenshots/settings.jpg',
} as const;

export function wsrvProxy(rawUrl: string, width: number, quality = 82): string {
  const params = new URLSearchParams({
    url: rawUrl,
    w: String(width),
    output: 'webp',
    q: String(quality),
  });
  return `https://wsrv.nl/?${params.toString()}`;
}

export interface VelvetReleaseBuild {
  version: string;
  label: string;
  source: string;
  isLatest?: boolean;
  url: string;
  note: string;
}

export const VELVET_LINKS = {
  downloadLatest:
    'https://github.com/UmangSattawan/Velvet/releases/download/v1.0.2/Velvet_v1.0.2.apk',
  downloadV101: 'https://pixeldrain.dev/api/file/6JnpNSYo?download',
  downloadV100: 'https://pixeldrain.dev/api/file/AMYAHyyk?download',
  releasesPage: 'https://github.com/UmangSattawan/Velvet-app/releases/latest',
  githubRepo: 'https://github.com/UmangSattawan/Velvet-App',
  githubProfile: 'https://github.com/UmangSattawan',
  telegram: 'https://t.me/+HaMHRr8n1844NmY1',
  backdropLib: 'https://github.com/Kyant0/AndroidLiquidGlass',
} as const;

export const VELVET_RELEASES: VelvetReleaseBuild[] = [
  {
    version: 'v1.0.2',
    label: 'Velvet_v1.0.2.apk',
    source: 'GitHub Direct APK',
    isLatest: true,
    url: 'https://github.com/UmangSattawan/Velvet/releases/download/v1.0.2/Velvet_v1.0.2.apk',
    note: 'Latest stable build · Full codebase audit, UI fixes & smoother playback',
  },
  {
    version: 'v1.0.1',
    label: 'Velvet_v1.0.1.apk',
    source: 'Pixeldrain Direct',
    url: 'https://pixeldrain.dev/api/file/6JnpNSYo?download',
    note: 'Previous release · Liquid Glass refinements & library sync updates',
  },
  {
    version: 'v1.0.0',
    label: 'Velvet_v1.0.0.apk',
    source: 'Pixeldrain Direct',
    url: 'https://pixeldrain.dev/api/file/AMYAHyyk?download',
    note: 'Initial public release · Media3 core & monochrome Compose design',
  },
];

export const VELVET_CREATOR = {
  username: 'UmangSattawan',
  name: 'Umang',
  handle: '@UmangSattawan',
  location: 'Rajasthan, India',
  role: 'Independent Android & UI/UX Creator',
  bio: 'Student & UI/UX enthusiast building aesthetic Android apps. No fake hype — just pure ideas and clean design.',
  profileUrl: 'https://github.com/UmangSattawan',
  avatar: 'https://github.com/UmangSattawan.png?size=460',
  avatarFallback: 'https://avatars.githubusercontent.com/u/279457129?v=4&s=460',
} as const;

export const VELVET_ASSETS = {
  logo: wsrvProxy(RAW_GITHUB.logo, 192, 85),
  logoFallback: '/src/assets/velvet/ic_velvet_logo.png',
  liquidBackdrop: '/src/assets/images/velvet_liquid_glass_backdrop_1795918956733.jpg',
} as const;

export const VELVET_RELEASE = {
  version: 'v1.0.2',
  apkName: 'Velvet_v1.0.2.apk',
  sizeLabel: '21.3 MB',
  minAndroid: 'Android 8.0+ (API 26)',
  license: 'GPL-3.0 Open Source',
  highlights: [
    'Full codebase stability audit resolving core playback and UI edge cases.',
    'Refined refractive Liquid Glass chrome with zero-frame-drop scrolling.',
    'Improved Media3 queue persistence and background lock-screen handoff.',
  ],
} as const;

export const VELVET_SCREENS: VelvetScreen[] = [
  {
    id: 'now-playing',
    index: '01',
    label: 'Now Playing',
    title: 'Ambient Artwork Stage',
    subtitle: 'Full-bleed color extraction & synced lyrics',
    description:
      'Every track bathes the dark glass stage in its own subtle ambient warmth. Switch seamlessly between high-resolution cover art, line-synced lyrics, queue management, and stream quality inspection.',
    highlights: [
      'Dynamic artwork ambient bloom',
      'Line-synced & static lyrics view',
      'Gesture dismiss & instant queue sheet',
    ],
    image: wsrvProxy(RAW_GITHUB.nowPlaying, 680, 82),
    imageFull: wsrvProxy(RAW_GITHUB.nowPlaying, 1080, 86),
    fallbackUrl: '/src/assets/velvet/now_playing.jpg',
    glowColor: 'rgba(217, 174, 115, 0.28)',
  },
  {
    id: 'home',
    index: '02',
    label: 'Home',
    title: 'Curated Discovery Feed',
    subtitle: 'Mood filters, quick picks & floating chrome',
    description:
      'Pick up right where you left off with a distraction-free OLED feed. Mood chips, personalized carousels, and a translucent floating mini-player hover effortlessly over the bottom Liquid Glass dock.',
    highlights: [
      'Instant mood filtering & pull-to-refresh',
      'Refractive floating navigation bar',
      'Continue listening hero card',
    ],
    image: wsrvProxy(RAW_GITHUB.home, 680, 82),
    imageFull: wsrvProxy(RAW_GITHUB.home, 1080, 86),
    fallbackUrl: '/src/assets/velvet/home.jpg',
    glowColor: 'rgba(186, 152, 102, 0.24)',
  },
  {
    id: 'library',
    index: '03',
    label: 'Library',
    title: 'Synced Music Vault',
    subtitle: 'Liked songs, albums & listening history',
    description:
      'Sign in once with your Google account through an AES-GCM encrypted local vault to bring your entire YouTube Music library, saved playlists, and recently played catalog into pure dark monochrome.',
    highlights: [
      'Real-time YouTube Music library sync',
      'Hardware-backed AES-GCM session vault',
      'Clean scannable track typography',
    ],
    image: wsrvProxy(RAW_GITHUB.library, 680, 82),
    imageFull: wsrvProxy(RAW_GITHUB.library, 1080, 86),
    fallbackUrl: '/src/assets/velvet/library.jpg',
    glowColor: 'rgba(164, 174, 198, 0.2)',
  },
  {
    id: 'settings',
    index: '04',
    label: 'Settings',
    title: 'Account & Premium Audio',
    subtitle: 'Automatic 256 kbps+ stream detection',
    description:
      'Velvet automatically detects an active YouTube Premium membership to unlock high-bitrate 256 kbps+ audio streams without manual toggles, while keeping community release updates one tap away.',
    highlights: [
      'Automatic YouTube Premium detection',
      '256 kbps+ high-bitrate audio unlock',
      'Embedded live Now Playing card',
    ],
    image: wsrvProxy(RAW_GITHUB.settings, 680, 82),
    imageFull: wsrvProxy(RAW_GITHUB.settings, 1080, 86),
    fallbackUrl: '/src/assets/velvet/settings.jpg',
    glowColor: 'rgba(212, 168, 106, 0.22)',
  },
];

export const ARCHITECTURE_MODULES: ArchitectureModule[] = [
  {
    name: ':feature:player',
    category: 'features',
    layer: 'UI & Feature',
    responsibility: 'Now Playing ambient stage, queue sheet, track details, and line-synced lyrics.',
  },
  {
    name: ':feature:home',
    category: 'features',
    layer: 'UI & Feature',
    responsibility: 'Personalized home feed, mood filtering, quick picks, and recommendation rails.',
  },
  {
    name: ':feature:search',
    category: 'features',
    layer: 'UI & Feature',
    responsibility: 'Live YouTube Music autocomplete suggestions, unified results, and local history.',
  },
  {
    name: ':feature:library',
    category: 'features',
    layer: 'UI & Feature',
    responsibility: 'Signed-in collections, Liked Music, saved albums, and listening history.',
  },
  {
    name: ':feature:settings',
    category: 'features',
    layer: 'UI & Feature',
    responsibility: 'Account card, YouTube Premium bitrate verification, and community links.',
  },
  {
    name: ':core:designsystem',
    category: 'core',
    layer: 'Core & Security',
    responsibility: 'Monochrome Liquid Glass surfaces, optical typography, shapes, and motion tokens.',
  },
  {
    name: ':core:auth',
    category: 'core',
    layer: 'Core & Security',
    responsibility: 'Google sign-in WebView flow backed by Android Keystore AES-GCM SessionVault.',
  },
  {
    name: ':core:database',
    category: 'core',
    layer: 'Core & Security',
    responsibility: 'Room local database persisting playback queues and search history offline.',
  },
  {
    name: ':playback',
    category: 'playback',
    layer: 'Playback & Provider',
    responsibility: 'AndroidX Media3 MediaSessionService, gapless ExoPlayer, and Dynamic Island notifications.',
  },
  {
    name: ':provider:youtube',
    category: 'playback',
    layer: 'Playback & Provider',
    responsibility: 'InnerTubeX streaming client, catalog parsers, and adaptive audio stream resolution.',
  },
  {
    name: ':provider:botguard',
    category: 'playback',
    layer: 'Playback & Provider',
    responsibility: 'WebView-based proof-of-origin attestation ensuring uninterrupted stream handshakes.',
  },
];
