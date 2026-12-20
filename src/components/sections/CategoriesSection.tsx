"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PART_CATEGORIES } from "@/data/parts";
import { PartCategorySlug } from "@/types/parts";
import {
  BlueprintReveal,
  EditorialReveal,
  TiltSurface,
} from "@/components/ui/MotionPrimitives";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

interface CategoriesSectionProps {
  activeCategory: PartCategorySlug | "all";
  onSelectCategory: (slug: PartCategorySlug) => void;
}

export function CategoriesSection({
  activeCategory,
  onSelectCategory,
}: CategoriesSectionProps) {
  const { scrollTo } = useSmoothScroll();

  const handleCategoryClick = (slug: PartCategorySlug) => {
    onSelectCategory(slug);
    scrollTo("#products", -92);
  };

  return (
    <section
      id="categories"
      className="mx-auto mt-5 w-full max-w-[1320px] px-3 sm:px-5"
    >
      <BlueprintReveal className="engineering-panel rounded-[28px] p-5 sm:p-8 lg:p-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#11161D]/10 bg-white px-3.5 py-1 text-xs font-medium text-[#535D6E]">
              Browse by category
            </span>
            <EditorialReveal>
              <h2 className="font-editorial mt-3 text-[2.2rem] leading-none text-[#11161D] sm:text-[3rem]">
                Find your part
              </h2>
            </EditorialReveal>
          </div>
          <p className="max-w-sm text-sm text-[#535D6E]">
            Click any core assembly system to filter our OEM-spec inventory and inspect compatible models.
          </p>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PART_CATEGORIES.map((category, index) => {
            const isSelected = activeCategory === category.slug;
            return (
              <motion.div
                key={category.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <TiltSurface
                  cursorLabel={`Filter ${category.title}`}
                  onClick={() => handleCategoryClick(category.slug)}
                  className={`group flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border p-5 transition-colors duration-300 ${
                    isSelected
                      ? "border-[#4F46E5] bg-[#EDF0FA]"
                      : "border-[#11161D]/8 bg-[#E9EDF4]/75 hover:border-[#11161D]/20 hover:bg-[#E4E9F2]"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-base font-semibold text-[#11161D]">
                        {category.title}
                      </h3>
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#11161D] opacity-70 transition-all duration-300 group-hover:rotate-12 group-hover:bg-[#11161D] group-hover:text-white group-hover:opacity-100">
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#535D6E]">
                      {category.description}
                    </p>
                  </div>

                  {/* Studio Hardware Render */}
                  <div className="relative mt-5 flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-[#E8EDF4]">
                    <img
                      src={category.image}
                      alt={category.title}
                      className="h-full w-full object-contain p-2 transition-transform duration-500 ease-out group-hover:scale-108"
                    />
                    <span className="font-mono-spec absolute bottom-2.5 left-2.5 rounded-full border border-[#11161D]/10 bg-white/90 px-2.5 py-0.5 text-[10px] font-medium text-[#334155] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      {category.accentSpec}
                    </span>
                  </div>
                </TiltSurface>
              </motion.div>
            );
          })}
        </div>
      </BlueprintReveal>
    </section>
  );
}
