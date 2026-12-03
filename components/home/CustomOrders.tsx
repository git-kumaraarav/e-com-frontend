import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faEnvelope,
  faWandMagicSparkles,
} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { BlurFade } from "@/components/ui/blur-fade";

export default function CustomOrders() {
  return (
    <BlurFade inView>
      <section className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center lg:p-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-600 px-3 py-1 text-xs font-semibold text-white shadow-xs">
              <FontAwesomeIcon
                icon={faWandMagicSparkles}
                className="size-3"
                aria-hidden="true"
              />
              Made for you
            </span>
            <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
              Have something specific in mind?
            </h2>
            <p className="mt-3 leading-7 text-muted-foreground">
              Tell us what you need and our team will help create a custom order
              that is just right for you.
            </p>
          </div>
          <Link
            href="mailto:contact@acmeinnovates.com?subject=Custom%20order%20inquiry"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
          >
            <FontAwesomeIcon icon={faEnvelope} className="size-4" aria-hidden="true" />
            Contact us
            <FontAwesomeIcon icon={faArrowRight} className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </BlurFade>
  );
}
