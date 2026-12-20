"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Check } from "lucide-react";
import { PROCESS_STEPS, ProcessStep } from "@/data/sections";
import { BlueprintReveal, EditorialReveal } from "@/components/ui/MotionPrimitives";

function IsometricLayer({
  index,
  layerCount,
  spreadMultiplier,
  hovered,
}: {
  index: number;
  layerCount: number;
  spreadMultiplier: ReturnType<typeof useTransform<number, number>>;
  hovered: boolean;
}) {
  const isBase = index === 0;
  const baseOffset = (layerCount - 1) * 14 - index * 24;
  const hoverSpread = hovered ? (index - (layerCount - 1) / 2) * -8 : 0;

  const y = useTransform(spreadMultiplier, (val) =>
    baseOffset + (index === 0 ? val * 0.45 : -index * (val * 0.35))
  );

  return (
    <motion.div
      style={{ y }}
      animate={{
        translateY: hoverSpread,
        scale: hovered && !isBase ? 1.03 : 1,
      }}
      transition={{ type: "spring", stiffness: 220, damping: 20 }}
      className="absolute"
    >
      <div
        style={{
          transform: "rotateX(58deg) rotateZ(45deg)",
        }}
        className={`h-32 w-32 rounded-2xl border transition-all duration-300 sm:h-36 sm:w-36 ${
          isBase
            ? "border-[#4338CA]/60 bg-gradient-to-br from-[#5B54F5] to-[#4338CA] shadow-[0_22px_38px_-10px_rgba(79,70,229,0.55)]"
            : "border-white/65 bg-white/48 shadow-[0_10px_24px_-12px_rgba(17,22,29,0.16)] backdrop-blur-md"
        }`}
      />
    </motion.div>
  );
}

function IsometricLayerStack({
  layerCount,
  accentLabel,
}: {
  layerCount: number;
  accentLabel: string;
}) {
  const stackRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start end", "end start"],
  });

  const spreadMultiplier = useTransform(scrollYProgress, [0, 0.5, 1], [14, 24, 30]);
  const layers = Array.from({ length: layerCount });

  return (
    <div
      ref={stackRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-cursor="Inspect Layers"
      className="relative flex min-h-[290px] items-center justify-center overflow-hidden rounded-[22px] border border-[#11161D]/8 bg-[#E4E9F2] p-6 sm:min-h-[340px]"
    >
      {/* Subtle Cobalt Ambient Glow under Base Layer */}
      <motion.div
        animate={{
          scale: hovered ? 1.18 : 1,
          opacity: hovered ? 0.42 : 0.25,
        }}
        transition={{ duration: 0.4 }}
        className="pointer-events-none absolute bottom-10 h-32 w-48 rounded-full bg-[#4F46E5] blur-3xl"
      />

      {/* Isometric Diamond Layers */}
      <div className="relative flex h-56 w-56 items-center justify-center">
        {layers.map((_, idx) => (
          <IsometricLayer
            key={idx}
            index={idx}
            layerCount={layerCount}
            spreadMultiplier={spreadMultiplier}
            hovered={hovered}
          />
        ))}
      </div>

      {/* Bottom Telemetry Spec Badge */}
      <span className="font-mono-spec absolute bottom-4 left-4 rounded-full border border-[#11161D]/10 bg-white/88 px-3 py-1 text-[10.5px] font-medium text-[#334155] backdrop-blur-xs">
        {accentLabel}
      </span>
    </div>
  );
}

function ProcessStepCard({
  item,
  reverse,
}: {
  item: ProcessStep;
  reverse: boolean;
}) {
  return (
    <BlueprintReveal className="engineering-panel rounded-[26px] p-5 sm:p-7 lg:p-8">
      <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-10">
        <div className={`lg:col-span-6 ${reverse ? "lg:order-2" : ""}`}>
          <span className="inline-flex items-center rounded-full border border-[#11161D]/10 bg-white px-3 py-1 text-xs font-semibold text-[#11161D]">
            {item.step}
          </span>
          <EditorialReveal>
            <h3 className="font-editorial mt-4 text-[2rem] leading-tight text-[#11161D] sm:text-[2.6rem]">
              {item.title}
            </h3>
          </EditorialReveal>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#535D6E]">
            {item.description}
          </p>

          <div className="mt-6 space-y-2.5">
            {item.highlights.map((hl) => (
              <div
                key={hl}
                className="group flex items-center gap-3 rounded-xl border border-[#11161D]/8 bg-[#ECEFF5]/75 px-3.5 py-2.5 text-xs font-medium text-[#11161D] transition hover:border-[#4F46E5]/30 hover:bg-white"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-white text-[#4F46E5] shadow-2xs transition-colors group-hover:bg-[#4F46E5] group-hover:text-white">
                  <Check className="h-3 w-3" />
                </span>
                <span>{hl}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={`lg:col-span-6 ${reverse ? "lg:order-1" : ""}`}>
          <IsometricLayerStack
            layerCount={item.layerCount}
            accentLabel={item.accentLabel}
          />
        </div>
      </div>
    </BlueprintReveal>
  );
}

export function ProcessSection() {
  return (
    <section
      id="process"
      className="mx-auto mt-10 w-full max-w-[1320px] px-3 sm:px-5"
    >
      <div className="mb-8 text-center">
        <span className="inline-flex items-center rounded-full border border-[#11161D]/10 bg-white px-3.5 py-1 text-xs font-medium text-[#535D6E] shadow-2xs">
          Our process
        </span>
        <EditorialReveal>
          <h2 className="font-editorial mx-auto mt-3 max-w-lg text-[2.3rem] leading-[1.02] text-[#11161D] sm:text-[3.25rem]">
            From raw metal to road ready precision
          </h2>
        </EditorialReveal>
      </div>

      <div className="space-y-5">
        {PROCESS_STEPS.map((step, index) => (
          <ProcessStepCard
            key={step.step}
            item={step}
            reverse={index % 2 === 1}
          />
        ))}
      </div>
    </section>
  );
}
