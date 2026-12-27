import { useEffect, useRef, useState } from "react";

import { courseVideoContent, type Course } from "@/lib/site-content";
import { getYouTubeVideo } from "@/lib/youtube";

function ThumbnailImage({
  sources,
  alt,
  onExhausted,
}: {
  sources: string[];
  alt: string;
  onExhausted: () => void;
}) {
  const [attempt, setAttempt] = useState(0);
  const ref = useRef<HTMLImageElement>(null);
  const src = sources[attempt];

  const next = () => {
    if (attempt + 1 < sources.length) setAttempt(attempt + 1);
    else onExhausted();
  };

  useEffect(() => {
    const image = ref.current;
    if (image?.complete && (image.naturalWidth === 0 || image.naturalWidth <= 120)) {
      if (attempt + 1 < sources.length) setAttempt(attempt + 1);
      else onExhausted();
    }
    // Check images that finished loading before hydration.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attempt, src]);

  return (
    <img
      ref={ref}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={next}
      onLoad={(event) => {
        if (event.currentTarget.naturalWidth <= 120) next();
      }}
      className={`absolute inset-0 block size-full object-center ${
        src?.endsWith("/hqdefault.jpg") ? "object-contain" : "object-cover"
      }`}
    />
  );
}

export function CourseThumbnail({
  course,
  index = 0,
  alt,
}: {
  course: Course;
  index?: number;
  alt?: string;
}) {
  const videos = [
    getYouTubeVideo(course),
    ...(course.additionalVideos ?? []).map((item) =>
      getYouTubeVideo({
        title: item.title,
        description: "",
        level: "",
        lessons: "",
        youtubeUrl: item.youtubeUrl,
      }),
    ),
  ];
  const sources = [
    ...new Set(
      videos.flatMap((video) =>
        video?.thumbnailUrl ? [video.thumbnailUrl, ...(video.thumbnailFallbacks ?? [])] : [],
      ),
    ),
  ];
  const key = sources.join("|");
  const [failedKey, setFailedKey] = useState<string | null>(null);

  if (sources.length > 0 && failedKey !== key) {
    return (
      <ThumbnailImage
        key={key}
        sources={sources}
        alt={alt ?? `${course.title} ${courseVideoContent.thumbnail}`}
        onExhausted={() => setFailedKey(key)}
      />
    );
  }

  return (
    <div className="bg-cover-gradient absolute inset-0 flex size-full flex-col justify-between overflow-hidden p-3 text-left text-primary-foreground sm:p-5">
      <p className="text-xs font-semibold tracking-[0.18em] uppercase opacity-80">
        {courseVideoContent.course} {String(index + 1).padStart(2, "0")}
      </p>
      <p className="line-clamp-2 pr-10 font-display text-base leading-tight font-medium text-balance sm:text-2xl">
        {course.title}
      </p>
    </div>
  );
}
