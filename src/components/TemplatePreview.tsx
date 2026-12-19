"use client";

import { useEffect, useRef } from "react";

/**
 * Muted 3 to 5 second loop over a card poster. Plays while the card is mostly in view
 * (phones) or hovered (desktop). Never loads before the card is near the screen.
 */
export function TemplatePreview({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canHover = window.matchMedia("(hover: hover)").matches;
    const card = video.closest("article");

    if (canHover && card) {
      const play = () => {
        if (!video.src) video.src = src;
        void video.play().catch(() => {});
      };
      const pause = () => video.pause();
      card.addEventListener("mouseenter", play);
      card.addEventListener("mouseleave", pause);
      return () => {
        card.removeEventListener("mouseenter", play);
        card.removeEventListener("mouseleave", pause);
      };
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!video.src) video.src = src;
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [src]);

  return (
    <video
      ref={ref}
      // No poster: the optimised card image already sits underneath.
      muted
      loop
      playsInline
      preload="none"
      aria-hidden
      className="absolute inset-0 h-full w-full object-cover"
    />
  );
}
