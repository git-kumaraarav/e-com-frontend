import { useId } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBagShopping,
  faBolt,
  faGem,
  faHeart,
  faStar,
  faTag,
} from "@fortawesome/free-solid-svg-icons";

/**
 * Full-bleed decorative pattern clipped to the top of the viewport (`100dvh`)
 * that smoothly fades out vertically before reaching lower sections.
 */
export function TopPatternBackdrop() {
  const patternId = useId();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-dvh overflow-hidden select-none [mask-image:linear-gradient(to_bottom,black_0%,black_28%,rgba(0,0,0,0.5)_65%,transparent_100%)]"
    >
      {/* Crisp architectural SVG tile pattern */}
      <svg
        className="size-full text-primary/[0.11] dark:text-primary/[0.16]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={patternId}
            width="44"
            height="44"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1.25" fill="currentColor" />
            <path
              d="M22 18v8M18 22h8"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="0.65"
            />
            <circle
              cx="34"
              cy="12"
              r="1"
              fill="currentColor"
              opacity="0.45"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>

      {/* Subtle corner radial color washes */}
      <div className="absolute -top-28 left-[8%] size-80 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute top-12 right-[6%] size-72 rounded-full bg-[#E1306C]/8 blur-3xl" />

      {/* Sparse storefront doodles framing the upper viewport */}
      <FontAwesomeIcon
        icon={faBagShopping}
        className="absolute top-20 left-[4%] size-9 -rotate-12 text-primary/15 sm:left-[7%] sm:size-11"
      />
      <FontAwesomeIcon
        icon={faStar}
        className="absolute top-28 right-[5%] size-8 rotate-12 text-amber-500/20 sm:right-[8%] sm:size-10"
      />
      <FontAwesomeIcon
        icon={faTag}
        className="absolute top-[46%] left-[3%] size-8 rotate-12 text-[#833AB4]/15 sm:left-[5%]"
      />
      <FontAwesomeIcon
        icon={faBolt}
        className="absolute top-[42%] right-[4%] size-8 -rotate-12 text-[#F56040]/15 sm:right-[6%]"
      />
      <FontAwesomeIcon
        icon={faHeart}
        className="absolute top-[70%] left-[9%] size-7 -rotate-6 text-[#E1306C]/15 hidden md:block"
      />
      <FontAwesomeIcon
        icon={faGem}
        className="absolute top-[68%] right-[9%] size-7 rotate-6 text-primary/15 hidden md:block"
      />
    </div>
  );
}
