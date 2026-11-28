import { Badge } from "@/components/ui/badge";
import { listInstagramFeed } from "@/lib/api";
import { cn } from "@/lib/utils";
import type { InstagramPost } from "@/types/backend";

export default async function InstaEmbed({
  className,
}: {
  className?: string;
}) {
  let posts: InstagramPost[] = [];

  try {
    posts = (await listInstagramFeed()).slice(0, 9);
  } catch (error) {
    console.error("Unable to load Instagram feed:", error);
    return null;
  }

  if (!posts.length) return null;

  return (
    <section className={cn("w-full space-y-5", className)}>
      <div>
        <Badge>Instagram</Badge>
        <h2 className="mt-2 font-heading text-2xl font-semibold">
          Latest from our feed
        </h2>
        <p className="mt-1 text-muted-foreground">
          Follow our newest product drops and behind-the-scenes posts.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => {
          const previewSrc = post.thumbnail_url || post.media_url;
          return (
            <a
              key={post.id}
              href={post.permalink}
              target="_blank"
              rel="noopener noreferrer"
              className="group overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-muted">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={previewSrc}
                  alt={post.caption || "Instagram post"}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
                {post.media_type === "VIDEO" && (
                  <span className="absolute right-2 top-2 rounded bg-black/70 px-2 py-0.5 text-xs font-medium text-white">
                    Video
                  </span>
                )}
              </div>
              {post.caption && (
                <p className="line-clamp-2 p-3 text-sm text-muted-foreground">
                  {post.caption}
                </p>
              )}
            </a>
          );
        })}
      </div>
    </section>
  );
}
