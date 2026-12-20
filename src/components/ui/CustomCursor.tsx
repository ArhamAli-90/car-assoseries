"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorMode = "default" | "label" | "magnetic" | "blueprint";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [label, setLabel] = useState("");
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const dotX = useSpring(rawX, { stiffness: 950, damping: 44, mass: 0.25 });
  const dotY = useSpring(rawY, { stiffness: 950, damping: 44, mass: 0.25 });

  const ringX = useSpring(rawX, { stiffness: 250, damping: 26, mass: 0.5 });
  const ringY = useSpring(rawY, { stiffness: 250, damping: 26, mass: 0.5 });

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);
    document.body.classList.add("custom-cursor-active");

    const handleMove = (e: PointerEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const blueprintTarget = target.closest<HTMLElement>('[data-cursor-mode="blueprint"]');
      if (blueprintTarget) {
        const rect = blueprintTarget.getBoundingClientRect();
        setMode("blueprint");
        setLabel("");
        setCoords({
          x: Math.max(0, Math.round(e.clientX - rect.left)),
          y: Math.max(0, Math.round(e.clientY - rect.top)),
        });
        return;
      }

      const labelTarget = target.closest<HTMLElement>("[data-cursor]");
      if (labelTarget) {
        const cursorText = labelTarget.getAttribute("data-cursor") || "";
        if (cursorText === "magnetic") {
          setMode("magnetic");
          setLabel("");
        } else if (cursorText.length > 0) {
          setMode("label");
          setLabel(cursorText);
        }
        return;
      }

      const interactive = target.closest("a, button, input, select, textarea, [role='button']");
      if (interactive) {
        setMode("magnetic");
        setLabel("");
        return;
      }

      setMode("default");
      setLabel("");
    };

    const handleDown = () => setPressed(true);
    const handleUp = (e: PointerEvent) => {
      setPressed(false);
      requestAnimationFrame(() => {
        const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
        if (!el || !el.closest("[data-cursor], [data-cursor-mode]")) {
          setMode("default");
          setLabel("");
        }
      });
    };
    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handleDown, { passive: true });
    window.addEventListener("pointerup", handleUp, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, [rawX, rawY]);

  if (!enabled) return null;

  const isBlueprint = mode === "blueprint";
  const isLabel = mode === "label" && label.length > 0;
  const isMagnetic = mode === "magnetic";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Outer spring ring or contextual label capsule */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.88 : 1,
        }}
        transition={{ duration: 0.16, ease: "easeOut" }}
        className="fixed top-0 left-0"
      >
        {isLabel ? (
          <div className="flex items-center gap-1.5 rounded-full bg-[#11161D]/92 px-3.5 py-1.5 text-[11px] font-medium tracking-wide text-white shadow-lg ring-1 ring-white/15 backdrop-blur-md whitespace-nowrap">
            <span className="h-1.5 w-1.5 rounded-full bg-[#6366F1]" />
            <span>{label}</span>
          </div>
        ) : isBlueprint ? (
          <div className="relative flex items-center justify-center">
            <div className="h-12 w-12 rounded-full border border-[#4F46E5]/70 bg-[#4F46E5]/10 backdrop-blur-[1px]" />
            <span className="absolute h-6 w-px bg-[#4F46E5]/70" />
            <span className="absolute h-px w-6 bg-[#4F46E5]/70" />
            <div className="font-mono-spec absolute top-14 left-1/2 -translate-x-1/2 rounded-md bg-[#11161D]/90 px-2 py-0.5 text-[10px] tracking-tight text-white shadow whitespace-nowrap">
              X:{coords.x} · Y:{coords.y}
            </div>
          </div>
        ) : (
          <motion.div
            animate={{
              width: isMagnetic ? 44 : 30,
              height: isMagnetic ? 44 : 30,
              borderColor: isMagnetic ? "rgba(79, 70, 229, 0.75)" : "rgba(17, 22, 29, 0.35)",
              backgroundColor: isMagnetic ? "rgba(79, 70, 229, 0.08)" : "rgba(17, 22, 29, 0)",
            }}
            transition={{ type: "spring", stiffness: 360, damping: 26 }}
            className="rounded-full border"
          />
        )}
      </motion.div>

      {/* Crisp inner center calibration dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible && !isLabel ? 1 : 0,
          scale: pressed ? 1.45 : isBlueprint ? 0.7 : 1,
          backgroundColor: isBlueprint || isMagnetic ? "#4F46E5" : "#11161D",
        }}
        transition={{ duration: 0.12 }}
        className="fixed top-0 left-0 h-2 w-2 rounded-full"
      />
    </div>
  );
}
