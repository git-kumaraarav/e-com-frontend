"use client";

import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlay,
  faVolumeHigh,
  faVolumeXmark,
} from "@fortawesome/free-solid-svg-icons";

interface InstaVideoProps {
  src: string;
  poster?: string;
  label: string;
}

/**
 * Plays muted inline video only while at least 50% visible in the viewport,
 * pausing automatically when scrolled out of view, with Shorts-style controls.
 */
export function InstaVideo({ src, poster, label }: InstaVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [hasEnteredViewport, setHasEnteredViewport] = useState(false);
  const [isInPlaybackRange, setIsInPlaybackRange] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (typeof IntersectionObserver === "undefined") {
      video.src = src;
      video.preload = "metadata";
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setHasEnteredViewport(true);
          setIsInPlaybackRange(
            entry.isIntersecting && entry.intersectionRatio >= 0.5,
          );
        }
      },
      { threshold: [0, 0.5] },
    );

    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [src]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !hasEnteredViewport) return;

    if (isInPlaybackRange) {
      void video.play().catch(() => {
        // Ignore autoplay rejections from browser policies.
      });
    } else {
      video.pause();
    }
  }, [hasEnteredViewport, isInPlaybackRange]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <div className="relative h-full w-full bg-black">
      <video
        ref={videoRef}
        src={hasEnteredViewport ? src : undefined}
        poster={poster}
        aria-label={label}
        muted={isMuted}
        loop
        playsInline
        preload={hasEnteredViewport ? "metadata" : "none"}
        onClick={togglePlay}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        className="h-full w-full cursor-pointer object-cover"
      />

      {!isPlaying && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label="Play video"
          className="absolute inset-0 m-auto flex size-12 items-center justify-center rounded-full bg-black/65 text-white shadow-lg backdrop-blur-sm transition-transform hover:scale-105 hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <FontAwesomeIcon icon={faPlay} className="ml-0.5 size-4" aria-hidden="true" />
        </button>
      )}

      <button
        type="button"
        onClick={toggleMute}
        aria-label={isMuted ? "Unmute video" : "Mute video"}
        className="absolute right-3 top-3 z-20 flex size-9 items-center justify-center rounded-full bg-black/65 text-white shadow-md backdrop-blur-sm transition-transform hover:scale-105 hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <FontAwesomeIcon
          icon={isMuted ? faVolumeXmark : faVolumeHigh}
          className="size-4"
          aria-hidden="true"
        />
      </button>
    </div>
  );
}
