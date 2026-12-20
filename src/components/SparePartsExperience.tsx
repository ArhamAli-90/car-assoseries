"use client";

import React, { useState } from "react";
import { Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { CurrencyCode, PartCategorySlug, SparePart, CartItem } from "@/types/parts";
import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { CategoriesSection } from "@/components/sections/CategoriesSection";
import { PrecisionSection } from "@/components/sections/PrecisionSection";
import { CatalogSection } from "@/components/sections/CatalogSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { BottomCtaAndFooter } from "@/components/sections/BottomCtaAndFooter";
import { AiPartFinderModal } from "@/components/modals/AiPartFinderModal";
import { PartDetailModal } from "@/components/modals/PartDetailModal";
import { CartDrawer } from "@/components/modals/CartDrawer";

export function SparePartsExperience() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<PartCategorySlug | "all">("all");
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [aiFinderOpen, setAiFinderOpen] = useState(false);
  const [inspectedPart, setInspectedPart] = useState<SparePart | null>(null);

  const handleAddToCart = (part: SparePart) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.part.id === part.id);
      if (existing) {
        return prev.map((i) =>
          i.part.id === part.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { part, quantity: 1 }];
    });
  };

  const handleUpdateQty = (partId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.part.id === partId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (partId: string) => {
    setCartItems((prev) => prev.filter((item) => item.part.id !== partId));
  };

  const cartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="min-h-screen pb-8">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenAiFinder={() => setAiFinderOpen(true)}
      />

      <main>
        <HeroSection onOpenAiFinder={() => setAiFinderOpen(true)} />

        <CategoriesSection
          activeCategory={activeCategory}
          onSelectCategory={(slug) => setActiveCategory(slug)}
        />

        <PrecisionSection />

        <CatalogSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          searchQuery={searchQuery}
          currency={currency}
          onCurrencyChange={setCurrency}
          onAddToCart={handleAddToCart}
          onInspectPart={setInspectedPart}
          onOpenAiFinder={() => setAiFinderOpen(true)}
        />

        <ProcessSection />

        <TestimonialsSection onOpenAiFinder={() => setAiFinderOpen(true)} />

        <BottomCtaAndFooter
          onOpenAiFinder={() => setAiFinderOpen(true)}
          onOpenCart={() => setCartOpen(true)}
        />
      </main>

      {/* Floating AI Part Assistant Pill (mobile quick action; desktop uses sticky navbar) */}
      <motion.button
        type="button"
        onClick={() => setAiFinderOpen(true)}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        data-cursor="Ask AI"
        className="fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full border border-[#4F46E5]/40 bg-[#11161D]/92 px-4 py-2.5 text-xs font-semibold text-white shadow-xl backdrop-blur-md sm:hidden"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#818CF8] opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#6366F1]" />
        </span>
        <Sparkles className="h-3.5 w-3.5 text-[#A5B4FC]" />
        <span>AI Parts Match</span>
      </motion.button>

      <AiPartFinderModal
        open={aiFinderOpen}
        onClose={() => setAiFinderOpen(false)}
        currency={currency}
        onAddToCart={handleAddToCart}
        onInspectPart={(part) => {
          setAiFinderOpen(false);
          setInspectedPart(part);
        }}
      />

      <PartDetailModal
        part={inspectedPart}
        onClose={() => setInspectedPart(null)}
        currency={currency}
        onAddToCart={handleAddToCart}
        onOpenAiFinder={() => setAiFinderOpen(true)}
      />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        currency={currency}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />
    </div>
  );
}
