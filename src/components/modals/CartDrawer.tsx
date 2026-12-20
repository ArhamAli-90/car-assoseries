"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, Plus, Minus, Send, Check, ShoppingBag } from "lucide-react";
import { CartItem, CurrencyCode } from "@/types/parts";
import { formatPrice } from "@/components/sections/CatalogSection";
import { siteConfig } from "@/config/site";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  currency: CurrencyCode;
  onUpdateQty: (partId: string, delta: number) => void;
  onRemoveItem: (partId: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  onClose,
  items,
  currency,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState("");
  const [vehicleInfo, setVehicleInfo] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const subtotal = items.reduce(
    (sum, item) =>
      sum +
      (currency === "PKR" ? item.part.pricePkr : item.part.priceUsd) *
        item.quantity,
    0
  );

  const formattedSubtotal =
    currency === "PKR"
      ? `₨ ${subtotal.toLocaleString("en-US")}`
      : `$${subtotal.toLocaleString("en-US")}`;

  const handleSubmitQuote = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.setTimeout(() => {
      setSubmitted(false);
    }, 3500);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-[#11161D]/45 backdrop-blur-xs"
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col border-l border-[#11161D]/10 bg-[#F6F8FB] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#11161D]/8 bg-white px-5 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#11161D]" />
                <h2 className="text-base font-bold text-[#11161D]">
                  Parts Order &amp; Quote ({items.reduce((a, b) => a + b.quantity, 0)})
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quote drawer"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ECEFF5] text-[#11161D]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {items.length === 0 ? (
                <div className="mt-16 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#64748B] shadow-xs">
                    <ShoppingBag className="h-6 w-6" />
                  </div>
                  <p className="mt-4 text-sm font-semibold text-[#11161D]">
                    Your parts cart is empty
                  </p>
                  <p className="mt-1 text-xs text-[#535D6E]">
                    Add OEM spare parts from the catalog or use AI Part Finder to match your car.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {items.map((item) => (
                    <div
                      key={item.part.id}
                      className="flex gap-3 rounded-2xl border border-[#11161D]/8 bg-white p-3"
                    >
                      <img
                        src={item.part.image}
                        alt={item.part.name}
                        className="h-16 w-16 rounded-xl bg-[#F3F5F8] object-contain p-1"
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div className="text-xs font-semibold text-[#11161D]">
                            {item.part.name}
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.part.id)}
                            aria-label={`Remove ${item.part.name}`}
                            className="text-[#94A3B8] hover:text-red-500"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <div className="font-mono-spec text-[10px] text-[#64748B]">
                          {item.part.sku}
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                          <div className="inline-flex items-center gap-2 rounded-full bg-[#ECEFF5] px-2 py-0.5">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.part.id, -1)}
                              className="p-0.5 text-[#11161D]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="font-mono-spec text-xs font-semibold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.part.id, 1)}
                              className="p-0.5 text-[#11161D]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="text-xs font-bold text-[#11161D]">
                            {formatPrice(item.part, currency)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {items.length > 0 && (
                <form
                  onSubmit={handleSubmitQuote}
                  className="mt-6 space-y-3 rounded-2xl border border-[#11161D]/10 bg-white p-4"
                >
                  <div className="text-xs font-bold text-[#11161D]">
                    Workshop / Delivery Details
                  </div>
                  <input
                    required
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Your Name or Garage Name"
                    className="h-9 w-full rounded-xl border border-[#11161D]/12 bg-[#F5F7FA] px-3 text-xs outline-none focus:border-[#4F46E5]"
                  />
                  <input
                    required
                    type="text"
                    value={vehicleInfo}
                    onChange={(e) => setVehicleInfo(e.target.value)}
                    placeholder="Car Make / Model / Year (or VIN)"
                    className="h-9 w-full rounded-xl border border-[#11161D]/12 bg-[#F5F7FA] px-3 text-xs outline-none focus:border-[#4F46E5]"
                  />
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="WhatsApp / Mobile Number"
                    className="h-9 w-full rounded-xl border border-[#11161D]/12 bg-[#F5F7FA] px-3 text-xs outline-none focus:border-[#4F46E5]"
                  />

                  <div className="flex items-center justify-between border-t border-[#11161D]/8 pt-3 text-sm font-bold text-[#11161D]">
                    <span>Estimated Total</span>
                    <span>{formattedSubtotal}</span>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#11161D] py-3 text-xs font-semibold text-white transition hover:bg-[#4F46E5]"
                  >
                    {submitted ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>Quote Request Prepared ({siteConfig.brand.whatsappNumber})</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-3.5 w-3.5" />
                        <span>Request Dispatch &amp; Fitment Check</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={onClearCart}
                    className="w-full text-center text-[11px] font-medium text-[#64748B] hover:text-[#11161D]"
                  >
                    Clear cart
                  </button>
                </form>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
