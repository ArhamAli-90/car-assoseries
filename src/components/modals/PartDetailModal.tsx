"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, Plus, ShieldCheck, Truck, Sparkles } from "lucide-react";
import { CurrencyCode, SparePart } from "@/types/parts";
import { formatPrice } from "@/components/sections/CatalogSection";

interface PartDetailModalProps {
  part: SparePart | null;
  onClose: () => void;
  currency: CurrencyCode;
  onAddToCart: (part: SparePart) => void;
  onOpenAiFinder: () => void;
}

export function PartDetailModal({
  part,
  onClose,
  currency,
  onAddToCart,
  onOpenAiFinder,
}: PartDetailModalProps) {
  return (
    <AnimatePresence>
      {part && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#11161D]/55 p-3 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[26px] border border-[#11161D]/12 bg-[#F6F8FB] p-5 shadow-2xl sm:p-7"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close part specifications"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#11161D] shadow-xs transition hover:bg-[#ECEFF5]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid gap-6 md:grid-cols-12">
              <div className="flex items-center justify-center rounded-2xl border border-[#11161D]/8 bg-white p-4 md:col-span-5">
                <img
                  src={part.image}
                  alt={part.name}
                  className="aspect-square w-full object-contain"
                />
              </div>

              <div className="md:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#11161D] px-2.5 py-0.5 text-[10.5px] font-semibold text-white">
                    {part.categoryLabel}
                  </span>
                  <span className="font-mono-spec rounded-full bg-white px-2.5 py-0.5 text-[10.5px] text-[#535D6E] ring-1 ring-[#11161D]/10">
                    SKU: {part.sku}
                  </span>
                  <span className="font-mono-spec rounded-full bg-white px-2.5 py-0.5 text-[10.5px] text-[#4338CA] ring-1 ring-[#4F46E5]/20">
                    OEM: {part.oemNumber}
                  </span>
                </div>

                <h2 className="font-editorial mt-3 text-3xl text-[#11161D]">
                  {part.name}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#535D6E]">
                  {part.shortDesc}
                </p>

                <div className="mt-4 flex items-baseline gap-3">
                  <span className="text-2xl font-bold text-[#11161D]">
                    {formatPrice(part, currency)}
                  </span>
                  <span className="text-xs font-medium text-emerald-700">
                    In stock ({part.stockCount} units ready)
                  </span>
                </div>

                {/* Specs Table */}
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {Object.entries(part.specs).map(([key, val]) => (
                    <div
                      key={key}
                      className="rounded-xl border border-[#11161D]/8 bg-white px-3 py-2"
                    >
                      <div className="text-[10px] font-medium text-[#64748B] uppercase">
                        {key}
                      </div>
                      <div className="mt-0.5 text-xs font-semibold text-[#11161D]">
                        {val}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Vehicle Compatibility */}
                <div className="mt-4 rounded-xl border border-[#11161D]/8 bg-white p-3">
                  <div className="text-[11px] font-semibold text-[#11161D]">
                    Verified Vehicle Fitment
                  </div>
                  <div className="mt-2 space-y-1.5">
                    {part.compatibleVehicles.map((v) => (
                      <div
                        key={`${v.make}-${v.model}`}
                        className="flex items-center justify-between text-xs text-[#535D6E]"
                      >
                        <span className="flex items-center gap-1.5">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#4F46E5]" />
                          {v.make} {v.model}
                        </span>
                        <span className="font-mono-spec text-[10.5px] text-[#64748B]">
                          {v.yearFrom}–{v.yearTo} {v.engineCode ? `· ${v.engineCode}` : ""}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onAddToCart(part);
                      onClose();
                    }}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#11161D] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#1E293B]"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add to Quote Cart</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenAiFinder();
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#4F46E5]/25 bg-[#4F46E5]/10 px-4 py-3 text-xs font-semibold text-[#4338CA] transition hover:bg-[#4F46E5]/16"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Verify with AI</span>
                  </button>
                </div>

                <div className="mt-4 flex items-center gap-4 text-[11px] text-[#64748B]">
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#4F46E5]" />
                    {part.warrantyMonths}-month warranty
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Truck className="h-3.5 w-3.5 text-[#4F46E5]" />
                    Dispatches within {part.leadTimeHours}h
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
