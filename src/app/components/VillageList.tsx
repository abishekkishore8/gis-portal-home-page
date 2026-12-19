"use client";

import { useState, useMemo } from "react";
import type { Village } from "../data/village-types";
import { formatIndianWholeNumber } from "../data/number-format";
import { getBiodiversityCardSrc } from "../data/biodiversity-cards";
import { isVillageScored, SCORES_PENDING_LABEL } from "../data/village-score";
import { MapPin, Search, Users, Home, ChevronRight, Eye, Image, Leaf } from "lucide-react";

interface VillageListProps {
  villages: Village[];
  selectedVillageId: string | null;
  onSelectVillage: (village: Village) => void;
  onViewDetails: (village: Village) => void;
  onShowImages?: (village: Village) => void;
  onShowBiodiversityCard?: (village: Village) => void;
}

const getScoreColor = (score: number) => {
  if (score <= 2.0) return "bg-red-100 text-red-700 border-red-200";
  if (score <= 3.5) return "bg-yellow-100 text-yellow-700 border-yellow-200";
  return "bg-emerald-100 text-emerald-700 border-emerald-200";
};

const getScoreLabel = (score: number) => {
  if (score <= 2.0) return "Needs Attention";
  if (score <= 3.5) return "Improvement Needed";
  return "Well Performing";
};

const formatScore = (score: number) =>
  new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(score);

export function VillageList({
  villages,
  selectedVillageId,
  onSelectVillage,
  onViewDetails,
  onShowImages,
  onShowBiodiversityCard,
}: VillageListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterState, setFilterState] = useState("all");

  const states = [...new Set(villages.map((v) => v.state))];

  const filteredVillages = useMemo(() => {
    const filtered = villages.filter((v) => {
      const matchesSearch =
        v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.district.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesState = filterState === "all" || v.state === filterState;
      return matchesSearch && matchesState;
    });

    // Move selected village to top
    if (selectedVillageId) {
      const selectedIdx = filtered.findIndex((v) => v.id === selectedVillageId);
      if (selectedIdx > 0) {
        const [selected] = filtered.splice(selectedIdx, 1);
        filtered.unshift(selected);
      }
    }

    return filtered;
  }, [searchQuery, filterState, selectedVillageId]);

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="p-4 bg-white border-b border-gray-200">
        <h2 className="flex items-center gap-2 text-gray-800 mb-3 text-[16px] font-semibold">
          <MapPin className="w-5 h-5 text-blue-600" />
          Microplan Villages
        </h2>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search villages..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-[14px] border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <select
            value={filterState}
            onChange={(e) => setFilterState(e.target.value)}
            className="w-full sm:w-auto min-w-[140px] py-2 px-3 text-[14px] border border-gray-200 rounded-lg bg-gray-50 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All States</option>
            {states.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Stats */}
      <div className="px-4 py-2 bg-blue-50 border-b border-blue-100 flex items-center justify-between">
        <span className="text-[13px] text-blue-700">
          {filteredVillages.length} village{filteredVillages.length !== 1 ? "s" : ""} found
        </span>
        <span className="text-[12px] text-blue-500">
          Total Population: {formatIndianWholeNumber(filteredVillages.reduce((s, v) => s + v.population, 0))}
        </span>
      </div>

      {/* Village Cards */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {filteredVillages.map((village) => {
          const isSelected = village.id === selectedVillageId;
          return (
            <div
              key={village.id}
              className={`rounded-xl border-2 transition-all cursor-pointer ${
                isSelected
                  ? "border-indigo-500 bg-indigo-50 shadow-lg shadow-indigo-100 ring-1 ring-indigo-300"
                  : "border-gray-200 bg-white hover:border-blue-300 hover:shadow-md"
              }`}
              onClick={() => onSelectVillage(village)}
            >
              {/* Selected banner */}
              {isSelected && (
                <div className="bg-indigo-500 text-white px-3 py-1 text-[11px] flex items-center gap-1.5 rounded-t-[10px]">
                  <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  Currently Selected Village
                </div>
              )}
              <div className="p-3">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-2 gap-2">
                  <div className="flex-1">
                    <h3 className={`text-[15px] flex items-center gap-1.5 ${isSelected ? "text-indigo-800" : "text-gray-800"}`}>
                      {village.name}
                    </h3>
                    <p className="text-[12px] text-gray-500 mt-0.5">
                      {village.district}, {village.state}
                    </p>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] border self-start sm:self-auto ${
                      isVillageScored(village)
                        ? getScoreColor(village.overallScore)
                        : "bg-gray-100 text-gray-600 border-gray-200"
                    }`}
                  >
                    {isVillageScored(village)
                      ? `${getScoreLabel(village.overallScore)} (${formatScore(village.overallScore)}/5)`
                      : SCORES_PENDING_LABEL}
                  </span>
                </div>

                <div className="flex items-center gap-4 text-[12px] text-gray-500 mt-1">
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" />
                    {formatIndianWholeNumber(village.population)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Home className="w-3.5 h-3.5" />
                    {formatIndianWholeNumber(village.households)} HH
                  </span>
                </div>

                <div className="mt-3 flex flex-col sm:flex-row gap-2">
                  <button
                    className={`w-full sm:flex-1 flex items-center justify-center gap-1.5 py-2 sm:py-1.5 rounded-lg text-[13px] transition-colors ${
                      isSelected
                        ? "bg-indigo-600 text-white hover:bg-indigo-700"
                        : "bg-blue-600 text-white hover:bg-blue-700"
                    }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onViewDetails(village);
                    }}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    View Details
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                  {onShowImages && (
                    <button
                      className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-3 py-2 sm:py-1.5 rounded-lg text-[13px] bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors border border-gray-200"
                      onClick={(e) => {
                        e.stopPropagation();
                        onShowImages(village);
                      }}
                    >
                      <Image className="w-3.5 h-3.5" />
                      Photos
                    </button>
                  )}
                </div>
                {onShowBiodiversityCard && getBiodiversityCardSrc(village.id) && (
                  <button
                    className="mt-2 w-full flex items-center justify-center gap-1.5 py-2 sm:py-1.5 rounded-lg text-[13px] bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors border border-emerald-200"
                    onClick={(e) => {
                      e.stopPropagation();
                      onShowBiodiversityCard(village);
                    }}
                  >
                    <Leaf className="w-3.5 h-3.5" />
                    Biodiversity Card
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
