"use client";

import { gsap } from "gsap";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type LoadingScreenProps = {
  isVisible: boolean;
  reduceMotion: boolean;
};

export default function LoadingScreen({
  isVisible,
  reduceMotion,
}: LoadingScreenProps) {
  const [hasExited, setHasExited] = useState(false);
  const shouldRender = isVisible || !hasExited;
  const screenRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const progressAssetRef = useRef<HTMLObjectElement>(null);

  useEffect(() => {
    const screen = screenRef.current;
    if (!shouldRender || !screen) {
      return;
    }

    const context = gsap.context(() => {
      if (!isVisible) {
        gsap.to(screen, {
          autoAlpha: 0,
          yPercent: reduceMotion ? 0 : -2,
          duration: reduceMotion ? 0.15 : 0.55,
          ease: "power2.inOut",
          onComplete: () => setHasExited(true),
        });
        return;
      }

      gsap.set(screen, { autoAlpha: 1, yPercent: 0 });
      if (reduceMotion) {
        return;
      }

      gsap
        .timeline()
        .fromTo(
          logoRef.current,
          { autoAlpha: 0, y: 18, scale: 0.97 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            ease: "power3.out",
          },
        )
        .fromTo(
          progressRef.current,
          { autoAlpha: 0, y: 8 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.45,
            ease: "power2.out",
          },
          "-=0.15",
        );
    }, screen);

    return () => context.revert();
  }, [isVisible, reduceMotion, shouldRender]);

  useEffect(() => {
    if (!isVisible || !shouldRender || reduceMotion) {
      return;
    }

    const progressAsset = progressAssetRef.current;
    if (!progressAsset) {
      return;
    }

    let animation: gsap.core.Tween | null = null;
    const animateStripes = () => {
      const stripes =
        progressAsset.contentDocument?.querySelectorAll<SVGPathElement>("path");
      if (!stripes?.length || animation) {
        return;
      }

      animation = gsap.fromTo(
        stripes,
        { x: 0, autoAlpha: 1 },
        {
          x: 215,
          autoAlpha: 0,
          duration: 1.2,
          ease: "none",
          repeat: -1,
          repeatDelay: 0.08,
        },
      );
    };

    animateStripes();
    progressAsset.addEventListener("load", animateStripes);

    return () => {
      progressAsset.removeEventListener("load", animateStripes);
      animation?.kill();
    };
  }, [isVisible, reduceMotion, shouldRender]);

  if (!shouldRender) {
    return null;
  }

  return (
    <div
      ref={screenRef}
      className="fixed inset-0 z-[100] overflow-hidden bg-[image:var(--bg-header)]"
      role="status"
      aria-label="Chargement du portfolio"
      aria-live="polite"
    >
      <div className="absolute inset-x-0 top-[29%] flex flex-col items-center gap-[15vh] sm:gap-[9.5vh]">
        <div
          ref={logoRef}
          style={
            reduceMotion
              ? undefined
              : { opacity: 0, transform: "translateY(18px) scale(0.97)" }
          }
        >
          <Image
            src="/text%20logo.svg"
            alt="Suzanne Kamara"
            width={831}
            height={302}
            preload
            className="h-auto w-[min(831px,82vw)] sm:w-[min(831px,57.3vw)]"
          />
        </div>

        <div
          ref={progressRef}
          className="relative aspect-[10.07/1] w-[min(392px,76vw)] sm:w-[min(392px,27.25vw)]"
          aria-hidden="true"
        >
          <object
            ref={progressAssetRef}
            className="absolute inset-0 block size-full"
            data="/loading-progress.svg"
            type="image/svg+xml"
            tabIndex={-1}
            aria-hidden="true"
          />
        </div>
      </div>

      <p className="absolute bottom-[7.5%] left-[3.7%] text-[clamp(0.75rem,1.67vw,1.5rem)] italic text-[#fff7dd]">
        Copyright ©Suzanne KAMARA
      </p>
    </div>
  );
}
