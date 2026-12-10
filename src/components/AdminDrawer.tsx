"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Lock,
  Maximize2,
  Minimize2,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Unlock,
  X,
} from "lucide-react";
import {
  CEREMONY_CONFIG,
  type CeremonyMode,
  type CeremonyStage,
} from "@/config/ceremony";

interface AdminDrawerProps {
  open: boolean;
  onClose: () => void;
  unlocked: boolean;
  onUnlock: () => void;
  onLock: () => void;
  mode: CeremonyMode;
  onChangeMode: (mode: CeremonyMode) => void;
  armedForLaunch: boolean;
  onToggleArm: (armed: boolean) => void;
  activationConfirmed: boolean;
  onToggleActivation: (confirmed: boolean) => void;
  presentationMode: boolean;
  onTogglePresentation: () => void;
  stage: CeremonyStage;
  onResetCeremony: () => void;
}

export function AdminDrawer({
  open,
  onClose,
  unlocked,
  onUnlock,
  onLock,
  mode,
  onChangeMode,
  armedForLaunch,
  onToggleArm,
  activationConfirmed,
  onToggleActivation,
  presentationMode,
  onTogglePresentation,
  stage,
  onResetCeremony,
}: AdminDrawerProps) {
  const [pin, setPin] = useState("");
  const [pinError, setPinError] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (pin.trim() === CEREMONY_CONFIG.adminPin) {
      setPinError(false);
      setPin("");
      onUnlock();
    } else {
      setPinError(true);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-end bg-black/70 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Ceremony Administration & Rehearsal Controls"
            className="relative flex h-full w-full max-w-md flex-col border-l border-[#d4af37]/30 bg-[#070b14]/95 p-6 text-[#f6f2e8] shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#d4af37]/20 pb-4">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-[#d4af37]" />
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.22em] text-[#d4af37] uppercase">
                    Ceremony Operations
                  </p>
                  <h2 className="text-sm font-semibold text-[#f6f2e8]">
                    Protected Admin &amp; Rehearsal Mode
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close control panel"
                className="rounded-full border border-white/15 p-2 text-white/70 transition hover:border-[#d4af37]/60 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 flex-1 space-y-6 overflow-y-auto pr-1">
              {!unlocked ? (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-4 rounded-xl border border-[#d4af37]/25 bg-[#0c1220] p-5"
                >
                  <div className="flex items-center gap-2 text-xs font-medium text-[#f3d98b]">
                    <Lock className="h-4 w-4" />
                    <span>Enter Operator Passcode to Unlock Controls</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#a9b3c4]">
                    Admin protection prevents accidental ribbon cutting or live
                    status changes while preparing the inauguration stage.
                  </p>
                  <div>
                    <label htmlFor="admin-pin" className="sr-only">
                      Operator Passcode
                    </label>
                    <input
                      id="admin-pin"
                      type="password"
                      value={pin}
                      onChange={(e) => {
                        setPin(e.target.value);
                        setPinError(false);
                      }}
                      placeholder="Enter passcode"
                      autoFocus
                      className="w-full rounded-lg border border-white/15 bg-[#04070e] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#d4af37] focus:outline-none"
                    />
                    {pinError && (
                      <p className="mt-1.5 text-xs text-rose-400">
                        Incorrect passcode. Check README or NEXT_PUBLIC_ADMIN_PIN.
                      </p>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="gold-cta w-full rounded-lg px-4 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#171104] uppercase"
                  >
                    Unlock Admin Mode
                  </button>
                </form>
              ) : (
                <>
                  {/* Mode Switcher */}
                  <div className="space-y-3 rounded-xl border border-[#d4af37]/25 bg-[#0c1220] p-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#d4af37] uppercase">
                        Ceremony Mode
                      </span>
                      <button
                        type="button"
                        onClick={onLock}
                        className="inline-flex items-center gap-1 text-[11px] text-white/60 hover:text-white"
                      >
                        <Unlock className="h-3.5 w-3.5" /> Lock Panel
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => onChangeMode("rehearsal")}
                        className={`rounded-lg border px-3 py-2.5 text-xs font-medium transition ${
                          mode === "rehearsal"
                            ? "border-[#d4af37] bg-[#d4af37]/15 text-[#f7e3a1]"
                            : "border-white/10 bg-white/5 text-white/70 hover:border-white/25"
                        }`}
                      >
                        Rehearsal Mode
                      </button>
                      <button
                        type="button"
                        onClick={() => onChangeMode("live")}
                        className={`rounded-lg border px-3 py-2.5 text-xs font-medium transition ${
                          mode === "live"
                            ? "border-[#d4af37] bg-[#d4af37]/15 text-[#f7e3a1]"
                            : "border-white/10 bg-white/5 text-white/70 hover:border-white/25"
                        }`}
                      >
                        Live Ceremony
                      </button>
                    </div>
                    <p className="text-[11px] leading-relaxed text-[#a9b3c4]">
                      {mode === "rehearsal"
                        ? "Rehearsal Mode lets you test and reset all ribbon-cutting animations safely without affecting live activation."
                        : "Live Ceremony Mode protects the stage until armed below."}
                    </p>
                  </div>

                  {/* Accidental Launch Protection */}
                  {mode === "live" && (
                    <div className="space-y-3 rounded-xl border border-[#d4af37]/25 bg-[#0c1220] p-4">
                      <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#d4af37] uppercase">
                        Stage Safety Lock
                      </span>
                      <label className="flex cursor-pointer items-start gap-3">
                        <input
                          type="checkbox"
                          checked={armedForLaunch}
                          onChange={(e) => onToggleArm(e.target.checked)}
                          className="mt-0.5 h-4 w-4 accent-[#d4af37]"
                        />
                        <span className="text-xs leading-relaxed text-white/85">
                          <strong className="block text-[#f7e3a1]">
                            Arm Launch Button for VIP
                          </strong>
                          Allow single-click ribbon cutting on the main stage.
                          Keep unchecked until ready to present.
                        </span>
                      </label>
                    </div>
                  )}

                  {/* Separate Website Activation Confirmation */}
                  <div className="space-y-3 rounded-xl border border-white/15 bg-[#0c1220] p-4">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#d4af37]" />
                      <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#d4af37] uppercase">
                        Website Activation Status
                      </span>
                    </div>
                    <label className="flex cursor-pointer items-start gap-3">
                      <input
                        type="checkbox"
                        checked={activationConfirmed}
                        onChange={(e) => onToggleActivation(e.target.checked)}
                        className="mt-0.5 h-4 w-4 accent-[#d4af37]"
                      />
                      <span className="text-xs leading-relaxed text-white/85">
                        <strong className="block text-white">
                          Confirm {CEREMONY_CONFIG.destinationUrl} is Live
                        </strong>
                        Kept separate from the visual ceremony. Only check this
                        once DNS/hosting activation has been verified.
                      </span>
                    </label>
                  </div>

                  {/* Presentation & Reset Controls */}
                  <div className="space-y-2.5 rounded-xl border border-white/15 bg-[#0c1220] p-4">
                    <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#d4af37] uppercase">
                      Stage Controls
                    </span>

                    <button
                      type="button"
                      onClick={onTogglePresentation}
                      className="flex w-full items-center justify-between rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-medium text-white transition hover:border-[#d4af37]/50"
                    >
                      <span className="flex items-center gap-2">
                        {presentationMode ? (
                          <Minimize2 className="h-4 w-4 text-[#d4af37]" />
                        ) : (
                          <Maximize2 className="h-4 w-4 text-[#d4af37]" />
                        )}
                        {presentationMode
                          ? "Exit Presentation Mode"
                          : "Enter Full-Screen Presentation"}
                      </span>
                      <span className="font-mono-tech text-[10px] text-white/50">
                        KEY: F
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={onResetCeremony}
                      disabled={stage === "ready"}
                      className="flex w-full items-center justify-between rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-medium text-white transition hover:border-[#d4af37]/50 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <span className="flex items-center gap-2">
                        <RotateCcw className="h-4 w-4 text-[#d4af37]" />
                        Reset Ribbon &amp; Ceremony
                      </span>
                      <span className="font-mono-tech text-[10px] text-white/50">
                        {mode === "rehearsal" ? "SAFE" : "STAGE"}
                      </span>
                    </button>
                  </div>

                  <div className="rounded-lg border border-white/10 bg-black/30 p-3 text-[11px] text-[#9aa5b6]">
                    <div className="flex items-center gap-1.5 font-medium text-[#f7e3a1]">
                      <Sparkles className="h-3.5 w-3.5" />
                      Destination Configured
                    </div>
                    <p className="mt-1 font-mono-tech text-[11px] text-white/80">
                      {CEREMONY_CONFIG.destinationUrl}
                    </p>
                  </div>
                </>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
