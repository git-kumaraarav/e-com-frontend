import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCameraRetro } from "@fortawesome/free-solid-svg-icons";
import { Badge } from "@/components/ui/badge";
import { listInstagramFeed } from "@/lib/api";
import { cn } from "@/lib/utils";
import { RevealSection } from "@/components/home/ui/MotionPrimitives";
import { InstaFeedGrid } from "@/components/home/ui/InstaVideoCard";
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
    <RevealSection>
      <section className={cn("w-full space-y-6", className)}>
        <div>
          <Badge className="gap-1.5 bg-[color-mix(in_oklab,var(--accent-cool,var(--secondary))_20%,transparent)]">
            <FontAwesomeIcon
              icon={faCameraRetro}
              className="size-3"
              aria-hidden="true"
            />
            Instagram
          </Badge>
          <h2 className="mt-2 font-heading text-2xl font-semibold sm:text-3xl">
            Latest from our feed
          </h2>
          <p className="mt-1 text-muted-foreground">
            Follow our newest product drops and behind-the-scenes reels.
          </p>
        </div>

        <InstaFeedGrid posts={posts} />
      </section>
    </RevealSection>
  );
}
