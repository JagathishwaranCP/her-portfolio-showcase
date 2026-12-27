import type { Course } from "./site-content";

export type YouTubeVideo = {
  watchUrl: string;
  thumbnailUrl?: string;
  thumbnailFallbacks?: string[];
};

const videoIdPattern = /^[A-Za-z0-9_-]{11}$/;
const playlistPattern = /^[A-Za-z0-9_-]+$/;

function video(id: string, playlist?: string | null): YouTubeVideo | undefined {
  if (!videoIdPattern.test(id)) return undefined;
  const params = new URLSearchParams({ v: id });
  if (playlist && playlistPattern.test(playlist)) params.set("list", playlist);
  return {
    watchUrl: `https://www.youtube.com/watch?${params.toString()}`,
    thumbnailUrl: `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`,
    thumbnailFallbacks: [
      `https://i.ytimg.com/vi/${id}/mqdefault.jpg`,
      `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    ],
  };
}

export function getYouTubeVideo(course: Course): YouTubeVideo | undefined {
  if (course.youtubeId) return video(course.youtubeId.trim());
  if (!course.youtubeUrl) return undefined;

  try {
    const url = new URL(course.youtubeUrl.trim());
    if (url.protocol !== "https:" && url.protocol !== "http:") return undefined;
    const host = url.hostname.toLowerCase().replace(/^www\./, "");
    const parts = url.pathname.split("/").filter(Boolean);
    const playlist = url.searchParams.get("list");

    if (host === "youtu.be") return video(parts[0] ?? "", playlist);
    if (
      !["youtube.com", "m.youtube.com", "music.youtube.com", "youtube-nocookie.com"].includes(host)
    ) {
      return undefined;
    }

    if (url.pathname === "/watch") return video(url.searchParams.get("v") ?? "", playlist);
    if (["embed", "shorts", "live"].includes(parts[0] ?? "")) {
      return video(parts[1] ?? "", playlist);
    }
    if (url.pathname === "/playlist" && playlist && playlistPattern.test(playlist)) {
      return {
        watchUrl: `https://www.youtube.com/playlist?${new URLSearchParams({
          list: playlist,
        }).toString()}`,
      };
    }
  } catch {
    return undefined;
  }
  return undefined;
}
