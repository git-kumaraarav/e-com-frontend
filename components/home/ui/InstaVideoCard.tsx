"use client";

import { useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowUpRightFromSquare,
  faPause,
  faPlay,
  faVideo,
  faVolumeHigh,
  faVolumeXmark,
} from "@fortawesome/free-solid-svg-icons";
import { useViewportVideo } from "@/components/home/logic/useViewportVideo";
import {
  StaggerGrid,
  StaggerItem,
} from "@/components/home/ui/MotionPrimitives";
import type { InstagramPost } from "@/types/backend";

function InstaVideoCard({
  post,
  index,
}: {
  post: InstagramPost;
  index: number;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const { isPlaying, isMuted, shouldLoad, togglePlay, toggleMute } =
    useViewportVideo(videoRef);

  const isVideo = post.media_type === "VIDEO";
  const previewSrc = post.thumbnail_url || post.media_url;
  const shapedTopCorner =
    index % 3 === 1 ? "rounded-t-[2rem] rounded-b-2xl" : "rounded-2xl";

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden border border-border/80 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md ${shapedTopCorner}`}
    >
      <div className="relative aspect-square w-full overflow-hidden bg-muted">
        {isVideo ? (
          <>
            <video
              ref={videoRef}
              width={540}
              height={540}
              src={shouldLoad ? post.media_url : undefined}
              poster={shouldLoad ? post.thumbnail_url || undefined : undefined}
              muted={isMuted}
              loop
              playsInline
              preload="metadata"
              {...({ loading: "lazy" } as Record<string, unknown>)}
              aria-label={post.caption || "Instagram reel video"}
              className="h-full w-full object-cover"
            />
            <span className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
              <FontAwesomeIcon icon={faVideo} className="size-3" aria-hidden="true" />
              {isPlaying ? "Playing" : "Reel"}
            </span>
            <div className="absolute bottom-3 right-3 z-10 flex items-center gap-1.5 rounded-full bg-black/65 p-1 text-white backdrop-blur-sm">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause video" : "Play video"}
                className="inline-flex size-7 items-center justify-center rounded-full transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <FontAwesomeIcon
                  icon={isPlaying ? faPause : faPlay}
                  className="size-3"
                  aria-hidden="true"
                />
              </button>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute video" : "Mute video"}
                className="inline-flex size-7 items-center justify-center rounded-full transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <FontAwesomeIcon
                  icon={isMuted ? faVolumeXmark : faVolumeHigh}
                  className="size-3"
                  aria-hidden="true"
                />
              </button>
            </div>
          </>
        ) : (
          <a
            href={post.permalink}
            target="_blank"
            rel="noopener noreferrer"
            className="block h-full w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={previewSrc}
              alt={post.caption || "Instagram post"}
              width={540}
              height={540}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          </a>
        )}
      </div>

      <a
        href={post.permalink}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 items-start justify-between gap-3 p-3.5 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span className="line-clamp-2">
          {post.caption || "View post on Instagram"}
        </span>
        <FontAwesomeIcon
          icon={faArrowUpRightFromSquare}
          className="mt-0.5 size-3.5 shrink-0 opacity-70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </a>
    </article>
  );
}

export function InstaFeedGrid({ posts }: { posts: InstagramPost[] }) {
  return (
    <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post, index) => (
        <StaggerItem key={post.id}>
          <InstaVideoCard post={post} index={index} />
        </StaggerItem>
      ))}
    </StaggerGrid>
  );
}
