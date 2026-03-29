"use client";

interface ActiveFiltersProps {
  filters: string[];
  onRemove: (filter: string) => void;
  onClearAll: () => void;
}

export default function ActiveFilters({
  filters,
  onRemove,
  onClearAll,
}: ActiveFiltersProps) {
  if (filters.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2 mb-4">
      {filters.map((f) => (
        <span
          key={f}
          className="inline-flex items-center gap-1 border border-gray-300 rounded-full px-3 py-1 text-sm"
        >
          {f}
          <button
            onClick={() => onRemove(f)}
            className="text-gray-400 hover:text-gray-700 ml-1"
          >
            &times;
          </button>
        </span>
      ))}
      <button
        onClick={onClearAll}
        className="text-sm text-gray-500 underline hover:text-gray-800 ml-1"
      >
        Clear all
      </button>
    </div>
  );
}
