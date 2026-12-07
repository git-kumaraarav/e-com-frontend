import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import {
  faArrowRight,
  faArrowUpRightFromSquare,
  faBolt,
  faBookmark,
  faComment,
  faHeart,
  faPaperPlane,
} from "@fortawesome/free-solid-svg-icons";
import { ProductCard } from "@/components/product/ProductCardDetails";
import { BentoGrid } from "@/components/ui/bento-grid";
import { BlurFade } from "@/components/ui/blur-fade";
import { Marquee } from "@/components/ui/marquee";
import { InstaVideo } from "@/components/home/InstaVideo";
import { listInstagramFeed } from "@/lib/api";
import { cn } from "@/lib/utils";
import companyInfo from "@/public/company_info.json";
import type { InstagramPost, Product } from "@/types/backend";
import Image from "next/image";

function getInstagramHandle(url: string): string {
  try {
    const pathname = new URL(url).pathname.replace(/^\/+|\/+$/g, "");
    return pathname ? `@${pathname}` : "@instagram";
  } catch {
    return "@instagram";
  }
}

function getBentoSpanClass(index: number, isVideo: boolean): string {
  if (isVideo) {
    return "col-span-1 row-span-2 min-h-[24rem]";
  }
  if (index === 0) {
    return "col-span-1 sm:col-span-2 md:col-span-2";
  }
  return "col-span-1";
}

export default async function InstaEmbed({
  className,
  trendingProducts = [],
}: {
  className?: string;
  trendingProducts?: Product[];
}) {
  let posts: InstagramPost[] = [];

  try {
    posts = (await listInstagramFeed()).slice(0, 9);
  } catch (error) {
    console.error("Unable to load Instagram feed:", error);
  }

  const trendingItems = trendingProducts.slice(0, 8);
  if (!posts.length && !trendingItems.length) return null;

  const instaUrl =
    companyInfo.social_media?.instagram ?? "https://instagram.com";
  const instaHandle = getInstagramHandle(instaUrl);
  const brandInitial = companyInfo.company_name.slice(0, 1).toUpperCase();

  return (
    <section
      id="instagram-showcase"
      aria-label="Instagram community and trending products"
      className={cn(
        "relative flex w-full flex-col justify-center overflow-hidden rounded-3xl border border-[#E1306C]/25 bg-card p-card shadow-lg ring-1 ring-black/5 dark:ring-white/10",
        className,
      )}
    >
      {/* Subtle ambient corner glow & Instagram doodles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <div className="absolute -top-24 -left-24 size-72 rounded-full bg-[#E1306C]/10 blur-3xl" />
        <div className="absolute -right-24 -bottom-24 size-80 rounded-full bg-[#833AB4]/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/3 size-64 -translate-y-1/2 rounded-full bg-[#F77737]/8 blur-3xl" />

        <FontAwesomeIcon
          icon={faHeart}
          className="absolute top-10 left-6 size-12 -rotate-12 text-[#E1306C]/15 sm:left-12"
        />
        <FontAwesomeIcon
          icon={faComment}
          className="absolute top-14 right-8 size-11 rotate-12 text-[#833AB4]/15 sm:right-14"
        />
        <FontAwesomeIcon
          icon={faPaperPlane}
          className="absolute top-1/2 left-8 size-10 -rotate-12 text-[#F56040]/15"
        />
        <FontAwesomeIcon
          icon={faHeart}
          className="absolute right-10 bottom-28 size-14 rotate-12 text-[#E1306C]/15 sm:right-16"
        />
        <FontAwesomeIcon
          icon={faComment}
          className="absolute bottom-12 left-12 size-10 -rotate-6 text-[#F77737]/20"
        />
        <FontAwesomeIcon
          icon={faBookmark}
          className="absolute top-1/2 right-10 size-9 rotate-6 text-[#833AB4]/15"
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-content flex-col gap-section">
        {posts.length > 0 && (
          <div className="mx-auto w-full max-w-5xl space-y-layout">
            {/* Editorial Header */}
            <div className="flex flex-col items-center justify-between gap-layout text-center sm:flex-row sm:text-left">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E1306C] px-3 py-1 text-xs font-semibold text-white shadow-xs">
                    <FontAwesomeIcon icon={faInstagram} className="size-3.5" />
                    <span>Instagram</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/80 px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                    <span className="size-1.5 rounded-full bg-[#F77737]" />
                    <span className="size-1.5 rounded-full bg-[#E1306C]" />
                    <span className="size-1.5 rounded-full bg-[#833AB4]" />
                    <span className="ml-0.5 tabular-nums">
                      {posts.length} posts
                    </span>
                  </span>
                </div>

                <h2 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                  Spotted on{" "}
                  <span className="text-[#E1306C]">{instaHandle}</span>
                </h2>
                <p className="max-w-lg text-sm text-muted-foreground">
                  Styled in the wild—watch our latest reels, see how pieces wear,
                  and shop the trending picks below.
                </p>
              </div>

              <a
                href={instaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-[#E1306C] px-control text-sm font-semibold text-white shadow-md shadow-[#E1306C]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#c8235a] hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E1306C] focus-visible:ring-offset-2"
              >
                <FontAwesomeIcon icon={faInstagram} className="size-4" />
                <span>Follow {instaHandle}</span>
                <FontAwesomeIcon
                  icon={faArrowUpRightFromSquare}
                  className="size-3.5 opacity-85"
                />
              </a>
            </div>

            {/* Centered Bento Grid */}
            <BentoGrid className="auto-rows-[15rem] grid-cols-1 gap-layout sm:auto-rows-[16rem] sm:grid-cols-2 md:grid-cols-3">
              {posts.map((post, index) => {
                const isVideo = post.media_type === "VIDEO";
                const videoSrc = isVideo
                  ? post.saved_video || post.video || post.media_url
                  : null;
                const previewSrc = post.thumbnail_url || post.media_url;
                if (!videoSrc && !previewSrc) return null;
                const captionText = post.caption || post.description || "";

                return (
                  <BlurFade
                    key={post.id}
                    delay={0.04 * index}
                    inView
                    className={getBentoSpanClass(index, isVideo)}
                  >
                    <article className="group relative h-full w-full overflow-hidden rounded-2xl border border-border/70 bg-black shadow-md ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E1306C]/50 hover:shadow-xl dark:border-white/10">
                      {videoSrc ? (
                        <InstaVideo
                          src={videoSrc}
                          poster={post.thumbnail_url || undefined}
                          label={captionText || "Instagram reel"}
                        />
                      ) : (
                        <a
                          href={post.permalink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block h-full w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E1306C] focus-visible:ring-inset"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <Image
                            src={previewSrc ?? ""}
                            alt={captionText || "Instagram post"}
                            className="block h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
                            loading="lazy"
                            width={400}
                            height={400}
                            quality={75}
                            sizes="(max-width: 768px) 100vw, 400px"
                          />
                        </a>
                      )}

                      {/* Top floating pills (no heavy bar covering media) */}
                      <div
                        className={cn(
                          "pointer-events-none absolute inset-x-3 top-3 z-10 flex items-center justify-between gap-2",
                          videoSrc && "pr-11",
                        )}
                      >
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/45 py-1 pr-2.5 pl-1 text-white shadow-sm backdrop-blur-md">
                          <span className="flex size-6 items-center justify-center rounded-full bg-gradient-to-tr from-[#F77737] via-[#E1306C] to-[#833AB4] p-[1.5px]">
                            <span className="flex size-full items-center justify-center rounded-full bg-black text-[10px] font-bold">
                              {brandInitial}
                            </span>
                          </span>
                          <span className="text-xs font-semibold tracking-tight">
                            {instaHandle}
                          </span>
                        </div>

                        {isVideo && (
                          <span className="rounded-full bg-[#E1306C]/90 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-white uppercase shadow-sm backdrop-blur-sm">
                            Reel
                          </span>
                        )}
                      </div>

                      {/* Soft bottom gradient scrim + caption & engagement actions */}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-4 pt-12 pb-3.5 text-white">
                        {captionText && (
                          <p className="line-clamp-2 text-xs leading-relaxed text-white/95 drop-shadow-xs sm:text-sm">
                            {captionText}
                          </p>
                        )}
                        <div className="mt-2.5 flex items-center justify-between gap-2 text-xs text-white/85">
                          <div className="flex items-center gap-3">
                            <span className="inline-flex items-center gap-1.5">
                              <FontAwesomeIcon
                                icon={faHeart}
                                className="size-3.5 text-[#ff3040]"
                                aria-hidden="true"
                              />
                              <span>Like</span>
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <FontAwesomeIcon
                                icon={faComment}
                                className="size-3.5 text-white/90"
                                aria-hidden="true"
                              />
                              <span>Comment</span>
                            </span>
                          </div>
                          <a
                            href={post.permalink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/15 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                          >
                            <span>View</span>
                            <FontAwesomeIcon
                              icon={faArrowUpRightFromSquare}
                              className="size-2.5"
                              aria-hidden="true"
                            />
                          </a>
                        </div>
                      </div>
                    </article>
                  </BlurFade>
                );
              })}
            </BentoGrid>
          </div>
        )}

        {/* Merged Trending & Suggested Products Marquee */}
        {trendingItems.length > 0 && (
          <div className="space-y-layout rounded-2xl border border-border/70 bg-background/70 p-card backdrop-blur-xs">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F56040] px-3 py-1 text-xs font-semibold text-white shadow-xs">
                  <FontAwesomeIcon
                    icon={faBolt}
                    className="size-3"
                    aria-hidden="true"
                  />
                  Trending &amp; Suggested
                </span>
                <p className="text-sm text-muted-foreground">
                  Products inspired by our latest Instagram posts
                </p>
              </div>
              <Link
                href="/all"
                className="inline-flex h-8 items-center justify-center gap-1.5 rounded-full border border-border bg-card px-3.5 text-xs font-medium text-foreground shadow-xs transition-colors hover:bg-accent"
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
              <Marquee pauseOnHover className="py-3 [--duration:28s] [--gap:1rem]">
                {trendingItems.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    className="w-56 shrink-0 hover:border-[#E1306C]/45 sm:w-64"
                  />
                ))}
              </Marquee>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
