import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faEnvelope,
  faWandMagicSparkles,
} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { RevealSection } from "@/components/home/ui/MotionPrimitives";

export default function CustomOrders() {
  return (
    <RevealSection>
      <section className="promo-gradient-surface relative overflow-hidden rounded-3xl border border-border shadow-md">
        <div
          aria-hidden="true"
          className="pattern-dots pointer-events-none absolute inset-0 opacity-65"
        />
        <div
          aria-hidden="true"
          className="shape-blob-a animate-float-slow pointer-events-none absolute -right-10 -top-10 size-40 border border-border/60 bg-[color-mix(in_oklab,var(--primary)_10%,transparent)]"
        />
        <div
          aria-hidden="true"
          className="shape-blob-b pointer-events-none absolute -bottom-10 left-1/3 size-32 border border-border/60 bg-[color-mix(in_oklab,var(--primary)_8%,transparent)]"
        />

        <div className="relative z-10 grid gap-8 p-6 sm:p-9 lg:grid-cols-[1fr_auto] lg:items-center lg:p-12">
          <div className="max-w-2xl">
            <Badge className="bg-background">
              <FontAwesomeIcon
                icon={faWandMagicSparkles}
                className="mr-1.5 size-3"
                aria-hidden="true"
              />
              Made for you
            </Badge>
            <h2 className="mt-3 font-heading text-2xl font-semibold sm:text-3xl">
              Have something specific in mind?
            </h2>
            <p className="mt-3 leading-7 text-muted-foreground">
              Tell us what you need and our team will help create a custom order
              that is just right for you.
            </p>
          </div>

          <Link
            href="mailto:contact@acmeinnovates.com?subject=Custom%20order%20inquiry"
            className="group inline-flex h-11 items-center justify-center gap-2.5 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <FontAwesomeIcon icon={faEnvelope} className="size-4" aria-hidden="true" />
            Contact us
            <FontAwesomeIcon
              icon={faArrowRight}
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>
    </RevealSection>
  );
}
