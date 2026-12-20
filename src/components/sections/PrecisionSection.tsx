"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CheckCircle2, Ruler, Shield } from "lucide-react";
import { BlueprintReveal, EditorialReveal } from "@/components/ui/MotionPrimitives";

const BLUEPRINT_HOTSPOTS = [
  {
    id: "caliper",
    x: "45%",
    y: "31%",
    title: "6-Piston Monoblock",
    detail: "Forged 6061-T6 alloy bridge for zero caliper flex under 1.4G braking",
  },
  {
    id: "rotor",
    x: "23%",
    y: "58%",
    title: "Cross-Drilled Ø 380mm",
    detail: "G3500 high-carbon iron with 48 directional internal cooling vanes",
  },
  {
    id: "runout",
    x: "78%",
    y: "46%",
    title: "±0.01mm Runout Spec",
    detail: "CMM laser-balanced disc thickness variation < 0.008mm",
  },
];

const FEATURE_BLOCKS = [
  {
    icon: Ruler,
    title: "Exact OEM fitment",
    description:
      "Laser-scanned tolerances verified to 0.01mm for seamless bolt-on installation across factory hubs.",
  },
  {
    icon: Shield,
    title: "Tested durability",
    description:
      "Thermal-cycled up to 850°C and fatigue-load tested for aggressive street and commercial demands.",
  },
];

export function PrecisionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeSpot, setActiveSpot] = useState<string>("caliper");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const blueprintScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.96, 1.03, 1.0]);

  return (
    <section
      ref={sectionRef}
      className="mx-auto mt-5 w-full max-w-[1320px] px-3 sm:px-5"
    >
      <BlueprintReveal className="engineering-panel rounded-[28px] p-5 sm:p-8 lg:p-10">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Technical Cutaway Image + Interactive Dimension Hotspots */}
          <div
            data-cursor-mode="blueprint"
            className="relative overflow-hidden rounded-[22px] border border-[#11161D]/10 bg-[#E4E9F1] lg:col-span-6"
          >
            <motion.img
              src="/images/precision-brake-blueprint.jpg"
              alt="Technical CAD dimension cutaway of cross-drilled brake rotor and 6-piston caliper"
              style={{ scale: blueprintScale }}
              className="aspect-[4/3] w-full object-cover will-change-transform"
            />

            {/* Interactive Hotspots */}
            {BLUEPRINT_HOTSPOTS.map((spot) => {
              const isActive = activeSpot === spot.id;
              return (
                <div
                  key={spot.id}
                  style={{ left: spot.x, top: spot.y }}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                >
                  <button
                    type="button"
                    onMouseEnter={() => setActiveSpot(spot.id)}
                    onClick={() => setActiveSpot(spot.id)}
                    aria-label={spot.title}
                    className="relative flex h-7 w-7 items-center justify-center rounded-full bg-white/95 shadow-lg ring-2 ring-[#4F46E5]/50 transition-transform hover:scale-110"
                  >
                    <span className="absolute inset-0 animate-ping rounded-full bg-[#4F46E5]/30" />
                    <span
                      className={`h-2.5 w-2.5 rounded-full transition-colors ${
                        isActive ? "bg-[#4F46E5]" : "bg-[#11161D]"
                      }`}
                    />
                  </button>
                </div>
              );
            })}

            {/* Active Hotspot Floating Callout */}
            {BLUEPRINT_HOTSPOTS.filter((s) => s.id === activeSpot).map((spot) => (
              <motion.div
                key={spot.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="absolute right-3 bottom-3 left-3 flex items-center justify-between gap-3 rounded-xl border border-[#11161D]/10 bg-white/92 px-4 py-2.5 shadow-md backdrop-blur-md sm:right-4 sm:bottom-4 sm:left-4"
              >
                <div>
                  <div className="font-mono-spec text-[11px] font-semibold text-[#4F46E5] uppercase">
                    {spot.title}
                  </div>
                  <div className="text-xs text-[#334155]">{spot.detail}</div>
                </div>
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4F46E5]" />
              </motion.div>
            ))}
          </div>

          {/* Right Engineering Feature Copy */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#11161D]/10 bg-white px-3.5 py-1 text-xs font-medium text-[#535D6E]">
              Engineering excellence
            </span>

            <EditorialReveal>
              <h2 className="font-editorial mt-4 text-[2.4rem] leading-none text-[#11161D] sm:text-[3.25rem]">
                Unmatched precision.
              </h2>
            </EditorialReveal>

            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[#535D6E]">
              Every component is engineered and inspected for peak reliability, combining CNC metallurgical control with verified vehicle compatibility.
            </p>

            <div className="mt-7 space-y-3.5">
              {FEATURE_BLOCKS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: idx * 0.12 }}
                    className="group flex items-start gap-4 rounded-2xl border border-[#11161D]/8 bg-[#ECEFF5]/75 p-4 transition-all duration-300 hover:border-[#4F46E5]/30 hover:bg-white hover:shadow-sm"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#4F46E5]/10 text-[#4F46E5] transition-colors duration-300 group-hover:bg-[#4F46E5] group-hover:text-white">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[#11161D]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#535D6E]">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </BlueprintReveal>
    </section>
  );
}
