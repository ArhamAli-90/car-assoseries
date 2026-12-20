"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShoppingBag, Sparkles, Menu, X, Cpu } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenAiFinder: () => void;
}

export function Navbar({
  searchQuery,
  onSearchChange,
  cartCount,
  onOpenCart,
  onOpenAiFinder,
}: NavbarProps) {
  const { scrollTo } = useSmoothScroll();
  const [activeNav, setActiveNav] = useState("#home");
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setActiveNav(href);
    setMobileOpen(false);
    scrollTo(href, -92);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    scrollTo("#products", -92);
  };

  return (
    <header className="sticky top-3 z-40 mx-auto w-full max-w-[1320px] px-3 sm:px-5">
      <motion.div
        initial={{ y: -18, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center justify-between gap-3 rounded-2xl border border-[#11161D]/10 bg-[#F7F9FC]/88 px-3.5 py-2.5 shadow-[0_10px_30px_-14px_rgba(17,22,29,0.16)] backdrop-blur-xl sm:px-5"
      >
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => handleNavClick("#home")}
          className="flex items-center gap-2.5 text-left"
          data-cursor="Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#11161D] text-white shadow-sm">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9">
              <circle cx="12" cy="12" r="8.5" strokeOpacity="0.45" />
              <path d="M12 3.5v4M12 16.5v4M3.5 12h4M16.5 12h4M6 6l2.8 2.8M15.2 15.2L18 18M18 6l-2.8 2.8M8.8 15.2L6 18" strokeLinecap="round" />
              <circle cx="12" cy="12" r="2.2" fill="#6366F1" stroke="none" />
            </svg>
          </span>
          <div className="leading-none">
            <span className="block text-[15px] font-bold tracking-tight text-[#11161D]">
              {siteConfig.brand.name}
            </span>
            <span className="font-mono-spec hidden text-[9.5px] tracking-wider text-[#64748B] uppercase sm:block">
              OEM · AI Fitment
            </span>
          </div>
        </button>

        {/* Desktop Nav Pills */}
        <nav className="hidden items-center gap-1 rounded-xl bg-[#E8EDF4]/80 p-1 lg:flex">
          {siteConfig.navLinks.map((link) => {
            const isActive = activeNav === link.href;
            return (
              <button
                key={link.href}
                type="button"
                onClick={() => handleNavClick(link.href)}
                className={`relative rounded-lg px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                  isActive ? "text-[#11161D]" : "text-[#535D6E] hover:text-[#11161D]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-white shadow-xs"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Actions: AI Finder + Cart + Search */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenAiFinder}
            data-cursor="AI Finder"
            className="hidden items-center gap-1.5 rounded-full border border-[#4F46E5]/25 bg-[#4F46E5]/10 px-3 py-1.5 text-xs font-semibold text-[#4338CA] transition hover:bg-[#4F46E5]/16 sm:inline-flex"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>AI Part Finder</span>
          </button>

          <button
            type="button"
            onClick={onOpenAiFinder}
            aria-label="Open AI Part Finder"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#4F46E5]/25 bg-[#4F46E5]/10 text-[#4338CA] sm:hidden"
          >
            <Cpu className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            data-cursor="Cart"
            aria-label="Open quote cart"
            className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#11161D]/10 bg-white text-[#11161D] transition hover:border-[#11161D]/25"
          >
            <ShoppingBag className="h-4 w-4" />
            {cartCount > 0 && (
              <motion.span
                key={cartCount}
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 22 }}
                className="font-mono-spec absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#4F46E5] px-1 text-[10px] font-semibold text-white shadow"
              >
                {cartCount}
              </motion.span>
            )}
          </button>

          <form
            onSubmit={handleSearchSubmit}
            className="relative hidden items-center md:flex"
          >
            <Search className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#64748B]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
              }}
              placeholder="Search part or SKU..."
              aria-label="Search spare parts or OEM SKU"
              className="h-9 w-44 rounded-full border border-[#11161D]/10 bg-[#ECEFF5] pr-3 pl-8 text-xs text-[#11161D] placeholder-[#7B8494] transition-all outline-none focus:w-56 focus:border-[#4F46E5]/50 focus:bg-white"
            />
          </form>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#11161D]/10 bg-white text-[#11161D] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </motion.div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mt-2 rounded-2xl border border-[#11161D]/10 bg-white/95 p-4 shadow-xl backdrop-blur-xl lg:hidden"
          >
            <form onSubmit={handleSearchSubmit} className="relative mb-3">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search part, car model, or SKU..."
                className="h-10 w-full rounded-xl border border-[#11161D]/10 bg-[#F3F5F8] pr-3 pl-9 text-sm text-[#11161D] outline-none focus:border-[#4F46E5]"
              />
            </form>
            <div className="grid grid-cols-2 gap-2">
              {siteConfig.navLinks.map((link) => (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => handleNavClick(link.href)}
                  className="rounded-xl bg-[#F3F5F8] px-3 py-2 text-left text-sm font-medium text-[#11161D] transition hover:bg-[#E5EAF1]"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
