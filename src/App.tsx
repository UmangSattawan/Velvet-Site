import {useState} from 'react';
import {MotionConfig} from 'motion/react';
import {Navbar} from './components/Navbar';
import {HeroSection} from './components/HeroSection';
import {ScreenShowcase} from './components/ScreenShowcase';
import {CapabilitiesBento} from './components/CapabilitiesBento';
import {ArchitectureSection} from './components/ArchitectureSection';
import {DownloadSection} from './components/DownloadSection';
import {Footer} from './components/Footer';
import {ScreenLightbox} from './components/ScreenLightbox';
import type {VelvetScreen} from './data/velvetData';
import {useGitHubProfile} from './hooks/useGitHubProfile';

export default function App() {
  const [activeScreenId, setActiveScreenId] =
    useState<VelvetScreen['id']>('now-playing');
  const [lightboxScreenId, setLightboxScreenId] = useState<
    VelvetScreen['id'] | null
  >(null);
  const creatorProfile = useGitHubProfile();

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050507] text-[#f4f4f6]">
        <Navbar />
        <main>
          <HeroSection
            activeScreenId={activeScreenId}
            onSelectScreen={setActiveScreenId}
            onInspectScreen={setLightboxScreenId}
          />
          <ScreenShowcase
            activeScreenId={activeScreenId}
            onSelectScreen={setActiveScreenId}
            onInspectScreen={setLightboxScreenId}
          />
          <CapabilitiesBento />
          <ArchitectureSection />
          <DownloadSection creator={creatorProfile} />
        </main>
        <Footer creator={creatorProfile} />
        <ScreenLightbox
          screenId={lightboxScreenId}
          onClose={() => setLightboxScreenId(null)}
          onNavigate={setLightboxScreenId}
        />
      </div>
    </MotionConfig>
  );
}
