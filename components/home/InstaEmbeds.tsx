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
import { ProductListing } from "@/components/product/ProductListing";
import { BentoGrid } from "@/components/ui/bento-grid";
import { BlurFade } from "@/components/ui/blur-fade";
import { InstaVideo } from "@/components/home/InstaVideo";
import { listInstagramFeed } from "@/lib/api";
import { cn } from "@/lib/utils";
import companyInfo from "@/public/company_info.json";
import type { InstagramPost, Product } from "@/types/backend";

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
    return "col-span-1 sm:col-span-1 md:row-span-2 min-h-[26rem]";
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

  const trendingSlice = trendingProducts.slice(0, 4);
  if (!posts.length && !trendingSlice.length) return null;

  const instaUrl =
    companyInfo.social_media?.instagram ?? "https://instagram.com";
  const instaHandle = getInstagramHandle(instaUrl);

  return (
    <section
      className={cn(
        "relative w-full overflow-hidden rounded-3xl border border-[#E1306C]/25 bg-card px-4 py-10 shadow-sm sm:px-8",
        className,
      )}
    >
      {/* Decorative Instagram likes & comments background doodles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <FontAwesomeIcon
          icon={faHeart}
          className="absolute left-6 top-10 size-12 -rotate-12 text-[#E1306C]/10 sm:left-12"
        />
        <FontAwesomeIcon
          icon={faComment}
          className="absolute right-8 top-14 size-11 rotate-12 text-[#833AB4]/10 sm:right-14"
        />
        <FontAwesomeIcon
          icon={faPaperPlane}
          className="absolute left-10 top-1/2 size-10 -rotate-12 text-[#F56040]/10"
        />
        <FontAwesomeIcon
          icon={faHeart}
          className="absolute bottom-24 right-10 size-14 rotate-12 text-[#E1306C]/10 sm:right-16"
        />
        <FontAwesomeIcon
          icon={faComment}
          className="absolute bottom-10 left-12 size-10 -rotate-6 text-[#F77737]/15"
        />
        <FontAwesomeIcon
          icon={faBookmark}
          className="absolute right-12 top-1/2 size-9 rotate-6 text-[#833AB4]/10"
        />
      </div>

      <div className="relative z-10 space-y-10">
        {posts.length > 0 && (
          <div className="mx-auto max-w-4xl space-y-6">
            <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E1306C] px-3 py-1 text-xs font-semibold text-white shadow-xs">
                  <FontAwesomeIcon icon={faInstagram} className="size-3.5" />
                  Trending &amp; Instagram
                </span>
                <h2 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                  Spotted on{" "}
                  <span className="text-[#E1306C]">{instaHandle}</span>
                </h2>
                <p className="max-w-lg text-sm text-muted-foreground">
                  Watch our latest reels &amp; posts, then shop the trending
                  picks featured below.
                </p>
              </div>

              <a
                href={instaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#E1306C] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-transform hover:scale-105 hover:bg-[#c8235a]"
              >
                <FontAwesomeIcon icon={faInstagram} className="size-4" />
                <span>Follow {instaHandle}</span>
                <FontAwesomeIcon
                  icon={faArrowUpRightFromSquare}
                  className="size-3.5 opacity-85"
                />
              </a>
            </div>

            <BentoGrid className="auto-rows-[16rem] grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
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
                    delay={0.05 * index}
                    inView
                    className={getBentoSpanClass(index, isVideo)}
                  >
                    <div className="group relative h-full w-full overflow-hidden rounded-2xl border border-[#E1306C]/25 bg-black shadow-md transition-shadow hover:shadow-xl">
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
                      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between bg-black/45 p-3 pr-14 text-white backdrop-blur-[2px]">
                        <div className="flex items-center gap-2">
                          <span className="flex size-6 items-center justify-center rounded-full border-2 border-[#E1306C] bg-black text-[10px] font-bold">
                            {companyInfo.company_name.slice(0, 1)}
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
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-black/70 p-3.5 text-white backdrop-blur-xs">
                        {captionText && (
                          <p className="line-clamp-2 text-xs leading-relaxed text-white/95 sm:text-sm">
                            {captionText}
                          </p>
                        )}
                        <div className="mt-2 flex items-center justify-between text-xs text-white/85">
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
                  </BlurFade>
                );
              })}
            </BentoGrid>

            <div className="flex justify-center">
              <a
                href={instaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-[#E1306C]"
              >
                <FontAwesomeIcon icon={faInstagram} className="size-4" />
                <span>See more posts &amp; reels on Instagram</span>
                <FontAwesomeIcon
                  icon={faArrowUpRightFromSquare}
                  className="size-3"
                />
              </a>
            </div>
          </div>
        )}

        {trendingSlice.length > 0 && (
          <div className="space-y-5 border-t border-border pt-8">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F56040] px-3 py-1 text-xs font-semibold text-white shadow-xs">
                  <FontAwesomeIcon icon={faBolt} className="size-3" aria-hidden="true" />
                  Trending &amp; Suggested
                </span>
                <h3 className="mt-2 font-heading text-xl font-bold tracking-tight sm:text-2xl">
                  What everyone is loving
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Products inspired by our latest Instagram posts.
                </p>
              </div>
              <Link
                href="/all"
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-border bg-background px-4 text-sm font-medium text-foreground shadow-xs transition-colors hover:bg-accent"
              >
                <span>View all</span>
                <FontAwesomeIcon icon={faArrowRight} className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
            <ProductListing products={trendingSlice} />
          </div>
        )}
      </div>
    </section>
  );
}
