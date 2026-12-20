"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/sections";
import {
  BlueprintReveal,
  EditorialReveal,
  MagneticButton,
} from "@/components/ui/MotionPrimitives";

interface TestimonialsSectionProps {
  onOpenAiFinder: () => void;
}

export function TestimonialsSection({ onOpenAiFinder }: TestimonialsSectionProps) {
  const [activeId, setActiveId] = useState<string>("client-3");

  return (
    <section
      id="testimonials"
      className="mx-auto mt-8 w-full max-w-[1320px] px-3 sm:px-5"
    >
      <BlueprintReveal className="engineering-panel rounded-[28px] p-5 sm:p-8 lg:p-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center rounded-full border border-[#11161D]/10 bg-white px-3.5 py-1 text-xs font-medium text-[#535D6E]">
              Testimonials
            </span>
            <EditorialReveal>
              <h2 className="font-editorial mt-3 text-[2.2rem] leading-none text-[#11161D] sm:text-[3rem]">
                Some words from clients
              </h2>
            </EditorialReveal>
          </div>

          <MagneticButton
            onClick={onOpenAiFinder}
            cursorLabel="Verify Fit"
            className="group inline-flex items-center gap-2 self-start rounded-full bg-[#11161D] px-5 py-2.5 text-xs font-medium text-white transition hover:bg-[#1E2733] sm:self-auto"
          >
            <span>Verify your vehicle fitment</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </MagneticButton>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((client) => {
            const isActive = activeId === client.id;
            return (
              <motion.div
                key={client.id}
                onMouseEnter={() => setActiveId(client.id)}
                onClick={() => setActiveId(client.id)}
                data-cursor={isActive ? "Active Review" : "Read Quote"}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="relative aspect-[3/4] cursor-pointer overflow-hidden rounded-2xl border border-[#11161D]/10 bg-[#D7DEE8]"
              >
                <img
                  src={client.image}
                  alt={client.name}
                  className={`h-full w-full object-cover transition-transform duration-700 ${
                    isActive ? "scale-105" : "scale-100"
                  }`}
                />

                {/* Bottom Gradient Overlay for Portrait State */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11161D]/85 via-[#11161D]/15 to-transparent" />

                {/* Signature Dark Quote Veil when Active/Hovered */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.28 }}
                      className="absolute inset-0 flex flex-col justify-between bg-[#11161D]/92 p-5 text-white backdrop-blur-xs"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#4F46E5]/25 text-[#A5B4FC]">
                            <Quote className="h-4 w-4" />
                          </span>
                          <span className="font-mono-spec inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[10.5px] text-white/90">
                            <Star className="h-3 w-3 fill-[#818CF8] text-[#818CF8]" />
                            {client.rating}
                          </span>
                        </div>
                        <p className="mt-5 text-[13.5px] leading-relaxed text-white/92">
                          &ldquo;{client.quote}&rdquo;
                        </p>
                      </div>

                      <div className="border-t border-white/12 pt-3">
                        <div className="text-sm font-semibold text-white">
                          {client.name}
                        </div>
                        <div className="text-[11px] text-[#94A3B8]">
                          {client.role} · {client.company}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Portrait Footer Info (visible when not flipped) */}
                {!isActive && (
                  <div className="absolute right-4 bottom-4 left-4 text-white">
                    <div className="text-sm font-semibold">{client.name}</div>
                    <div className="text-[11px] text-white/80">
                      {client.role} · {client.location}
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </BlueprintReveal>
    </section>
  );
}
