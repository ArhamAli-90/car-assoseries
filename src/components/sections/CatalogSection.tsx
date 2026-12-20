"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Plus, Check, Sparkles, SlidersHorizontal } from "lucide-react";
import { SPARE_PARTS, PART_CATEGORIES } from "@/data/parts";
import { CurrencyCode, PartCategorySlug, SparePart } from "@/types/parts";
import {
  BlueprintReveal,
  EditorialReveal,
  MagneticButton,
  TiltSurface,
} from "@/components/ui/MotionPrimitives";

interface CatalogSectionProps {
  activeCategory: PartCategorySlug | "all";
  onCategoryChange: (category: PartCategorySlug | "all") => void;
  searchQuery: string;
  currency: CurrencyCode;
  onCurrencyChange: (currency: CurrencyCode) => void;
  onAddToCart: (part: SparePart) => void;
  onInspectPart: (part: SparePart) => void;
  onOpenAiFinder: () => void;
}

export function formatPrice(part: SparePart, currency: CurrencyCode): string {
  if (currency === "PKR") {
    return `₨ ${part.pricePkr.toLocaleString("en-US")}`;
  }
  return `$${part.priceUsd.toLocaleString("en-US")}`;
}

export function CatalogSection({
  activeCategory,
  onCategoryChange,
  searchQuery,
  currency,
  onCurrencyChange,
  onAddToCart,
  onInspectPart,
  onOpenAiFinder,
}: CatalogSectionProps) {
  const [showAll, setShowAll] = useState(false);
  const [addedId, setAddedId] = useState<string | null>(null);

  const filteredParts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SPARE_PARTS.filter((part) => {
      if (activeCategory !== "all" && part.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      const inName = part.name.toLowerCase().includes(q);
      const inSku = part.sku.toLowerCase().includes(q) || part.oemNumber.toLowerCase().includes(q);
      const inVehicles = part.compatibleVehicles.some(
        (v) =>
          v.make.toLowerCase().includes(q) ||
          v.model.toLowerCase().includes(q) ||
          (v.engineCode?.toLowerCase().includes(q) ?? false)
      );
      const inKeywords = part.keywords.some((kw) => kw.includes(q));
      return inName || inSku || inVehicles || inKeywords;
    });
  }, [activeCategory, searchQuery]);

  const visibleParts =
    showAll || activeCategory !== "all" || searchQuery.trim().length > 0
      ? filteredParts
      : filteredParts.slice(0, 8);

  const handleQuickAdd = (e: React.MouseEvent, part: SparePart) => {
    e.stopPropagation();
    onAddToCart(part);
    setAddedId(part.id);
    window.setTimeout(() => {
      setAddedId((curr) => (curr === part.id ? null : curr));
    }, 1100);
  };

  return (
    <section
      id="products"
      className="mx-auto mt-5 w-full max-w-[1320px] px-3 sm:px-5"
    >
      <BlueprintReveal className="engineering-panel rounded-[28px] p-5 sm:p-8 lg:p-10">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#11161D]/10 bg-white px-3.5 py-1 text-xs font-medium text-[#535D6E]">
              Catalog
            </span>
            <EditorialReveal>
              <h2 className="font-editorial mt-3 text-[2.2rem] leading-none text-[#11161D] sm:text-[3rem]">
                Explore products
              </h2>
            </EditorialReveal>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Currency Switcher */}
            <div className="flex items-center rounded-full border border-[#11161D]/10 bg-[#ECEFF5] p-1 text-xs font-semibold">
              {(["USD", "PKR"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onCurrencyChange(code)}
                  className={`rounded-full px-3 py-1 transition ${
                    currency === code
                      ? "bg-white text-[#11161D] shadow-2xs"
                      : "text-[#535D6E] hover:text-[#11161D]"
                  }`}
                >
                  {code === "USD" ? "USD $" : "PKR ₨"}
                </button>
              ))}
            </div>

            <MagneticButton
              onClick={() => setShowAll((prev) => !prev)}
              cursorLabel={showAll ? "Collapse" : "Show All"}
              className="group inline-flex items-center gap-2 rounded-full bg-[#11161D] px-5 py-2.5 text-xs font-medium text-white shadow-sm transition hover:bg-[#1E2733]"
            >
              <span>
                {showAll
                  ? "Show featured (8)"
                  : `View all products (${filteredParts.length})`}
              </span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticButton>
          </div>
        </div>

        {/* Interactive Category Pills + AI Fitment Banner */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#11161D]/8 pb-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B]">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Filter:
            </span>
            <button
              type="button"
              onClick={() => onCategoryChange("all")}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                activeCategory === "all"
                  ? "bg-[#11161D] text-white"
                  : "bg-[#ECEFF5] text-[#535D6E] hover:bg-[#E2E7F0] hover:text-[#11161D]"
              }`}
            >
              All Parts
            </button>
            {PART_CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => onCategoryChange(cat.slug)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  activeCategory === cat.slug
                    ? "bg-[#11161D] text-white"
                    : "bg-[#ECEFF5] text-[#535D6E] hover:bg-[#E2E7F0] hover:text-[#11161D]"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenAiFinder}
            data-cursor="AI Match"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#4F46E5]/25 bg-[#4F46E5]/8 px-3.5 py-1.5 text-xs font-semibold text-[#4338CA] transition hover:bg-[#4F46E5]/15"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Not sure? Match by Car / VIN with AI</span>
          </button>
        </div>

        {/* 4x2 / Multi-Row Product Grid */}
        {visibleParts.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-[#11161D]/15 bg-[#F1F4F9] p-10 text-center">
            <p className="text-sm font-medium text-[#11161D]">
              No spare parts matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <p className="mt-1 text-xs text-[#535D6E]">
              Try searching by car brand (Toyota, Honda, BMW), OEM SKU, or use the AI Part Finder.
            </p>
            <button
              type="button"
              onClick={onOpenAiFinder}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#11161D] px-4 py-2 text-xs font-medium text-white"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#A5B4FC]" />
              <span>Ask AI Part Finder</span>
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {visibleParts.map((part, idx) => {
                const isJustAdded = addedId === part.id;
                return (
                  <motion.div
                    key={part.id}
                    layout
                    initial={{ opacity: 0, y: 20, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{
                      duration: 0.38,
                      delay: Math.min(idx * 0.04, 0.25),
                    }}
                  >
                    <TiltSurface
                      cursorLabel="Quick View"
                      onClick={() => onInspectPart(part)}
                      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#11161D]/8 bg-white transition-all duration-300 hover:border-[#11161D]/20 hover:shadow-[0_18px_36px_-18px_rgba(17,22,29,0.22)]"
                    >
                      {/* Upper Image Frame */}
                      <div className="relative aspect-[4/3] overflow-hidden bg-[#F3F5F8] p-3">
                        <img
                          src={part.image}
                          alt={part.name}
                          className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-107"
                        />

                        {part.badge && (
                          <span className="absolute top-3 left-3 rounded-full border border-[#11161D]/10 bg-white/92 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#11161D] shadow-2xs backdrop-blur-xs">
                            {part.badge}
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={(e) => handleQuickAdd(e, part)}
                          data-cursor={isJustAdded ? "Added" : "Add +"}
                          aria-label={`Add ${part.name} to quote cart`}
                          className={`absolute right-3 bottom-3 z-20 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-semibold shadow-md transition-all duration-300 ${
                            isJustAdded
                              ? "bg-[#4F46E5] text-white opacity-100"
                              : "translate-y-2 bg-[#11161D] text-white opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
                          }`}
                        >
                          {isJustAdded ? (
                            <>
                              <Check className="h-3 w-3" />
                              <span>Added</span>
                            </>
                          ) : (
                            <>
                              <Plus className="h-3 w-3" />
                              <span>Add</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* Lower Info Strip */}
                      <div className="flex flex-1 flex-col justify-between bg-[#ECEFF5]/55 px-4 py-3.5">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-[13.5px] font-semibold leading-snug text-[#11161D]">
                              {part.name}
                            </h3>
                          </div>
                          <p className="mt-1 line-clamp-1 text-[11px] text-[#64748B]">
                            Fits {part.compatibleVehicles.map((v) => v.make).join(" · ")}
                          </p>
                        </div>

                        <div className="mt-3 flex items-center justify-between border-t border-[#11161D]/8 pt-2.5">
                          <span className="font-mono-spec text-[10.5px] text-[#64748B]">
                            {part.sku}
                          </span>
                          <span className="text-sm font-bold text-[#11161D]">
                            {formatPrice(part, currency)}
                          </span>
                        </div>
                      </div>
                    </TiltSurface>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </BlueprintReveal>
    </section>
  );
}
