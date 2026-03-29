"use client";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: () => void;
}

export default function SearchBar({ value, onChange, onSearch }: SearchBarProps) {
  return (
    <div className="flex gap-3 w-full">
      <input
        type="text"
        placeholder="Search by job title, skill, sport, or keyword..."
        className="flex-1 border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:border-gray-500"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSearch()}
      />
      <button
        onClick={onSearch}
        className="bg-gray-900 text-white px-6 py-3 rounded font-semibold text-sm hover:bg-gray-800 transition-colors whitespace-nowrap"
      >
        Search Jobs
      </button>
    </div>
  );
}
