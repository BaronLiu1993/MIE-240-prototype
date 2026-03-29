export default function MatchLegend() {
  return (
    <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
      <span className="flex items-center gap-1.5">
        <span className="w-3 h-3 rounded-sm bg-green-500 inline-block" />
        Best match
      </span>
      <span className="flex items-center gap-1.5">
        <span className="w-3 h-3 rounded-sm bg-yellow-400 inline-block" />
        Partial match
      </span>
      <span className="flex items-center gap-1.5">
        <span className="w-3 h-3 rounded-sm bg-gray-300 inline-block" />
        Low match
      </span>
    </div>
  );
}
