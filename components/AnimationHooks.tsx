"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return reduced;
}

export function useImageReveal(scope: RefObject<HTMLElement | null>, target: RefObject<HTMLElement | null>) {
  const reduced = useReducedMotion();
  useGSAP(() => {
    if (!target.current || reduced) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 761px)", () => {
      gsap.fromTo(target.current, { clipPath: "inset(7% 5% 7% 5%)", scale: 1.04 }, {
        clipPath: "inset(0% 0% 0% 0%)", scale: 1, duration: 1.25, ease: "power3.out",
        scrollTrigger: { trigger: scope.current, start: "top 76%", once: true },
      });
    });
    return () => mm.revert();
  }, { scope, dependencies: [reduced], revertOnUpdate: true });
}

export function useParallax(scope: RefObject<HTMLElement | null>, target: RefObject<HTMLElement | null>, amount = -5) {
  const reduced = useReducedMotion();
  useGSAP(() => {
    if (!target.current || reduced) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 761px)", () => {
      gsap.to(target.current, { yPercent: amount, ease: "none", scrollTrigger: { trigger: scope.current, start: "top bottom", end: "bottom top", scrub: true } });
    });
    return () => mm.revert();
  }, { scope, dependencies: [amount, reduced], revertOnUpdate: true });
}

export function useVideoScrub(videoRef: RefObject<HTMLVideoElement | null>, enabled: boolean) {
  const queuedTimeRef = useRef<number | null>(null);
  const seekingRef = useRef(false);
  useEffect(() => {
    if (!enabled || !videoRef.current) return;
    const video = videoRef.current;
    video.muted = true;
    video.playsInline = true;
    video.pause();
    const seekTo = (target: number) => {
      try {
        seekingRef.current = true;
        video.currentTime = target;
      } catch {
        seekingRef.current = false;
      }
    };
    const onSeeking = () => { seekingRef.current = true; };
    const onSeeked = () => {
      seekingRef.current = false;
      const queued = queuedTimeRef.current;
      queuedTimeRef.current = null;
      if (queued !== null && Number.isFinite(video.duration) && Math.abs(video.currentTime - queued) > 0.04) seekTo(queued);
    };
    video.addEventListener("seeking", onSeeking);
    video.addEventListener("seeked", onSeeked);
    return () => {
      video.removeEventListener("seeking", onSeeking);
      video.removeEventListener("seeked", onSeeked);
      queuedTimeRef.current = null;
      seekingRef.current = false;
      video.pause();
    };
  }, [enabled, videoRef]);

  return useCallback(
    (progress: number) => {
      const video = videoRef.current;
      if (!enabled || !video || !Number.isFinite(video.duration) || video.duration <= 0) return;
      const target = Math.max(0, Math.min(video.duration - 0.025, progress * video.duration));
      if (video.readyState < 1) return;
      const comparisonTime = queuedTimeRef.current ?? video.currentTime;
      if (Math.abs(comparisonTime - target) <= 0.045) return;
      if (seekingRef.current || video.seeking) {
        queuedTimeRef.current = target;
        return;
      }
      try {
        seekingRef.current = true;
        video.currentTime = target;
      } catch {
        seekingRef.current = false;
      }
    },
    [enabled, videoRef],
  );
}

export function useMagneticInteraction() {
  const onPointerMove = useCallback((event: React.PointerEvent<HTMLElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.innerWidth < 760) return;
    const node = event.currentTarget;
    const bounds = node.getBoundingClientRect();
    const x = event.clientX - (bounds.left + bounds.width / 2);
    const y = event.clientY - (bounds.top + bounds.height / 2);
    gsap.to(node, { x: x * 0.12, y: y * 0.12, duration: 0.35, ease: "power3.out", overwrite: true });
  }, []);

  const onPointerLeave = useCallback((event: React.PointerEvent<HTMLElement>) => {
    gsap.to(event.currentTarget, { x: 0, y: 0, duration: 0.55, ease: "elastic.out(1, 0.45)", overwrite: true });
  }, []);

  return { onPointerMove, onPointerLeave };
}
