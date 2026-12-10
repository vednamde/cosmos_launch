"use client";

import { motion } from "framer-motion";

interface GoldenScissorsProps {
  active: boolean;
}

export function GoldenScissors({ active }: GoldenScissorsProps) {
  if (!active) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-1/2 z-40 -translate-x-1/2 -translate-y-1/2"
      initial={{ x: 160, y: -110, opacity: 0, scale: 0.72, rotate: -18 }}
      animate={{
        x: [160, 12, 12, -16, -90],
        y: [-110, -8, -4, 10, 65],
        opacity: [0, 1, 1, 1, 0],
        scale: [0.72, 1.06, 1.08, 1.02, 0.85],
        rotate: [-18, -6, -2, 8, 18],
      }}
      transition={{
        duration: 1.35,
        times: [0, 0.36, 0.54, 0.74, 1],
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="relative h-28 w-28 sm:h-36 sm:w-36 drop-shadow-[0_14px_26px_rgba(0,0,0,0.8)]">
        {/* Metallic glint flash right at the moment of cut */}
        <motion.div
          className="absolute left-4 top-1/2 h-14 w-14 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,248,205,0.95)_0%,rgba(212,175,55,0.5)_35%,transparent_72%)]"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 1.8, 0], opacity: [0, 1, 0] }}
          transition={{ duration: 0.45, delay: 0.56, ease: "easeOut" }}
        />

        <svg viewBox="0 0 180 180" className="h-full w-full overflow-visible">
          <defs>
            <linearGradient id="goldBladeTop" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fff4c4" />
              <stop offset="40%" stopColor="#d4af37" />
              <stop offset="78%" stopColor="#8d6818" />
              <stop offset="100%" stopColor="#f3d889" />
            </linearGradient>
            <linearGradient id="goldBladeBottom" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#9c7520" />
              <stop offset="45%" stopColor="#f7e29c" />
              <stop offset="100%" stopColor="#b88923" />
            </linearGradient>
          </defs>

          {/* Upper blade + handle */}
          <motion.g
            style={{ transformOrigin: "82px 90px" }}
            initial={{ rotate: -22 }}
            animate={{ rotate: [-22, -26, 2, 2, -8] }}
            transition={{
              duration: 1.35,
              times: [0, 0.34, 0.56, 0.72, 1],
              ease: "easeInOut",
            }}
          >
            <path
              d="M84 88 L20 68 C13 66 10 71 14 75 L78 96 Z"
              fill="url(#goldBladeTop)"
              stroke="#5c4209"
              strokeWidth="1.2"
            />
            <path
              d="M82 90 L122 68"
              stroke="url(#goldBladeTop)"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            <ellipse
              cx="138"
              cy="58"
              rx="18"
              ry="13"
              transform="rotate(-24 138 58)"
              fill="none"
              stroke="url(#goldBladeTop)"
              strokeWidth="6.5"
            />
          </motion.g>

          {/* Lower blade + handle */}
          <motion.g
            style={{ transformOrigin: "82px 90px" }}
            initial={{ rotate: 22 }}
            animate={{ rotate: [22, 26, -2, -2, 8] }}
            transition={{
              duration: 1.35,
              times: [0, 0.34, 0.56, 0.72, 1],
              ease: "easeInOut",
            }}
          >
            <path
              d="M84 92 L20 112 C13 114 10 109 14 105 L78 84 Z"
              fill="url(#goldBladeBottom)"
              stroke="#5c4209"
              strokeWidth="1.2"
            />
            <path
              d="M82 90 L122 112"
              stroke="url(#goldBladeBottom)"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            <ellipse
              cx="138"
              cy="122"
              rx="18"
              ry="13"
              transform="rotate(24 138 122)"
              fill="none"
              stroke="url(#goldBladeBottom)"
              strokeWidth="6.5"
            />
          </motion.g>

          {/* Center brass pivot */}
          <circle cx="82" cy="90" r="5" fill="#fff2bc" stroke="#6f4f0e" strokeWidth="1.5" />
        </svg>
      </div>
    </motion.div>
  );
}
