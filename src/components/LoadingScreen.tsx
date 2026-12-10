"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";

type LoadingScreenProps = {
  isVisible: boolean;
  reduceMotion: boolean;
};

export default function LoadingScreen({
  isVisible,
  reduceMotion,
}: LoadingScreenProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="portfolio-loading-screen"
          className="fixed inset-0 z-[100] overflow-hidden bg-[image:var(--bg-header)]"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: "-2%" }}
          transition={{ duration: reduceMotion ? 0.15 : 0.55, ease: "easeInOut" }}
          role="status"
          aria-label="Chargement du portfolio"
          aria-live="polite"
        >
          <div className="absolute inset-x-0 top-[29%] flex flex-col items-center gap-[15vh] sm:gap-[9.5vh]">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: reduceMotion ? 0 : 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Image
                src="/text%20logo.svg"
                alt="Suzanne Kamara"
                width={831}
                height={302}
                preload
                className="h-auto w-[min(831px,82vw)] sm:w-[min(831px,57.3vw)]"
              />
            </motion.div>

            <div
              className="relative h-[clamp(28px,2.7vw,40px)] w-[min(392px,76vw)] overflow-hidden rounded-full border-2 border-[#a0dee0] sm:w-[min(392px,27.25vw)]"
              aria-hidden="true"
            >
              <motion.div
                className="absolute inset-y-1 left-0 w-1/3 rounded-full bg-[repeating-linear-gradient(130deg,#a0dee0_0px_12px,#f9dcdc_12px_24px,transparent_24px_32px)]"
                initial={{ x: reduceMotion ? "0%" : "-120%" }}
                animate={
                  reduceMotion
                    ? { x: "0%" }
                    : { x: ["-120%", "320%"] }
                }
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { duration: 1.15, repeat: Infinity, ease: "linear" }
                }
              />
            </div>
          </div>

          <p className="absolute bottom-[7.5%] left-[3.7%] text-[clamp(0.75rem,1.67vw,1.5rem)] italic text-[#fff7dd]">
            Copyright ©Suzanne KAMARA
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
