"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ExternalLink,
  Lock,
  Maximize2,
  Minimize2,
  RotateCcw,
  Scissors,
  Shield,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  CEREMONY_CONFIG,
  type CeremonyMode,
  type CeremonyStage,
} from "@/config/ceremony";
import {
  playCeremonialFanfare,
  playScissorsSnip,
  playTransitionTone,
} from "@/lib/ceremonyAudio";
import { AtmosphericCanvas } from "./AtmosphericCanvas";
import { OfficialEmblem } from "./OfficialEmblem";
import { CeremonialRibbon } from "./CeremonialRibbon";
import { AdminDrawer } from "./AdminDrawer";

const GOLD_CONFETTI_COLORS = [
  "#f7e3a1",
  "#d4af37",
  "#fff5cc",
  "#b88923",
  "#c61f35",
];

export function InaugurationStage() {
  const [stage, setStage] = useState<CeremonyStage>("ready");
  const [isCut, setIsCut] = useState(false);
  const [muted, setMuted] = useState(false);
  const [mode, setMode] = useState<CeremonyMode>("live");
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [armedForLaunch, setArmedForLaunch] = useState(false);
  const [activationConfirmed, setActivationConfirmed] = useState(false);
  const [presentationMode, setPresentationMode] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [lockedNotice, setLockedNotice] = useState(false);
  const [rehearsalEntered, setRehearsalEntered] = useState(false);

  const timersRef = useRef<number[]>([]);
  const noticeTimerRef = useRef<number | null>(null);

  const clearCeremonyTimers = useCallback(() => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      clearCeremonyTimers();
      if (noticeTimerRef.current !== null) {
        window.clearTimeout(noticeTimerRef.current);
      }
    };
  }, [clearCeremonyTimers]);

  const toggleFullscreen = useCallback(async () => {
    if (typeof document === "undefined") return;
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        setPresentationMode(true);
      } else {
        await document.exitFullscreen();
        setPresentationMode(false);
      }
    } catch {
      setPresentationMode((prev) => !prev);
    }
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => {
      if (!document.fullscreenElement) {
        setPresentationMode(false);
      }
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === "a") {
        event.preventDefault();
        setAdminOpen((prev) => !prev);
      } else if (event.key.toLowerCase() === "f" && !event.ctrlKey && !event.metaKey) {
        event.preventDefault();
        void toggleFullscreen();
      } else if (event.key.toLowerCase() === "m" && !event.ctrlKey && !event.metaKey) {
        event.preventDefault();
        setMuted((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [toggleFullscreen]);

  const fireCelebrationConfetti = useCallback(() => {
    const baseOptions = {
      colors: GOLD_CONFETTI_COLORS,
      disableForReducedMotion: true,
      zIndex: 45,
    };

    void confetti({
      ...baseOptions,
      particleCount: 85,
      spread: 78,
      startVelocity: 46,
      origin: { x: 0.5, y: 0.54 },
      scalar: 1.05,
    });

    const t1 = window.setTimeout(() => {
      void confetti({
        ...baseOptions,
        particleCount: 55,
        angle: 60,
        spread: 62,
        startVelocity: 50,
        origin: { x: 0.08, y: 0.65 },
      });
      void confetti({
        ...baseOptions,
        particleCount: 55,
        angle: 120,
        spread: 62,
        startVelocity: 50,
        origin: { x: 0.92, y: 0.65 },
      });
    }, 280);

    const t2 = window.setTimeout(() => {
      void confetti({
        ...baseOptions,
        particleCount: 45,
        spread: 110,
        startVelocity: 32,
        gravity: 0.72,
        ticks: 260,
        origin: { x: 0.5, y: 0.35 },
        scalar: 0.9,
      });
    }, 680);

    timersRef.current.push(t1, t2);
  }, []);

  const handleLaunchClick = () => {
    if (stage !== "ready") return;

    // Prevent accidental launch unless armed in live mode or in rehearsal mode
    if (mode === "live" && !armedForLaunch) {
      setLockedNotice(true);
      if (noticeTimerRef.current !== null) {
        window.clearTimeout(noticeTimerRef.current);
      }
      noticeTimerRef.current = window.setTimeout(() => {
        setLockedNotice(false);
      }, 4500);
      return;
    }

    setLockedNotice(false);
    clearCeremonyTimers();
    setStage("cutting");

    // 1. Scissors close & snip the silk ribbon
    const cutTimer = window.setTimeout(() => {
      setIsCut(true);
      playScissorsSnip(muted);
    }, 580);

    // 2. Confetti & ceremonial fanfare
    const celebrateTimer = window.setTimeout(() => {
      playCeremonialFanfare(muted);
      fireCelebrationConfetti();
    }, 820);

    // 3. Reveal inaugurated message & emblem glow
    const revealTimer = window.setTimeout(() => {
      setStage("inaugurated");
    }, 1450);

    timersRef.current.push(cutTimer, celebrateTimer, revealTimer);
  };

  const handleResetCeremony = useCallback(() => {
    clearCeremonyTimers();
    setIsCut(false);
    setRehearsalEntered(false);
    setStage("ready");
  }, [clearCeremonyTimers]);

  const handleModeChange = (nextMode: CeremonyMode) => {
    setMode(nextMode);
    if (nextMode === "rehearsal") {
      setLockedNotice(false);
    }
    handleResetCeremony();
  };

  const handleEnterWebsite = () => {
    if (stage !== "inaugurated") return;
    playTransitionTone(muted);
    setStage("entering");

    const navTimer = window.setTimeout(() => {
      if (mode === "rehearsal") {
        setRehearsalEntered(true);
      } else {
        window.location.assign(CEREMONY_CONFIG.destinationUrl);
      }
    }, 1350);

    timersRef.current.push(navTimer);
  };

  const canLaunch = mode === "rehearsal" || armedForLaunch;

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#03050a] text-[#f6f2e8]">
      {/* Deep aerospace/defence layered backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 35%, rgba(17, 33, 66, 0.72) 0%, rgba(10, 14, 24, 0.92) 55%, #03050a 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="defence-grid pointer-events-none fixed inset-0 z-0 opacity-65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_50%_42%,rgba(212,175,55,0.13),transparent_58%)]"
      />

      {/* Ambient golden particle field */}
      <AtmosphericCanvas stage={stage} />

      {/* Ceremonial corner framing brackets */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-4 z-10 sm:inset-7"
      >
        <span className="absolute left-0 top-0 h-7 w-7 border-l border-t border-[#d4af37]/35" />
        <span className="absolute right-0 top-0 h-7 w-7 border-r border-t border-[#d4af37]/35" />
        <span className="absolute bottom-0 left-0 h-7 w-7 border-b border-l border-[#d4af37]/35" />
        <span className="absolute bottom-0 right-0 h-7 w-7 border-b border-r border-[#d4af37]/35" />
      </div>

      {/* Top operator & utility bar (auto-dims in presentation mode until hovered) */}
      <header
        className={`fixed inset-x-0 top-0 z-30 flex items-center justify-between px-6 py-5 transition-opacity duration-500 sm:px-10 ${
          presentationMode
            ? "opacity-0 hover:opacity-100 focus-within:opacity-100"
            : "opacity-100"
        }`}
      >
        {/* Left status indicator */}
        <div className="flex items-center gap-2.5 rounded-full border border-[#d4af37]/25 bg-[#070b14]/75 px-3.5 py-1.5 backdrop-blur-md">
          <span
            className={`h-2 w-2 rounded-full ${
              mode === "rehearsal"
                ? "bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]"
                : armedForLaunch
                  ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"
                  : "bg-[#d4af37]/70"
            }`}
          />
          <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#e5dcc6] uppercase">
            {mode === "rehearsal"
              ? "Rehearsal Mode"
              : armedForLaunch
                ? "Stage Armed"
                : "Protected Standby"}
          </span>
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          {mode === "rehearsal" && stage !== "ready" && (
            <button
              type="button"
              onClick={handleResetCeremony}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/35 bg-[#070b14]/80 px-3.5 py-2 text-[11px] font-medium tracking-[0.12em] text-[#f7e3a1] uppercase backdrop-blur-md transition hover:border-[#d4af37] hover:bg-[#d4af37]/15"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMuted((prev) => !prev)}
            aria-label={muted ? "Unmute ceremony audio" : "Mute ceremony audio"}
            title={muted ? "Unmute Audio (M)" : "Mute Audio (M)"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#d4af37]/25 bg-[#070b14]/80 text-[#e8dfc9] backdrop-blur-md transition hover:border-[#d4af37]/70 hover:text-[#f7e3a1]"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => void toggleFullscreen()}
            aria-label={
              presentationMode
                ? "Exit full-screen presentation mode"
                : "Enter full-screen presentation mode"
            }
            title="Presentation Mode (F)"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#d4af37]/25 bg-[#070b14]/80 text-[#e8dfc9] backdrop-blur-md transition hover:border-[#d4af37]/70 hover:text-[#f7e3a1]"
          >
            {presentationMode ? (
              <Minimize2 className="h-4 w-4" />
            ) : (
              <Maximize2 className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setAdminOpen(true)}
            aria-label="Open protected admin and rehearsal controls"
            title="Admin & Rehearsal Controls (Ctrl+Shift+A)"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/30 bg-[#070b14]/80 px-3 py-2 text-[11px] font-medium tracking-[0.14em] text-[#e8dfc9] uppercase backdrop-blur-md transition hover:border-[#d4af37]/80 hover:text-[#f7e3a1]"
          >
            <Shield className="h-3.5 w-3.5 text-[#d4af37]" />
            <span className="hidden sm:inline">Admin</span>
          </button>
        </div>
      </header>

      {/* Main Ceremonial Stage */}
      <main className="relative z-20 flex min-h-screen w-full flex-col items-center justify-center px-4 py-20 sm:px-8">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
          {/* Official Cosmos Defence Emblem */}
          <div className="mb-6 sm:mb-8">
            <OfficialEmblem stage={stage} />
          </div>

          {/* Pre-cut & Cutting Copy vs Post-Cut Celebration */}
          <AnimatePresence mode="wait">
            {stage === "ready" || stage === "cutting" ? (
              <motion.div
                key="pre-launch-stage"
                className="flex w-full flex-col items-center"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16, transition: { duration: 0.45 } }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Eyebrow */}
                <div className="mb-3 flex items-center gap-3 sm:gap-4">
                  <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#d4af37]/75 sm:w-14" />
                  <p className="font-mono-tech text-[10px] font-semibold tracking-[0.28em] text-[#e3c36b] uppercase sm:text-xs">
                    {CEREMONY_CONFIG.copy.ceremonyTitle}
                  </p>
                  <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#d4af37]/75 sm:w-14" />
                </div>

                {/* Company Name */}
                <h1 className="font-display text-gold-metallic text-2xl font-bold tracking-[0.12em] sm:text-4xl md:text-5xl">
                  {CEREMONY_CONFIG.copy.companyName}
                </h1>

                {/* Tagline */}
                <p className="mt-3 text-sm font-medium tracking-[0.14em] text-[#d6cbb2] uppercase sm:text-base">
                  {CEREMONY_CONFIG.copy.tagline}
                </p>

                {/* Heartfelt Dedication */}
                <div className="mt-5 max-w-2xl rounded-full border border-[#d4af37]/20 bg-[#090e1a]/70 px-5 py-2.5 backdrop-blur-md sm:px-7">
                  <p className="font-editorial text-base italic tracking-wide text-[#f2ead7] sm:text-lg">
                    &ldquo;{CEREMONY_CONFIG.copy.dedication}&rdquo;
                  </p>
                </div>

                {/* Luxurious Red Silk Ribbon with Golden Edges & Bow */}
                <div className="my-5 w-screen sm:my-7">
                  <CeremonialRibbon stage={stage} isCut={isCut} />
                </div>

                {/* Prominent Launch Button */}
                <div className="mt-1 flex flex-col items-center gap-3">
                  <motion.button
                    type="button"
                    onClick={handleLaunchClick}
                    disabled={stage === "cutting"}
                    whileHover={stage === "ready" ? { scale: 1.025 } : undefined}
                    whileTap={stage === "ready" ? { scale: 0.98 } : undefined}
                    className={`gold-cta group relative inline-flex items-center gap-3 rounded-full px-8 py-4 text-xs font-bold tracking-[0.18em] text-[#171104] uppercase sm:px-10 sm:py-4.5 sm:text-sm ${
                      stage === "cutting" ? "cursor-wait opacity-75" : "cursor-pointer"
                    }`}
                  >
                    {!canLaunch ? (
                      <Lock className="h-4 w-4 text-[#3b2904]" />
                    ) : (
                      <Scissors className="h-4 w-4 text-[#3b2904] transition-transform duration-300 group-hover:rotate-[-14deg]" />
                    )}
                    <span>{CEREMONY_CONFIG.copy.launchCta}</span>
                  </motion.button>

                  {/* Accidental-launch safety notice when in locked Live Mode */}
                  <AnimatePresence>
                    {lockedNotice && (
                      <motion.div
                        role="status"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        className="flex flex-wrap items-center justify-center gap-2 rounded-xl border border-[#d4af37]/35 bg-[#0b1220]/90 px-4 py-2.5 text-xs text-[#efe5cb] shadow-xl backdrop-blur-md"
                      >
                        <Lock className="h-3.5 w-3.5 text-[#d4af37]" />
                        <span>
                          Protected Mode active to prevent accidental launch.
                        </span>
                        <button
                          type="button"
                          onClick={() => setAdminOpen(true)}
                          className="font-semibold text-[#f7e3a1] underline underline-offset-4 hover:text-white"
                        >
                          Open Admin Controls
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="inaugurated-stage"
                className="flex w-full max-w-3xl flex-col items-center"
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="mb-3 flex items-center gap-3 sm:gap-4">
                  <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#f3d889] sm:w-16" />
                  <p className="font-mono-tech text-xs font-semibold tracking-[0.34em] text-[#f3d889] uppercase">
                    {CEREMONY_CONFIG.copy.postCutEyebrow}
                  </p>
                  <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#f3d889] sm:w-16" />
                </div>

                <h1 className="font-display text-gold-metallic text-3xl font-bold tracking-[0.09em] sm:text-5xl md:text-6xl">
                  {CEREMONY_CONFIG.copy.postCutTitle}
                </h1>

                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#e6dfd0] sm:text-lg">
                  {CEREMONY_CONFIG.copy.postCutSubtitle}
                </p>

                {/* Honest Activation Status (never claims website is live unless confirmed) */}
                <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#d4af37]/30 bg-[#090f1d]/80 px-4 py-1.5 text-[11px] tracking-[0.14em] text-[#d6cbb2] uppercase backdrop-blur-md">
                  <Sparkles className="h-3.5 w-3.5 text-[#d4af37]" />
                  <span>
                    {mode === "rehearsal"
                      ? "Rehearsal Complete — Live Website Unaffected"
                      : activationConfirmed
                        ? `Official Website Active — ${CEREMONY_CONFIG.destinationUrl}`
                        : "Ceremony Complete — Awaiting Final Activation Confirmation"}
                  </span>
                </div>

                <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                  <motion.button
                    type="button"
                    onClick={handleEnterWebsite}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    className="gold-cta inline-flex cursor-pointer items-center gap-3 rounded-full px-9 py-4 text-xs font-bold tracking-[0.2em] text-[#171104] uppercase sm:text-sm"
                  >
                    <span>{CEREMONY_CONFIG.copy.enterCta}</span>
                    <ArrowRight className="h-4 w-4 text-[#3b2904]" />
                  </motion.button>

                  {mode === "rehearsal" && (
                    <button
                      type="button"
                      onClick={handleResetCeremony}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#0b1220]/75 px-6 py-4 text-xs font-semibold tracking-[0.16em] text-[#f3d889] uppercase backdrop-blur-md transition hover:border-[#d4af37] hover:bg-[#d4af37]/15"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Replay Rehearsal</span>
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Immersive Golden Portal Transition Overlay when clicking "Enter Website" */}
      <AnimatePresence>
        {stage === "entering" && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#03050a] px-6 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(243,213,122,0.38)_0%,rgba(212,175,55,0.12)_45%,transparent_72%)] blur-3xl"
              initial={{ scale: 0.6, opacity: 0.2 }}
              animate={{ scale: 1.5, opacity: 0.85 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            />

            <OfficialEmblem stage="entering" />

            <motion.p
              className="font-mono-tech mt-8 text-xs tracking-[0.3em] text-[#f3d889] uppercase"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {rehearsalEntered
                ? "Rehearsal Transition Complete"
                : "Entering Cosmos Defence Equipments"}
            </motion.p>

            <motion.p
              className="mt-2 font-mono-tech text-xs text-white/60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
            >
              {CEREMONY_CONFIG.destinationUrl}
            </motion.p>

            {rehearsalEntered && (
              <motion.div
                className="mt-7 flex flex-wrap items-center justify-center gap-3"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <a
                  href={CEREMONY_CONFIG.destinationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gold-cta inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold tracking-[0.16em] text-[#171104] uppercase"
                >
                  <span>Open Destination</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={handleResetCeremony}
                  className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#0b1220] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#f3d889] uppercase hover:border-[#d4af37]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Return to Ceremony</span>
                </button>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Protected Admin & Rehearsal Control Drawer */}
      <AdminDrawer
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        unlocked={adminUnlocked}
        onUnlock={() => setAdminUnlocked(true)}
        onLock={() => setAdminUnlocked(false)}
        mode={mode}
        onChangeMode={handleModeChange}
        armedForLaunch={armedForLaunch}
        onToggleArm={(armed) => {
          setArmedForLaunch(armed);
          if (armed) setLockedNotice(false);
        }}
        activationConfirmed={activationConfirmed}
        onToggleActivation={setActivationConfirmed}
        presentationMode={presentationMode}
        onTogglePresentation={() => void toggleFullscreen()}
        stage={stage}
        onResetCeremony={handleResetCeremony}
      />
    </div>
  );
}
