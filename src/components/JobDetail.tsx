"use client";

import { Job } from "@/data/jobs";

interface JobDetailProps {
  job: Job;
  onClose: () => void;
}

export default function JobDetail({ job, onClose }: JobDetailProps) {
  return (
    <div
      className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl max-w-xl w-full max-h-[85vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900">{job.title}</h2>
              <p className="text-sm text-gray-500 mt-1">
                {job.company} &middot; {job.department}
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-700 text-2xl leading-none"
            >
              &times;
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mt-4">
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

        {/* Body */}
        <div className="p-6 space-y-5">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-400 text-xs uppercase tracking-wide">
                Location
              </span>
              <p className="font-medium">{job.location}</p>
            </div>
            <div>
              <span className="text-gray-400 text-xs uppercase tracking-wide">
                Salary
              </span>
              <p className="font-medium">{job.salary}</p>
            </div>
            <div>
              <span className="text-gray-400 text-xs uppercase tracking-wide">
                Start Date
              </span>
              <p className="font-medium">{job.startDate}</p>
            </div>
            <div>
              <span className="text-gray-400 text-xs uppercase tracking-wide">
                Deadline
              </span>
              <p className="font-medium">{job.applicationDeadline}</p>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-sm text-gray-900 mb-2">
              Description
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              {job.description}
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-sm text-gray-900 mb-2">
              Requirements
            </h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
              {job.requirements.map((req, i) => (
                <li key={i}>{req}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm text-gray-900 mb-1">
              Contact
            </h3>
            <p className="text-sm text-blue-600">{job.contactEmail}</p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-100 flex gap-3">
          <button className="flex-1 bg-gray-900 text-white py-2.5 rounded font-semibold text-sm hover:bg-gray-800 transition-colors">
            Apply Now
          </button>
          <button className="border border-gray-300 px-5 py-2.5 rounded text-sm hover:border-gray-500 transition-colors">
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
