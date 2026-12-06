"use client";

import {
  type ComponentPropsWithoutRef,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  useRef,
  useState,
} from "react";

import { cn } from "@/lib/utils";

interface MarqueeProps extends ComponentPropsWithoutRef<"div"> {
  /**
   * Optional CSS class name to apply custom styles
   */
  className?: string;
  /**
   * Whether to reverse the animation direction
   * @default false
   */
  reverse?: boolean;
  /**
   * Whether to pause the animation on hover
   * @default false
   */
  pauseOnHover?: boolean;
  /**
   * Content to be displayed in the marquee
   */
  children: React.ReactNode;
  /**
   * Whether to animate vertically instead of horizontally
   * @default false
   */
  vertical?: boolean;
  /**
   * Number of times to repeat the content
   * @default 4
   */
  repeat?: number;
}

type ActivePointer = {
  pointerId: number;
  startPosition: number;
  startOffset: number;
  cycleLength: number;
  didMove: boolean;
};

export function Marquee({
  className,
  reverse = false,
  pauseOnHover = false,
  children,
  vertical = false,
  repeat = 4,
  onPointerDown: onPointerDownProp,
  onPointerMove: onPointerMoveProp,
  onPointerUp: onPointerUpProp,
  onPointerCancel: onPointerCancelProp,
  onClickCapture: onClickCaptureProp,
  onDragStart: onDragStartProp,
  ...props
}: MarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const activePointerRef = useRef<ActivePointer | null>(null);
  const dragOffsetRef = useRef(0);
  const suppressClickRef = useRef(false);
  const [isDragging, setIsDragging] = useState(false);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    onPointerDownProp?.(event);
    if (event.defaultPrevented) return;
    if (!event.isPrimary || event.button !== 0) return;

    const track = trackRef.current;
    const firstGroup = track?.firstElementChild;
    if (!(firstGroup instanceof HTMLElement) || !track) return;

    const position = vertical ? event.clientY : event.clientX;
    const groupBounds = firstGroup.getBoundingClientRect();
    const trackStyle = window.getComputedStyle(track);
    const gap = Number.parseFloat(
      vertical ? trackStyle.rowGap : trackStyle.columnGap,
    );
    const cycleLength =
      (vertical ? groupBounds.height : groupBounds.width) +
      (Number.isFinite(gap) ? gap : 0);

    const target =
      event.target instanceof Element ? event.target : event.currentTarget;
    const captureTarget =
      target.closest<HTMLElement>("a, button, [role='button']") ??
      (target instanceof HTMLElement ? target : event.currentTarget);
    captureTarget.setPointerCapture(event.pointerId);

    suppressClickRef.current = false;
    activePointerRef.current = {
      pointerId: event.pointerId,
      startPosition: position,
      startOffset: dragOffsetRef.current,
      cycleLength,
      didMove: false,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    onPointerMoveProp?.(event);
    const activePointer = activePointerRef.current;
    if (!activePointer || activePointer.pointerId !== event.pointerId) return;

    const position = vertical ? event.clientY : event.clientX;
    const movement = position - activePointer.startPosition;
    if (!activePointer.didMove && Math.abs(movement) < 5) return;
    activePointer.didMove = true;

    const cycleLength = activePointer.cycleLength;
    const offset =
      cycleLength > 0
        ? (((activePointer.startOffset + movement + cycleLength / 2) %
            cycleLength +
            cycleLength) %
            cycleLength) -
          cycleLength / 2
        : activePointer.startOffset + movement;

    dragOffsetRef.current = offset;
    trackRef.current?.style.setProperty(
      "--marquee-drag-offset",
      `${offset}px`,
    );
  };

  const finishPointer = (
    event: ReactPointerEvent<HTMLDivElement>,
    suppressClick: boolean,
  ) => {
    const activePointer = activePointerRef.current;
    if (!activePointer || activePointer.pointerId !== event.pointerId) return;

    suppressClickRef.current = suppressClick && activePointer.didMove;
    activePointerRef.current = null;
    setIsDragging(false);
  };

  const handleClickCapture = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (suppressClickRef.current && event.detail > 0) {
      event.preventDefault();
      event.stopPropagation();
      suppressClickRef.current = false;
      return;
    }
    suppressClickRef.current = false;
    onClickCaptureProp?.(event);
  };

  return (
    <div
      {...props}
      className={cn(
        "group relative flex cursor-grab select-none gap-(--gap) overflow-hidden p-2 [--duration:40s] [--gap:1rem] active:cursor-grabbing",
        {
          "flex-row": !vertical,
          "flex-col": vertical,
          "touch-pan-y": !vertical,
          "touch-pan-x": vertical,
        },
        className,
      )}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={(event) => {
        finishPointer(event, true);
        onPointerUpProp?.(event);
      }}
      onPointerCancel={(event) => {
        finishPointer(event, false);
        onPointerCancelProp?.(event);
      }}
      onClickCapture={handleClickCapture}
      onDragStart={(event) => {
        onDragStartProp?.(event);
        event.preventDefault();
      }}
    >
      <div
        ref={trackRef}
        className={cn("flex w-max shrink-0 gap-(--gap)", {
          "flex-row": !vertical,
          "h-max flex-col": vertical,
        })}
        style={{
          transform: vertical
            ? "translate3d(0, var(--marquee-drag-offset, 0px), 0)"
            : "translate3d(var(--marquee-drag-offset, 0px), 0, 0)",
        }}
      >
        {Array(repeat)
          .fill(0)
          .map((_, i) => (
            <div
              key={i}
              className={cn(
                "flex shrink-0 justify-around gap-(--gap)",
                {
                  "animate-marquee flex-row": !vertical,
                  "animate-marquee-vertical flex-col": vertical,
                  "group-hover:[animation-play-state:paused]": pauseOnHover,
                  "[animation-direction:reverse]": reverse,
                },
                isDragging && "[animation-play-state:paused]",
              )}
            >
              {children}
            </div>
          ))}
      </div>
    </div>
  )
}
