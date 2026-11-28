import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faCompass } from "@fortawesome/free-solid-svg-icons";
import { Card, CardContent } from "@/components/ui/card";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Card className="w-full max-w-2xl shadow-sm">
        <CardContent className="flex flex-col items-center gap-5 p-8 text-center sm:p-12">
          <div className="flex size-20 items-center justify-center rounded-full bg-primary/10 text-primary">
            <FontAwesomeIcon
              icon={faCompass}
              className="size-9"
              aria-hidden="true"
            />
          </div>
          <div className="space-y-2">
            <p className="font-heading text-6xl font-bold text-primary">404</p>
            <h1 className="font-heading text-2xl font-semibold sm:text-3xl">
              Page not found
            </h1>
            <p className="max-w-md leading-7 text-muted-foreground">
              The page you are looking for does not exist or may have moved.
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <FontAwesomeIcon
              icon={faArrowLeft}
              className="size-4"
              aria-hidden="true"
            />
            Return home
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
