"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

const PLAYBACK_VISIBILITY_THRESHOLD = 0.55;

const emptySubscribe = () => () => {};
const getNativeLazyMediaSupport = () =>
  typeof HTMLMediaElement !== "undefined" &&
  Object.hasOwn(HTMLMediaElement.prototype, "loading");
const getServerNativeLazyMediaSupport = () => false;

export function useViewportVideo(
  videoRef: React.RefObject<HTMLVideoElement | null>,
) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [observerLoaded, setObserverLoaded] = useState(false);
  const supportsNativeLazyMedia = useSyncExternalStore(
    emptySubscribe,
    getNativeLazyMediaSupport,
    getServerNativeLazyMediaSupport,
  );
  const shouldLoad = supportsNativeLazyMedia || observerLoaded;

  const userPausedRef = useRef(false);
  const inViewportRef = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    const safePlay = () => {
      if (
        !inViewportRef.current ||
        userPausedRef.current ||
        reducedMotionQuery.matches ||
        document.hidden
      ) {
        return;
      }

      const playPromise = video.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            // Pause immediately if the video scrolled out while play() was resolving.
            if (!inViewportRef.current || document.hidden) {
              video.pause();
            }
          })
          .catch(() => {});
      }
    };

    const onMotionMediaChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        video.pause();
      } else {
        safePlay();
      }
    };
    reducedMotionQuery.addEventListener("change", onMotionMediaChange);

    const onVisibilityChange = () => {
      if (document.hidden) {
        video.pause();
      } else {
        safePlay();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    let preloadObserver: IntersectionObserver | null = null;
    if (!Object.hasOwn(HTMLMediaElement.prototype, "loading")) {
      preloadObserver = new IntersectionObserver(
        (entries, observer) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            setObserverLoaded(true);
            observer.unobserve(entry.target);
          }
        },
        { rootMargin: "150px 0px" },
      );
      preloadObserver.observe(video);
    }

    const playbackObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const isVisibleEnough =
            entry.isIntersecting &&
            entry.intersectionRatio >= PLAYBACK_VISIBILITY_THRESHOLD;

          inViewportRef.current = isVisibleEnough;

          if (isVisibleEnough) {
            setObserverLoaded(true);
            safePlay();
          } else {
            video.pause();
          }
        }
      },
      { threshold: [0, PLAYBACK_VISIBILITY_THRESHOLD] },
    );
    playbackObserver.observe(video);

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);

    return () => {
      reducedMotionQuery.removeEventListener("change", onMotionMediaChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      preloadObserver?.disconnect();
      playbackObserver.disconnect();
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
    };
  }, [videoRef]);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      userPausedRef.current = false;
      setObserverLoaded(true);
      video.play().catch(() => {});
    } else {
      userPausedRef.current = true;
      video.pause();
    }
  }, [videoRef]);

  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
  }, [videoRef]);

  return {
    isPlaying,
    isMuted,
    shouldLoad,
    togglePlay,
    toggleMute,
  };
}
