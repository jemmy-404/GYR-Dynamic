export interface ParsedVideoSource {
  kind: "youtube" | "direct";
  youtubeId: string | null;
  isShort: boolean;
  embedUrl: string | null;
  embedAutoplayUrl: string | null;
  thumbnailUrl: string | null;
  hdThumbnailUrl: string | null;
}

const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;

/**
 * Extracts a YouTube video ID and Short indicator from standard YouTube URLs.
 */
export function extractYouTubeInfo(
  rawUrl: string | null | undefined
): { id: string; isShort: boolean } | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  const host = parsed.hostname.replace(/^www\./, "").toLowerCase();
  const segments = parsed.pathname.split("/").filter(Boolean);

  let id: string | null = null;
  let isShort = false;

  if (host === "youtu.be") {
    id = segments[0] || null;
  } else if (
    host === "youtube.com" ||
    host === "m.youtube.com" ||
    host === "music.youtube.com" ||
    host === "youtube-nocookie.com"
  ) {
    if (segments[0] === "watch") {
      id = parsed.searchParams.get("v");
    } else if (segments[0] === "shorts") {
      id = segments[1] || null;
      isShort = true;
    } else if (
      segments[0] === "embed" ||
      segments[0] === "live" ||
      segments[0] === "v"
    ) {
      id = segments[1] || null;
    } else if (parsed.searchParams.get("v")) {
      id = parsed.searchParams.get("v");
    }
  }

  if (!id || !YOUTUBE_ID_REGEX.test(id)) {
    return null;
  }

  return { id, isShort };
}

/**
 * Resolves a portfolio/hero video URL into either a privacy-enhanced YouTube source or direct media file.
 */
export function parseVideoSource(
  videoUrl: string | null | undefined,
  customPosterUrl?: string | null
): ParsedVideoSource {
  const yt = extractYouTubeInfo(videoUrl);
  if (yt) {
    const baseEmbed = `https://www.youtube-nocookie.com/embed/${yt.id}`;
    const commonParams = "rel=0&modestbranding=1&playsinline=1";
    return {
      kind: "youtube",
      youtubeId: yt.id,
      isShort: yt.isShort,
      embedUrl: `${baseEmbed}?${commonParams}`,
      embedAutoplayUrl: `${baseEmbed}?autoplay=1&${commonParams}`,
      thumbnailUrl:
        customPosterUrl?.trim() ||
        `https://i.ytimg.com/vi/${yt.id}/hqdefault.jpg`,
      hdThumbnailUrl:
        customPosterUrl?.trim() ||
        `https://i.ytimg.com/vi/${yt.id}/maxresdefault.jpg`,
    };
  }

  return {
    kind: "direct",
    youtubeId: null,
    isShort: false,
    embedUrl: null,
    embedAutoplayUrl: null,
    thumbnailUrl: customPosterUrl?.trim() || null,
    hdThumbnailUrl: customPosterUrl?.trim() || null,
  };
}
