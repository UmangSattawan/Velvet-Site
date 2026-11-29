import {VELVET_ASSETS, VELVET_LINKS} from '../data/velvetData';
import type {GitHubCreatorProfile} from '../hooks/useGitHubProfile';
import {ResilientImage} from './ResilientImage';

interface FooterProps {
  creator: GitHubCreatorProfile;
}

export function Footer({creator}: FooterProps) {
  return (
    <footer className="border-t border-white/[0.07] py-12">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="w-7 h-7 rounded-[8px] overflow-hidden border border-white/12 shrink-0 block">
            <ResilientImage
              src={VELVET_ASSETS.logo}
              fallbackSrc={VELVET_ASSETS.logoFallback}
              alt="Velvet icon"
              className="w-full h-full object-cover"
            />
          </span>
          <span className="text-[14px] font-semibold text-white">Velvet</span>
          <span aria-hidden="true" className="text-white/20">
            ·
          </span>
          <span className="text-[13px] text-[#858592]">
            Pure sound. Liquid glass.
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px] text-[#9696a3]">
          <a
            href={VELVET_LINKS.downloadLatest}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Latest Release
          </a>
          <a
            href={VELVET_LINKS.githubRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Repository
          </a>
          <a
            href={VELVET_LINKS.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Telegram
          </a>
          <a
            href={creator.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#d4d4df] hover:text-white transition-colors"
          >
            <span className="w-6 h-6 rounded-full overflow-hidden border border-white/15 shrink-0 block">
              <ResilientImage
                src={creator.avatar}
                fallbackSrc={creator.avatarFallback}
                alt={`${creator.name} GitHub avatar`}
                className="w-full h-full object-cover"
              />
            </span>
            <span>{creator.handle}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
