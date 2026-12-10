"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { CeremonyStage } from "@/config/ceremony";
import { GoldenScissors } from "./GoldenScissors";

interface CeremonialRibbonProps {
  stage: CeremonyStage;
  isCut: boolean;
}

export function CeremonialRibbon({ stage, isCut }: CeremonialRibbonProps) {
  const showHalves = stage === "ready" || stage === "cutting";

  return (
    <div
      className="pointer-events-none relative mx-auto flex h-24 w-full items-center justify-center overflow-visible sm:h-28"
      aria-hidden="true"
    >
      <AnimatePresence>
        {showHalves && (
          <>
            {/* Left Ribbon Half */}
            <motion.div
              key="ribbon-left"
              className="silk-ribbon relative h-11 w-1/2 origin-left overflow-hidden sm:h-14"
              style={{
                clipPath: isCut
                  ? "polygon(0 0, 100% 0, 97% 50%, 100% 100%, 0 100%)"
                  : undefined,
              }}
              initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
              animate={
                isCut
                  ? {
                      x: -44,
                      y: [0, 18, 260],
                      rotate: [0, -6, -19],
                      opacity: [1, 1, 0],
                    }
                  : { x: 0, y: 0, rotate: 0, opacity: 1 }
              }
              exit={{ opacity: 0 }}
              transition={{
                duration: 1.25,
                delay: isCut ? 0.62 : 0,
                ease: [0.36, 0, 0.66, 1],
              }}
            >
              <div className="silk-shimmer absolute inset-0" />
            </motion.div>

            {/* Right Ribbon Half */}
            <motion.div
              key="ribbon-right"
              className="silk-ribbon relative h-11 w-1/2 origin-right overflow-hidden sm:h-14"
              style={{
                clipPath: isCut
                  ? "polygon(0 0, 100% 0, 100% 100%, 0 100%, 3% 50%)"
                  : undefined,
              }}
              initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
              animate={
                isCut
                  ? {
                      x: 44,
                      y: [0, 22, 275],
                      rotate: [0, 6, 20],
                      opacity: [1, 1, 0],
                    }
                  : { x: 0, y: 0, rotate: 0, opacity: 1 }
              }
              exit={{ opacity: 0 }}
              transition={{
                duration: 1.25,
                delay: isCut ? 0.62 : 0,
                ease: [0.36, 0, 0.66, 1],
              }}
            >
              <div className="silk-shimmer absolute inset-0" />
            </motion.div>

            {/* Decorative Central Silk Bow with Gold Edges */}
            <motion.div
              key="ribbon-bow"
              className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
              initial={{ scale: 1, y: 0, opacity: 1, rotate: 0 }}
              animate={
                isCut
                  ? {
                      scale: [1, 1.08, 0.86],
                      y: [0, -8, 220],
                      rotate: [0, 4, 16],
                      opacity: [1, 1, 0],
                    }
                  : { scale: 1, y: 0, opacity: 1, rotate: 0 }
              }
              exit={{ opacity: 0 }}
              transition={{
                duration: 1.05,
                delay: isCut ? 0.64 : 0,
                ease: [0.36, 0, 0.66, 1],
              }}
            >
              <svg
                viewBox="0 0 220 150"
                className="h-28 w-44 drop-shadow-[0_14px_24px_rgba(0,0,0,0.75)] sm:h-32 sm:w-52"
              >
                <defs>
                  <linearGradient id="bowSilk" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#d7253d" />
                    <stop offset="48%" stopColor="#9d1124" />
                    <stop offset="100%" stopColor="#580611" />
                  </linearGradient>
                  <linearGradient id="bowSilkShadow" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#700916" />
                    <stop offset="100%" stopColor="#b9192e" />
                  </linearGradient>
                  <linearGradient id="bowGold" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#fff1ba" />
                    <stop offset="45%" stopColor="#d4af37" />
                    <stop offset="100%" stopColor="#8b6516" />
                  </linearGradient>
                </defs>

                {/* Flowing tails */}
                <path
                  d="M96 76 L56 138 L78 130 L88 144 L106 84 Z"
                  fill="url(#bowSilkShadow)"
                  stroke="url(#bowGold)"
                  strokeWidth="2.2"
                />
                <path
                  d="M124 76 L164 138 L142 130 L132 144 L114 84 Z"
                  fill="url(#bowSilkShadow)"
                  stroke="url(#bowGold)"
                  strokeWidth="2.2"
                />

                {/* Left loop */}
                <path
                  d="M104 68 C74 28 24 22 20 56 C16 88 64 92 104 74 Z"
                  fill="url(#bowSilk)"
                  stroke="url(#bowGold)"
                  strokeWidth="2.6"
                />
                <path
                  d="M100 69 C78 46 44 46 38 60 C34 72 68 78 100 72 Z"
                  fill="rgba(40, 2, 8, 0.45)"
                />

                {/* Right loop */}
                <path
                  d="M116 68 C146 28 196 22 200 56 C204 88 156 92 116 74 Z"
                  fill="url(#bowSilk)"
                  stroke="url(#bowGold)"
                  strokeWidth="2.6"
                />
                <path
                  d="M120 69 C142 46 176 46 182 60 C186 72 152 78 120 72 Z"
                  fill="rgba(40, 2, 8, 0.45)"
                />

                {/* Center knot with gold seal */}
                <rect
                  x="95"
                  y="54"
                  width="30"
                  height="34"
                  rx="8"
                  fill="url(#bowSilk)"
                  stroke="url(#bowGold)"
                  strokeWidth="2.5"
                />
                <circle
                  cx="110"
                  cy="71"
                  r="8"
                  fill="url(#bowGold)"
                  stroke="#523907"
                  strokeWidth="1.2"
                />
              </svg>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <GoldenScissors active={stage === "cutting"} />
    </div>
  );
}
