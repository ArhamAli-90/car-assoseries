"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Sparkles, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { EditorialReveal, MagneticButton } from "@/components/ui/MotionPrimitives";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

interface HeroSectionProps {
  onOpenAiFinder: () => void;
}

export function HeroSection({ onOpenAiFinder }: HeroSectionProps) {
  const { scrollTo } = useSmoothScroll();
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 46]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.01, 1.09]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="mx-auto mt-4 w-full max-w-[1320px] px-3 sm:px-5"
    >
      <div className="engineering-panel relative overflow-hidden rounded-[28px] p-5 sm:p-8 lg:p-10">
        <div className="engineering-blueprint-grid pointer-events-none absolute inset-0 opacity-45" />

        <div className="relative z-10 grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Content + KPI Strip */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div className="pt-2 sm:pt-4">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex items-center gap-2 rounded-full border border-[#11161D]/10 bg-white/90 px-3.5 py-1.5 text-xs font-medium text-[#334155] shadow-2xs"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#4F46E5]" />
                <span>{siteConfig.hero.eyebrow}</span>
              </motion.div>

              <EditorialReveal delay={0.08}>
                <h1 className="font-editorial mt-6 text-[2.75rem] leading-[0.98] text-[#11161D] sm:text-[3.75rem] xl:text-[4.35rem]">
                  {siteConfig.hero.headline}
                </h1>
              </EditorialReveal>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.2 }}
                className="mt-5 max-w-lg text-[15px] leading-relaxed text-[#535D6E] sm:text-base"
              >
                {siteConfig.hero.subtitle}
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.3 }}
                className="mt-8 flex flex-wrap items-center gap-3.5"
              >
                <MagneticButton
                  onClick={() => scrollTo("#products", -92)}
                  cursorLabel="Browse"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#11161D] px-6 py-3.5 text-sm font-medium text-white shadow-[0_14px_30px_-10px_rgba(17,22,29,0.5)] transition-colors hover:bg-[#1E2733]"
                >
                  <span>{siteConfig.hero.primaryCta}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </MagneticButton>

                <MagneticButton
                  onClick={onOpenAiFinder}
                  cursorLabel="Launch AI"
                  className="group inline-flex items-center gap-2 rounded-full border border-[#11161D]/14 bg-white/85 px-5 py-3.5 text-sm font-medium text-[#11161D] transition hover:border-[#4F46E5]/40 hover:bg-white"
                >
                  <Sparkles className="h-4 w-4 text-[#4F46E5] transition-transform duration-300 group-hover:rotate-12" />
                  <span>{siteConfig.hero.secondaryCta}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#64748B] transition-transform duration-300 group-hover:translate-x-0.5" />
                </MagneticButton>
              </motion.div>
            </div>

            {/* Bottom 4-Metric Trust Strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-10 grid grid-cols-2 gap-4 rounded-2xl border border-[#11161D]/8 bg-[#ECEFF5]/90 p-4 sm:grid-cols-4 sm:p-5"
            >
              {siteConfig.metrics.map((metric, idx) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45 + idx * 0.08 }}
                  className="border-[#11161D]/8 sm:border-r sm:pr-3 sm:last:border-r-0 sm:last:pr-0"
                >
                  <div className="font-editorial text-2xl text-[#11161D] sm:text-[1.75rem]">
                    {metric.value}
                  </div>
                  <div className="mt-0.5 text-[11.5px] font-medium text-[#535D6E]">
                    {metric.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Automotive Factory Photo Card with Parallax & Rotating Seal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            data-cursor-mode="blueprint"
            className="relative min-h-[340px] overflow-hidden rounded-[22px] border border-[#11161D]/10 bg-[#D7DEE8] sm:min-h-[430px] lg:col-span-6 lg:min-h-[500px]"
          >
            <motion.img
              src="/images/hero-chassis.jpg"
              alt="Precision aluminum automotive chassis inside manufacturing plant"
              style={{ y: imageY, scale: imageScale }}
              className="h-full w-full object-cover will-change-transform"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11161D]/55 via-transparent to-[#11161D]/10" />

            {/* Top-Right Rotating Metallic Certification Stamp */}
            <div className="pointer-events-none absolute top-4 right-4 sm:top-6 sm:right-6">
              <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-white/35 bg-white/18 shadow-xl backdrop-blur-md">
                <svg viewBox="0 0 120 120" className="animate-spin-slow h-22 w-22">
                  <defs>
                    <path
                      id="heroSealCircle"
                      d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                    />
                  </defs>
                  <text
                    fill="#FFFFFF"
                    fontSize="9.2"
                    fontWeight="600"
                    letterSpacing="2.4"
                  >
                    <textPath href="#heroSealCircle">
                      OEM PRECISION · ISO 9001 · VERIFIED ·
                    </textPath>
                  </text>
                </svg>
                <div className="absolute flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#11161D] shadow">
                  <ShieldCheck className="h-4 w-4 text-[#4F46E5]" />
                </div>
              </div>
            </div>

            {/* Bottom Glassmorphic Status Bar */}
            <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between gap-3 rounded-xl border border-white/25 bg-[#11161D]/55 px-4 py-3 text-xs text-white backdrop-blur-md sm:right-5 sm:bottom-5 sm:left-5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/15">
                  <Sparkles className="h-3.5 w-3.5 text-[#A5B4FC]" />
                </span>
                <span className="font-medium tracking-tight">
                  {siteConfig.hero.photoCaption}
                </span>
              </div>
              <span className="font-mono-spec hidden rounded-md bg-white/15 px-2 py-0.5 text-[10px] text-white/90 sm:inline">
                AI-READY
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
