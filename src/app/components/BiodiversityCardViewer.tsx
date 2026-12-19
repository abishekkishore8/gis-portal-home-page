"use client";

import { useEffect, useState } from "react";
import type { Village } from "../data/village-types";
import { getBiodiversityCardSrc } from "../data/biodiversity-cards";
import { X, Leaf, MapPin, ExternalLink } from "lucide-react";

interface BiodiversityCardViewerProps {
  village: Village;
  onClose: () => void;
}

export function BiodiversityCardViewer({ village, onClose }: BiodiversityCardViewerProps) {
  const src = getBiodiversityCardSrc(village.id);
  // Parent renders this with key={village.id}, so status starts fresh for each village.
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 px-5 py-3 bg-white border-b border-gray-200">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0">
            <Leaf className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="min-w-0">
            <h3 className="text-[15px] text-gray-800 truncate">{village.name} - Biodiversity Card</h3>
            <p className="text-[12px] text-gray-500 flex items-center gap-1">
              <MapPin className="w-3 h-3 shrink-0" />
              <span className="truncate">
                {village.district}, {village.state}
              </span>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          {src && (
            <a
              href={src}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] text-gray-600 hover:bg-gray-100 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Full size
            </a>
          )}
          <button
            onClick={onClose}
            aria-label="Close biodiversity card"
            className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Card */}
      <div className="flex-1 overflow-y-auto p-4">
        {src && status !== "error" ? (
          <div className="relative w-full max-w-[860px] mx-auto">
            {status === "loading" && (
              <div className="absolute inset-x-0 top-0 h-[60vh] rounded-xl bg-gray-200 animate-pulse" />
            )}
            <img
              src={src}
              alt={`${village.name} village biodiversity card`}
              onLoad={() => setStatus("loaded")}
              onError={() => setStatus("error")}
              className={`w-full h-auto rounded-xl shadow-md bg-white transition-opacity ${
                status === "loaded" ? "opacity-100" : "opacity-0"
              }`}
            />
          </div>
        ) : (
          <div className="h-full flex items-center justify-center text-[13px] text-gray-500">
            Biodiversity card is not available for this village.
          </div>
        )}
      </div>
    </div>
  );
}
