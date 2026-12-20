"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, MessageSquare, Sparkles, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  BlueprintReveal,
  EditorialReveal,
  MagneticButton,
} from "@/components/ui/MotionPrimitives";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

interface BottomCtaAndFooterProps {
  onOpenAiFinder: () => void;
  onOpenCart: () => void;
}

export function BottomCtaAndFooter({
  onOpenAiFinder,
  onOpenCart,
}: BottomCtaAndFooterProps) {
  const { scrollTo } = useSmoothScroll();
  const ctaRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ctaRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [-18, 24]);

  return (
    <>
      {/* Bottom CTA Banner */}
      <section ref={ctaRef} className="mx-auto mt-6 w-full max-w-[1320px] px-3 sm:px-5">
        <BlueprintReveal className="engineering-panel overflow-hidden rounded-[28px] p-5 sm:p-8 lg:p-10">
          <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#11161D]/10 bg-white px-3.5 py-1 text-xs font-medium text-[#535D6E]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4F46E5]" />
                  {siteConfig.ctaBanner.eyebrow}
                </span>

                <EditorialReveal>
                  <h2 className="font-editorial mt-4 text-[2.3rem] leading-[1.02] text-[#11161D] sm:text-[3.1rem]">
                    {siteConfig.ctaBanner.headline}
                  </h2>
                </EditorialReveal>

                <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#535D6E]">
                  {siteConfig.ctaBanner.subtitle}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <MagneticButton
                    onClick={() => scrollTo("#products", -92)}
                    cursorLabel="Explore"
                    className="group inline-flex items-center gap-2 rounded-full bg-[#11161D] px-6 py-3.5 text-sm font-medium text-white shadow-md transition hover:bg-[#1E2733]"
                  >
                    <span>{siteConfig.ctaBanner.primaryCta}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </MagneticButton>

                  <MagneticButton
                    onClick={onOpenCart}
                    cursorLabel="Quote"
                    className="group inline-flex items-center gap-2 rounded-full border border-[#11161D]/14 bg-white px-5 py-3.5 text-sm font-medium text-[#11161D] transition hover:border-[#4F46E5]/40"
                  >
                    <MessageSquare className="h-4 w-4 text-[#4F46E5]" />
                    <span>{siteConfig.ctaBanner.secondaryCta}</span>
                  </MagneticButton>
                </div>
              </div>

              <div className="mt-9 grid grid-cols-2 gap-4 rounded-2xl border border-[#11161D]/8 bg-[#ECEFF5]/90 p-4 sm:grid-cols-4 sm:p-5">
                {siteConfig.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="font-editorial text-2xl text-[#11161D]">{m.value}</div>
                    <div className="mt-0.5 text-[11px] font-medium text-[#535D6E]">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Robotic Assembly Line + Overlapping Cobalt Precision Seal */}
            <div className="relative min-h-[320px] lg:col-span-6">
              <div
                data-cursor-mode="blueprint"
                className="relative h-full overflow-hidden rounded-[22px] border border-[#11161D]/10 bg-[#D7DEE8]"
              >
                <motion.img
                  src="/images/cta-factory.jpg"
                  alt="Automated robotic assembly inspecting silver car chassis"
                  style={{ y: parallaxY, scale: 1.07 }}
                  className="h-full w-full object-cover will-change-transform"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11161D]/60 via-transparent to-transparent" />

                <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between rounded-xl border border-white/20 bg-[#11161D]/60 px-4 py-3 text-xs text-white backdrop-blur-md">
                  <span>{siteConfig.ctaBanner.photoCaption}</span>
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#A5B4FC]" />
                </div>
              </div>

              {/* Overlapping Cobalt-Blue Circular Badge (mirrors Slice 7) */}
              <div className="pointer-events-none absolute top-1/2 -left-5 hidden -translate-y-1/2 lg:flex">
                <div className="relative flex h-22 w-22 items-center justify-center rounded-full border border-[#818CF8]/45 bg-[#312E81]/85 shadow-2xl backdrop-blur-md">
                  <svg viewBox="0 0 120 120" className="animate-spin-slow h-20 w-20">
                    <defs>
                      <path
                        id="ctaSealCircle"
                        d="M 60, 60 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0"
                      />
                    </defs>
                    <text fill="#E0E7FF" fontSize="9.5" fontWeight="600" letterSpacing="2.2">
                      <textPath href="#ctaSealCircle">
                        TESTED FITMENT · AI COMPATIBLE ·
                      </textPath>
                    </text>
                  </svg>
                  <Sparkles className="absolute h-5 w-5 text-white" />
                </div>
              </div>
            </div>
          </div>
        </BlueprintReveal>
      </section>

      {/* Footer */}
      <footer className="mx-auto mt-6 mb-8 w-full max-w-[1320px] px-3 sm:px-5">
        <div className="engineering-panel rounded-[28px] p-6 sm:p-9 lg:p-11">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#11161D] text-white">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#6366F1]" />
                </span>
                <span className="text-lg font-bold tracking-tight text-[#11161D]">
                  {siteConfig.brand.name}
                </span>
              </div>
              <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#535D6E]">
                {siteConfig.brand.description}
              </p>
              <div className="font-mono-spec mt-4 text-[11px] text-[#64748B]">
                {siteConfig.brand.location} · {siteConfig.brand.email}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
              <div>
                <h4 className="text-xs font-semibold tracking-wide text-[#11161D] uppercase">
                  Products
                </h4>
                <ul className="mt-3 space-y-2 text-xs text-[#535D6E]">
                  <li>
                    <button type="button" onClick={() => scrollTo("#categories", -92)} className="hover:text-[#11161D]">
                      Engine Systems
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => scrollTo("#categories", -92)} className="hover:text-[#11161D]">
                      Brakes & Rotors
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => scrollTo("#categories", -92)} className="hover:text-[#11161D]">
                      Suspension Kits
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => scrollTo("#categories", -92)} className="hover:text-[#11161D]">
                      Transmission
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold tracking-wide text-[#11161D] uppercase">
                  Workshop
                </h4>
                <ul className="mt-3 space-y-2 text-xs text-[#535D6E]">
                  <li>
                    <button type="button" onClick={() => scrollTo("#process", -92)} className="hover:text-[#11161D]">
                      Quality Process
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => scrollTo("#testimonials", -92)} className="hover:text-[#11161D]">
                      Client Stories
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={onOpenCart} className="hover:text-[#11161D]">
                      Bulk Fleet Quotes
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold tracking-wide text-[#11161D] uppercase">
                  AI Integration
                </h4>
                <ul className="mt-3 space-y-2 text-xs text-[#535D6E]">
                  <li>
                    <button type="button" onClick={onOpenAiFinder} className="hover:text-[#4F46E5]">
                      AI Part Finder
                    </button>
                  </li>
                  <li>
                    <span className="font-mono-spec text-[11px] text-[#64748B]">
                      /api/ai/part-finder
                    </span>
                  </li>
                  <li>
                    <span className="text-[11px] text-[#64748B]">
                      VIN & Photo Diagnosis Ready
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#11161D]/8 pt-5 sm:flex-row sm:items-center">
            <span className="text-[11.5px] text-[#64748B]">
              © {new Date().getFullYear()} {siteConfig.brand.name} Automotive Parts. All rights reserved.
            </span>

            <button
              type="button"
              onClick={onOpenAiFinder}
              className="font-mono-spec inline-flex items-center gap-1.5 rounded-full border border-[#4F46E5]/20 bg-[#4F46E5]/8 px-3 py-1 text-[10.5px] font-medium text-[#4338CA] transition hover:bg-[#4F46E5]/15"
            >
              <Sparkles className="h-3 w-3" />
              <span>AI Car Parts Architecture · Ready for LLM API</span>
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
