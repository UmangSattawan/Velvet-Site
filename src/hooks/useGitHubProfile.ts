import {useEffect, useState} from 'react';
import {VELVET_CREATOR} from '../data/velvetData';

export interface GitHubCreatorProfile {
  username: string;
  name: string;
  handle: string;
  location: string;
  bio: string;
  profileUrl: string;
  avatar: string;
  avatarFallback: string;
}

const INITIAL_PROFILE: GitHubCreatorProfile = {
  username: VELVET_CREATOR.username,
  name: VELVET_CREATOR.name,
  handle: VELVET_CREATOR.handle,
  location: VELVET_CREATOR.location,
  bio: VELVET_CREATOR.bio,
  profileUrl: VELVET_CREATOR.profileUrl,
  avatar: VELVET_CREATOR.avatar,
  avatarFallback: VELVET_CREATOR.avatarFallback,
};

interface GitHubUserResponse {
  login?: string;
  name?: string | null;
  bio?: string | null;
  location?: string | null;
  avatar_url?: string;
  html_url?: string;
}

export function useGitHubProfile(username: string = VELVET_CREATOR.username) {
  const [profile, setProfile] = useState<GitHubCreatorProfile>(INITIAL_PROFILE);

  useEffect(() => {
    const controller = new AbortController();

    async function syncGitHubProfile() {
      try {
        const res = await fetch(
          `https://api.github.com/users/${encodeURIComponent(username)}`,
          {
            signal: controller.signal,
            headers: {Accept: 'application/vnd.github+json'},
            cache: 'no-cache',
          }
        );

        if (!res.ok) return;
        const data = (await res.json()) as GitHubUserResponse;

        if (!data.avatar_url) return;

        const sep = data.avatar_url.includes('?') ? '&' : '?';
        const liveHdAvatar = `${data.avatar_url}${sep}s=460`;

        setProfile((prev) => ({
          ...prev,
          username: data.login || prev.username,
          handle: data.login ? `@${data.login}` : prev.handle,
          name: data.name?.trim() || prev.name,
          bio: data.bio?.trim() || prev.bio,
          location: data.location?.trim() || prev.location,
          profileUrl: data.html_url || prev.profileUrl,
          avatar: liveHdAvatar,
          avatarFallback: `https://github.com/${encodeURIComponent(username)}.png?size=460`,
        }));
      } catch {
        // Keep instant GitHub username live avatar fallback when offline or rate-limited
      }
    }

    syncGitHubProfile();
    return () => controller.abort();
  }, [username]);

  return profile;
}
