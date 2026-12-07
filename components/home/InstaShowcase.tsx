"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import {
  faArrowDown,
  faArrowRight,
  faArrowUpRightFromSquare,
  faBolt,
  faBookmark,
  faComment,
  faHeart,
  faPaperPlane,
} from "@fortawesome/free-solid-svg-icons";
import { BentoGrid } from "@/components/ui/bento-grid";
import { Marquee } from "@/components/ui/marquee";
import { InstaVideo } from "@/components/home/InstaVideo";
import { cn } from "@/lib/utils";
import type { InstagramPost, Product } from "@/types/backend";

interface InstaShowcaseProps {
  posts: InstagramPost[];
  trendingItems: Product[];
  instaUrl: string;
  instaHandle: string;
  brandInitial: string;
  className?: string;
}

function getBentoSpanClass(index: number, isVideo: boolean): string {
  if (isVideo) {
    return "col-span-1 row-span-2 min-h-[18rem]";
  }
  if (index === 0) {
    return "col-span-1 sm:col-span-2 md:col-span-2";
  }
  return "col-span-1";
}

export function InstaShowcase({
  posts,
  trendingItems,
  instaUrl,
  instaHandle,
  brandInitial,
  className,
}: InstaShowcaseProps) {
  const trackRef = useRef<HTMLElement | null>(null);
  const bentoScrollRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [scrollPercent, setScrollPercent] = useState(0);

  // Track 1: smoothly expand from rounded container shape to 100vw as top touches viewport top
  const { scrollYProgress: expandProgress } = useScroll({
    target: trackRef,
    offset: ["start end", "start start"],
  });

  // Track 2: sticky full-viewport dwell/exploration while scrolling through the track
  const { scrollYProgress: lockProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const clipPath = useTransform(
    expandProgress,
    [0.12, 0.94],
    ["inset(0px 5% round 24px)", "inset(0px 0% round 0px)"],
  );

  useMotionValueEvent(lockProgress, "change", (latest) => {
    setScrollPercent(Math.round(latest * 100));
    const scroller = bentoScrollRef.current;
    if (!scroller) return;
    const maxScroll = scroller.scrollHeight - scroller.clientHeight;
    if (maxScroll > 8) {
      scroller.scrollTop = latest * maxScroll;
    }
  });

  const skipPastShowcase = () => {
    const track = trackRef.current;
    if (!track) return;
    const targetTop =
      track.getBoundingClientRect().top + window.scrollY + track.offsetHeight;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  const trackHeightClass =
    posts.length > 3 ? "min-h-[220dvh]" : "min-h-[175dvh]";

  return (
    <section
      ref={trackRef}
      id="instagram-showcase"
      aria-label="Instagram showcase and trending products"
      className={cn(
        "relative left-1/2 w-dvw -translate-x-1/2",
        prefersReducedMotion ? "min-h-dvh" : trackHeightClass,
        className,
      )}
    >
      <motion.div
        style={prefersReducedMotion ? undefined : { clipPath }}
        className="sticky top-0 flex h-dvh w-full flex-col justify-between overflow-hidden border-y border-[#E1306C]/30 bg-card px-card pt-20 pb-card shadow-lg"
      >
        {/* Decorative Instagram likes & comments background doodles */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden select-none"
        >
          <FontAwesomeIcon
            icon={faHeart}
            className="absolute left-[3%] top-[16%] size-12 -rotate-12 text-[#E1306C]/15"
          />
          <FontAwesomeIcon
            icon={faComment}
            className="absolute right-[4%] top-[20%] size-11 rotate-12 text-[#833AB4]/15"
          />
          <FontAwesomeIcon
            icon={faPaperPlane}
            className="absolute left-[6%] top-[52%] size-10 -rotate-12 text-[#F56040]/15"
          />
          <FontAwesomeIcon
            icon={faHeart}
            className="absolute bottom-[24%] right-[5%] size-14 rotate-12 text-[#E1306C]/15"
          />
          <FontAwesomeIcon
            icon={faComment}
            className="absolute bottom-[22%] left-[8%] size-10 -rotate-6 text-[#F77737]/20"
          />
          <FontAwesomeIcon
            icon={faBookmark}
            className="absolute right-[7%] top-[48%] size-9 rotate-6 text-[#833AB4]/15"
          />
        </div>

        {/* Centered Instagram Header & Bento Showcase */}
        {posts.length > 0 && (
          <div className="relative z-10 mx-auto flex min-h-0 w-full max-w-5xl flex-1 flex-col gap-layout">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E1306C] px-3 py-1 text-xs font-semibold text-white shadow-xs">
                  <FontAwesomeIcon icon={faInstagram} className="size-3.5" />
                  Instagram
                </span>
                <h2 className="font-heading text-xl font-bold tracking-tight sm:text-2xl">
                  Spotted on{" "}
                  <span className="text-[#E1306C]">{instaHandle}</span>
                </h2>
              </div>

              <div className="flex items-center gap-2">
                {!prefersReducedMotion && (
                  <span className="hidden items-center gap-1.5 rounded-full border border-border bg-background/80 px-2.5 py-1 text-[11px] font-medium tabular-nums text-muted-foreground sm:inline-flex">
                    <span>Explore</span>
                    <span className="font-semibold text-[#E1306C]">
                      {scrollPercent}%
                    </span>
                  </span>
                )}
                <a
                  href={instaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#E1306C] px-4 py-1.5 text-xs font-semibold text-white shadow-xs transition-transform hover:scale-105 hover:bg-[#c8235a] sm:text-sm"
                >
                  <FontAwesomeIcon icon={faInstagram} className="size-3.5" />
                  <span>Follow {instaHandle}</span>
                  <FontAwesomeIcon
                    icon={faArrowUpRightFromSquare}
                    className="size-3 opacity-85"
                  />
                </a>
                <button
                  type="button"
                  onClick={skipPastShowcase}
                  className="inline-flex items-center gap-1 rounded-full border border-border bg-background/90 px-3 py-1.5 text-xs font-medium text-foreground shadow-xs transition-colors hover:bg-accent"
                >
                  <span>Continue</span>
                  <FontAwesomeIcon
                    icon={faArrowDown}
                    className="size-3"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            <div
              ref={bentoScrollRef}
              className="min-h-0 flex-1 overflow-y-auto pr-1 scrollbar-none"
            >
              <BentoGrid className="auto-rows-[13rem] grid-cols-1 gap-layout sm:grid-cols-2 md:grid-cols-3">
                {posts.map((post, index) => {
                  const isVideo = post.media_type === "VIDEO";
                  const videoSrc = isVideo
                    ? post.saved_video || post.video || post.media_url
                    : null;
                  const previewSrc =
                    post.postimage || post.thumbnail_url || post.media_url;
                  if (!videoSrc && !previewSrc) return null;
                  const captionText = post.caption || post.description || "";

                  return (
                    <div
                      key={post.id}
                      className={cn(
                        "group relative h-full w-full overflow-hidden rounded-2xl border border-[#E1306C]/25 bg-black shadow-md transition-shadow hover:shadow-xl",
                        getBentoSpanClass(index, isVideo),
                      )}
                    >
                      {videoSrc ? (
                        <InstaVideo
                          src={videoSrc}
                          poster={post.postimage || post.thumbnail_url || undefined}
                          label={captionText || "Instagram reel"}
                        />
                      ) : (
                        <a
                          href={post.permalink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block h-full w-full"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={previewSrc ?? ""}
                            alt={captionText || "Instagram post"}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            loading="lazy"
                          />
                        </a>
                      )}

                      {/* Top overlay: Username + Reel indicator */}
                      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between bg-black/45 p-2.5 pr-14 text-white backdrop-blur-[2px]">
                        <div className="flex items-center gap-2">
                          <span className="flex size-6 items-center justify-center rounded-full border-2 border-[#E1306C] bg-black text-[10px] font-bold">
                            {brandInitial}
                          </span>
                          <span className="text-xs font-semibold">
                            {instaHandle}
                          </span>
                        </div>
                        {isVideo && (
                          <span className="rounded-full bg-[#E1306C] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white shadow">
                            Reel
                          </span>
                        )}
                      </div>

                      {/* Bottom overlay: Caption + Likes/Comments + Instagram link */}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-black/70 p-3 text-white backdrop-blur-xs">
                        {captionText && (
                          <p className="line-clamp-2 text-xs leading-relaxed text-white/95">
                            {captionText}
                          </p>
                        )}
                        <div className="mt-1.5 flex items-center justify-between text-xs text-white/85">
                          <div className="flex items-center gap-3">
                            <span className="inline-flex items-center gap-1">
                              <FontAwesomeIcon
                                icon={faHeart}
                                className="size-3.5 text-[#ff3040]"
                                aria-hidden="true"
                              />
                              <span>Like</span>
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <FontAwesomeIcon
                                icon={faComment}
                                className="size-3.5"
                                aria-hidden="true"
                              />
                              <span>Comment</span>
                            </span>
                          </div>
                          <a
                            href={post.permalink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="pointer-events-auto inline-flex items-center gap-1 font-medium text-white hover:underline"
                          >
                            <span>View</span>
                            <FontAwesomeIcon
                              icon={faArrowUpRightFromSquare}
                              className="size-3"
                              aria-hidden="true"
                            />
                          </a>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </BentoGrid>
            </div>
          </div>
        )}

        {/* Merged Trending & Suggested Infinite Horizontal Marquee */}
        {trendingItems.length > 0 && (
          <div className="relative z-10 mt-layout shrink-0 space-y-2 border-t border-border pt-layout">
            <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F56040] px-2.5 py-0.5 text-xs font-semibold text-white shadow-xs">
                  <FontAwesomeIcon
                    icon={faBolt}
                    className="size-3"
                    aria-hidden="true"
                  />
                  Trending &amp; Suggested
                </span>
                <p className="hidden text-xs text-muted-foreground sm:block">
                  Products inspired by our Instagram posts
                </p>
              </div>
              <Link
                href="/all"
                className="inline-flex h-7 items-center justify-center gap-1.5 rounded-full border border-border bg-background px-3 text-xs font-medium text-foreground shadow-xs transition-colors hover:bg-accent"
              >
                <span>View all</span>
                <FontAwesomeIcon
                  icon={faArrowRight}
                  className="size-3"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
              <Marquee
                pauseOnHover
                className="py-1 [--duration:28s] [--gap:0.85rem] motion-reduce:[&>div]:animate-none"
              >
                {trendingItems.map((product) => (
                  <Link
                    key={product.id}
                    href={`/${product.category}/${product.slug}`}
                    className="group flex w-64 shrink-0 items-center gap-3 rounded-2xl border border-border/80 bg-background p-2.5 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E1306C]/45 hover:shadow-md"
                  >
                    <div className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-muted">
                      <Image
                        src={product.image}
                        alt={product.title}
                        width={64}
                        height={64}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-heading text-sm font-semibold text-foreground group-hover:text-primary">
                        {product.title}
                      </p>
                      <div className="mt-0.5 flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-primary">
                          ₹{product.price.toFixed(2)}
                        </span>
                        <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-medium text-secondary-foreground group-hover:bg-[#E1306C] group-hover:text-white">
                          Shop
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </Marquee>
            </div>
          </div>
        )}
      </motion.div>
    </section>
  );
}
