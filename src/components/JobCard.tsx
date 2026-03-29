"use client";

import { Job } from "@/data/jobs";

const matchColors = {
  best: "bg-green-500",
  partial: "bg-yellow-400",
  low: "bg-gray-300",
};

interface JobCardProps {
  job: Job;
  onClick: (job: Job) => void;
}

export default function JobCard({ job, onClick }: JobCardProps) {
  return (
    <button
      onClick={() => onClick(job)}
      className="w-full text-left border border-gray-200 rounded-lg p-5 hover:border-gray-400 hover:shadow-sm transition-all flex gap-4 items-start"
    >
      {/* Match indicator */}
      <div className="flex flex-col items-center gap-1 pt-1">
        <div className={`w-2 h-10 rounded-full ${matchColors[job.matchLevel]}`} />
      </div>

      {/* Placeholder logo */}
      <div className="w-12 h-12 bg-gray-100 rounded border border-gray-200 flex items-center justify-center text-gray-400 text-xs shrink-0">
        Logo
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-semibold text-base text-gray-900">{job.title}</h3>
            <p className="text-sm text-gray-500">
              {job.company} &middot; {job.department}
            </p>
          </div>
          <div className="text-right shrink-0">
            <p className="text-xs text-gray-400">{job.postedAgo}</p>
            <p className="text-xs text-blue-600 underline mt-0.5">salary</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mt-3">
          {job.tags.map((tag) => (
            <span
              key={tag}
              className="border border-gray-300 rounded px-2.5 py-1 text-xs text-gray-600"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </button>
  );
}
