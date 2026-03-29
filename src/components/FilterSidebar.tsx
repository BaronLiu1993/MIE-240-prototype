"use client";

import { POSITION_TYPES, LOCATIONS } from "@/data/jobs";

interface FilterSidebarProps {
  keyword: string;
  onKeywordChange: (v: string) => void;
  selectedPositionTypes: string[];
  onTogglePositionType: (v: string) => void;
  selectedLocations: string[];
  onToggleLocation: (v: string) => void;
  startDate: string;
  onStartDateChange: (v: string) => void;
  onSearch: () => void;
  onReset: () => void;
}

function ToggleButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1.5 border rounded text-sm transition-colors ${
        active
          ? "bg-gray-900 text-white border-gray-900"
          : "bg-white text-gray-700 border-gray-300 hover:border-gray-500"
      }`}
    >
      {label}
    </button>
  );
}

export default function FilterSidebar({
  keyword,
  onKeywordChange,
  selectedPositionTypes,
  onTogglePositionType,
  selectedLocations,
  onToggleLocation,
  startDate,
  onStartDateChange,
  onSearch,
  onReset,
}: FilterSidebarProps) {
  return (
    <aside className="w-56 shrink-0 space-y-6">
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-2">
          Keyword
        </h3>
        <input
          type="text"
          placeholder="Job title, skill..."
          className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-gray-500"
          value={keyword}
          onChange={(e) => onKeywordChange(e.target.value)}
        />
      </div>

      <div>
        <h3 className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-2">
          Position Type
        </h3>
        <div className="flex flex-wrap gap-2">
          {POSITION_TYPES.map((pt) => (
            <ToggleButton
              key={pt}
              label={pt}
              active={selectedPositionTypes.includes(pt)}
              onClick={() => onTogglePositionType(pt)}
            />
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-2">
          Location
        </h3>
        <div className="flex flex-wrap gap-2">
          {LOCATIONS.map((loc) => (
            <ToggleButton
              key={loc}
              label={loc}
              active={selectedLocations.includes(loc)}
              onClick={() => onToggleLocation(loc)}
            />
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-2">
          Start Date
        </h3>
        <input
          type="date"
          className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-gray-500"
          value={startDate}
          onChange={(e) => onStartDateChange(e.target.value)}
        />
      </div>

      <div className="flex gap-2">
        <button
          onClick={onSearch}
          className="bg-gray-900 text-white px-4 py-2 rounded text-sm font-semibold hover:bg-gray-800 transition-colors"
        >
          Search
        </button>
        <button
          onClick={onReset}
          className="border border-gray-300 px-4 py-2 rounded text-sm hover:border-gray-500 transition-colors"
        >
          Reset
        </button>
      </div>
    </aside>
  );
}
