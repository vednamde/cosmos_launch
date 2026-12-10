"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { CeremonyStage } from "@/config/ceremony";

export function OfficialEmblem({ stage }: { stage: CeremonyStage }) {
  const illuminated = stage === "inaugurated" || stage === "entering";

  return (
    <motion.div
      className="relative mx-auto flex items-center justify-center"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{
        opacity: 1,
        scale: illuminated ? 1.08 : 1,
      }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Ambient golden radial bloom */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute rounded-full blur-3xl"
        animate={{
          width: illuminated ? 340 : 220,
          height: illuminated ? 340 : 220,
          opacity: illuminated ? 0.65 : 0.28,
        }}
        transition={{ duration: 1.1, ease: "easeOut" }}
        style={{
          background:
            "radial-gradient(circle, rgba(243,213,122,0.55) 0%, rgba(212,175,55,0.22) 44%, transparent 72%)",
        }}
      />

      {/* Precision rotating aerospace degree ring */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute h-44 w-44 rounded-full border border-[#d4af37]/30 sm:h-52 sm:w-52"
        animate={{ rotate: 360 }}
        transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
      >
        <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#f5dc93] shadow-[0_0_10px_#f5dc93]" />
        <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#d4af37]/70" />
      </motion.div>

      {/* Secondary fine ring */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute h-38 w-38 rounded-full border transition-all duration-1000 sm:h-46 sm:w-46 ${
          illuminated
            ? "border-[#f6e19b]/60 shadow-[0_0_50px_rgba(212,175,55,0.38)]"
            : "border-[#d4af37]/25"
        }`}
      />

      {/* Official Cosmos Defence Equipments Emblem */}
      <div
        className={`relative h-32 w-32 overflow-hidden rounded-full border-2 bg-[#070d19] transition-all duration-1000 sm:h-40 sm:w-40 ${
          illuminated
            ? "border-[#f6e29c] shadow-[0_0_60px_rgba(212,175,55,0.52),inset_0_0_24px_rgba(212,175,55,0.28)]"
            : "border-[#d4af37]/65 shadow-[0_14px_45px_rgba(0,0,0,0.85)]"
        }`}
      >
        <Image
          src="/images/firefly.webp"
          alt="Cosmos Defence Equipments Pvt. Ltd. Official Emblem"
          fill
          priority
          sizes="(max-width: 640px) 128px, 160px"
          className="scale-[1.09] object-cover"
        />
      </div>
    </motion.div>
  );
}
