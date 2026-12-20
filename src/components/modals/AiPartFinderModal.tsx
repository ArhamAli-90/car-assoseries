"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Sparkles,
  Car,
  Upload,
  CheckCircle2,
  Plus,
  Loader2,
  Cpu,
  Search,
} from "lucide-react";
import { AIPartFinderResponse, CurrencyCode, SparePart } from "@/types/parts";
import { formatPrice } from "@/components/sections/CatalogSection";

interface AiPartFinderModalProps {
  open: boolean;
  onClose: () => void;
  currency: CurrencyCode;
  onAddToCart: (part: SparePart) => void;
  onInspectPart: (part: SparePart) => void;
}

const SAMPLE_PROMPTS = [
  { label: "Brake vibration", make: "Honda", model: "Civic", query: "steering shake braking vibration" },
  { label: "Overheating / Coolant", make: "Toyota", model: "Corolla", query: "overheating coolant leak water pump" },
  { label: "Engine misfire", make: "BMW", model: "3 Series", query: "misfire rough idle ignition coil" },
  { label: "Clicking turn axle", make: "Suzuki", model: "Swift", query: "clicking when turning cv boot" },
];

export function AiPartFinderModal({
  open,
  onClose,
  currency,
  onAddToCart,
  onInspectPart,
}: AiPartFinderModalProps) {
  const [vin, setVin] = useState("");
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [query, setQuery] = useState("");
  const [uploadedPhotoName, setUploadedPhotoName] = useState<string | null>(null);
  const [uploadedPreviewUrl, setUploadedPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AIPartFinderResponse | null>(null);

  const runFinder = async (overrides?: {
    make?: string;
    model?: string;
    query?: string;
  }) => {
    setLoading(true);
    try {
      const payload = {
        vin: vin.trim() || undefined,
        make: (overrides?.make ?? make).trim() || undefined,
        model: (overrides?.model ?? model).trim() || undefined,
        year: year ? Number(year) : undefined,
        query: (overrides?.query ?? query).trim() || undefined,
        imageName: uploadedPhotoName ?? undefined,
      };
      const res = await fetch("/api/ai/part-finder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const data = (await res.json()) as AIPartFinderResponse;
        setResult(data);
      }
    } finally {
      setLoading(false);
    }
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedPhotoName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setUploadedPreviewUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePresetClick = (preset: (typeof SAMPLE_PROMPTS)[number]) => {
    setMake(preset.make);
    setModel(preset.model);
    setQuery(preset.query);
    void runFinder({
      make: preset.make,
      model: preset.model,
      query: preset.query,
    });
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#11161D]/55 p-3 backdrop-blur-sm sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[26px] border border-[#11161D]/12 bg-[#F6F8FB] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#11161D]/8 bg-white px-5 py-4 sm:px-7">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#4F46E5] text-white shadow-sm">
                  <Sparkles className="h-5 w-5" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-bold text-[#11161D]">
                      AI Car Parts &amp; Fitment Finder
                    </h2>
                    <span className="font-mono-spec rounded-full bg-[#4F46E5]/10 px-2 py-0.5 text-[10px] font-semibold text-[#4338CA]">
                      PREVIEW · API READY
                    </span>
                  </div>
                  <p className="text-xs text-[#535D6E]">
                    Enter VIN, car model, mechanical symptom, or upload a part photo to match OEM inventory.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close AI Part Finder"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ECEFF5] text-[#11161D] transition hover:bg-[#DFE5EE]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="overflow-y-auto p-5 sm:p-7">
              {/* Quick Test Presets */}
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-semibold text-[#64748B] uppercase">
                  Try demo query:
                </span>
                {SAMPLE_PROMPTS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => handlePresetClick(preset)}
                    className="rounded-full border border-[#11161D]/10 bg-white px-3 py-1 text-xs font-medium text-[#11161D] transition hover:border-[#4F46E5]/40 hover:bg-[#EEF0FB]"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              {/* Input Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void runFinder();
                }}
                className="rounded-2xl border border-[#11161D]/10 bg-white p-4 sm:p-5"
              >
                <div className="grid gap-3 sm:grid-cols-4">
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#535D6E]">
                      Car Make
                    </label>
                    <select
                      value={make}
                      onChange={(e) => setMake(e.target.value)}
                      className="h-10 w-full rounded-xl border border-[#11161D]/12 bg-[#F5F7FA] px-3 text-xs text-[#11161D] outline-none focus:border-[#4F46E5]"
                    >
                      <option value="">Any Make</option>
                      <option value="Toyota">Toyota</option>
                      <option value="Honda">Honda</option>
                      <option value="Suzuki">Suzuki</option>
                      <option value="Kia">Kia</option>
                      <option value="Hyundai">Hyundai</option>
                      <option value="BMW">BMW</option>
                      <option value="Mercedes-Benz">Mercedes-Benz</option>
                      <option value="Audi">Audi</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#535D6E]">
                      Model
                    </label>
                    <input
                      type="text"
                      value={model}
                      onChange={(e) => setModel(e.target.value)}
                      placeholder="e.g. Corolla, Civic"
                      className="h-10 w-full rounded-xl border border-[#11161D]/12 bg-[#F5F7FA] px-3 text-xs text-[#11161D] outline-none focus:border-[#4F46E5]"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#535D6E]">
                      Year
                    </label>
                    <input
                      type="number"
                      min={2005}
                      max={2026}
                      value={year}
                      onChange={(e) => setYear(e.target.value)}
                      placeholder="e.g. 2021"
                      className="h-10 w-full rounded-xl border border-[#11161D]/12 bg-[#F5F7FA] px-3 text-xs text-[#11161D] outline-none focus:border-[#4F46E5]"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#535D6E]">
                      VIN / Chassis (Optional)
                    </label>
                    <input
                      type="text"
                      value={vin}
                      onChange={(e) => setVin(e.target.value)}
                      placeholder="e.g. JTDKN3DU..."
                      className="font-mono-spec h-10 w-full rounded-xl border border-[#11161D]/12 bg-[#F5F7FA] px-3 text-xs text-[#11161D] uppercase outline-none focus:border-[#4F46E5]"
                    />
                  </div>
                </div>

                <div className="mt-3 grid gap-3 sm:grid-cols-12">
                  <div className="sm:col-span-8">
                    <label className="mb-1 block text-[11px] font-semibold text-[#535D6E]">
                      Describe Symptom, Part Name, or OEM Number
                    </label>
                    <div className="relative">
                      <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                      <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder='e.g. "Car vibrates when braking", "04111-37311", "head gasket"'
                        className="h-11 w-full rounded-xl border border-[#11161D]/12 bg-[#F5F7FA] pr-3 pl-9 text-xs text-[#11161D] outline-none focus:border-[#4F46E5]"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-4">
                    <label className="mb-1 block text-[11px] font-semibold text-[#535D6E]">
                      Part Photo (Vision AI Hook)
                    </label>
                    <label className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#4F46E5]/40 bg-[#4F46E5]/6 px-3 text-xs font-medium text-[#4338CA] transition hover:bg-[#4F46E5]/12">
                      <Upload className="h-3.5 w-3.5" />
                      <span className="truncate">
                        {uploadedPhotoName ? uploadedPhotoName : "Upload Part Photo"}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoChange}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                {uploadedPreviewUrl && (
                  <div className="mt-3 flex items-center gap-3 rounded-xl border border-[#11161D]/8 bg-[#F5F7FA] p-2.5">
                    <img
                      src={uploadedPreviewUrl}
                      alt="Uploaded part preview"
                      className="h-12 w-12 rounded-lg object-cover"
                    />
                    <div className="text-xs">
                      <div className="font-semibold text-[#11161D]">
                        Photo attached: {uploadedPhotoName}
                      </div>
                      <div className="text-[11px] text-[#535D6E]">
                        Ready for multimodal Vision API recognition in production.
                      </div>
                    </div>
                  </div>
                )}

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-[11px] text-[#64748B]">
                    <Cpu className="h-3.5 w-3.5 text-[#4F46E5]" />
                    <span>
                      Connected to <code className="font-mono-spec text-[#11161D]">/api/ai/part-finder</code> · Plugs into OpenAI / Gemini SDK
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center gap-2 rounded-full bg-[#11161D] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#1F2937] disabled:opacity-60"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        <span>Analyzing Fitment...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-3.5 w-3.5 text-[#A5B4FC]" />
                        <span>Find Matching Parts</span>
                      </>
                    )}
                  </button>
                </div>
              </form>

              {/* Results */}
              {result && (
                <div className="mt-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#4F46E5]/20 bg-[#EEF0FB] px-4 py-3">
                    <div className="flex items-center gap-2.5 text-xs text-[#1E1B4B]">
                      <Car className="h-4 w-4 shrink-0 text-[#4F46E5]" />
                      <span className="font-medium">{result.diagnosticSummary}</span>
                    </div>
                    {result.decodedVehicle?.vin && (
                      <span className="font-mono-spec rounded-full bg-white px-2.5 py-1 text-[10.5px] font-semibold text-[#4338CA]">
                        VIN: {result.decodedVehicle.vin}
                      </span>
                    )}
                  </div>

                  {result.matches.length > 0 && (
                    <div className="grid gap-3 sm:grid-cols-2">
                      {result.matches.map((match) => (
                        <div
                          key={match.part.id}
                          className="flex gap-3.5 rounded-2xl border border-[#11161D]/10 bg-white p-3.5 shadow-2xs"
                        >
                          <img
                            src={match.part.image}
                            alt={match.part.name}
                            onClick={() => onInspectPart(match.part)}
                            className="h-22 w-24 shrink-0 cursor-pointer rounded-xl bg-[#F3F5F8] object-contain p-1.5"
                          />
                          <div className="flex flex-1 flex-col justify-between">
                            <div>
                              <div className="flex items-start justify-between gap-2">
                                <button
                                  type="button"
                                  onClick={() => onInspectPart(match.part)}
                                  className="text-left text-xs font-bold text-[#11161D] hover:text-[#4F46E5]"
                                >
                                  {match.part.name}
                                </button>
                                <span className="font-mono-spec shrink-0 rounded-full bg-[#4F46E5]/10 px-2 py-0.5 text-[10px] font-semibold text-[#4338CA]">
                                  {match.confidence}% Match
                                </span>
                              </div>
                              <div className="mt-1 flex items-center gap-1 text-[11px] text-[#475569]">
                                <CheckCircle2 className="h-3 w-3 shrink-0 text-[#4F46E5]" />
                                <span className="line-clamp-1">
                                  {match.matchReasons[0]}
                                </span>
                              </div>
                            </div>

                            <div className="mt-2.5 flex items-center justify-between">
                              <span className="text-xs font-bold text-[#11161D]">
                                {formatPrice(match.part, currency)}
                              </span>
                              <button
                                type="button"
                                onClick={() => onAddToCart(match.part)}
                                className="inline-flex items-center gap-1 rounded-full bg-[#11161D] px-3 py-1 text-[11px] font-medium text-white transition hover:bg-[#4F46E5]"
                              >
                                <Plus className="h-3 w-3" />
                                <span>Add</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
