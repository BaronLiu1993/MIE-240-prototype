"use client";

import { useState, useMemo } from "react";
import { JOBS, Job, POSITION_TYPES, LOCATIONS } from "@/data/jobs";
import SearchBar from "@/components/SearchBar";
import FilterSidebar from "@/components/FilterSidebar";
import ActiveFilters from "@/components/ActiveFilters";
import MatchLegend from "@/components/MatchLegend";
import JobCard from "@/components/JobCard";
import JobDetail from "@/components/JobDetail";

function toggle(arr: string[], val: string) {
  return arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val];
}

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [keyword, setKeyword] = useState("");
  const [selectedPositionTypes, setSelectedPositionTypes] = useState<string[]>(
    []
  );
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [startDate, setStartDate] = useState("");
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  const activeQuery = searchQuery || keyword;

  const filteredJobs = useMemo(() => {
    return JOBS.filter((job) => {
      if (activeQuery) {
        const q = activeQuery.toLowerCase();
        const haystack =
          `${job.title} ${job.company} ${job.department} ${job.tags.join(" ")}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (
        selectedPositionTypes.length > 0 &&
        !selectedPositionTypes.includes(job.positionType)
      ) {
        return false;
      }

      if (
        selectedLocations.length > 0 &&
        !selectedLocations.includes(job.campus)
      ) {
        return false;
      }

      return true;
    });
  }, [activeQuery, selectedPositionTypes, selectedLocations]);

  const activeFilters = [...selectedPositionTypes, ...selectedLocations];

  function removeFilter(f: string) {
    if (POSITION_TYPES.includes(f)) {
      setSelectedPositionTypes((prev) => prev.filter((v) => v !== f));
    }
    if (LOCATIONS.includes(f)) {
      setSelectedLocations((prev) => prev.filter((v) => v !== f));
    }
  }

  function clearAll() {
    setSelectedPositionTypes([]);
    setSelectedLocations([]);
    setSearchQuery("");
    setKeyword("");
    setStartDate("");
  }

  return (
    <main className="max-w-6xl mx-auto px-6 py-8">
      <div className="mb-8">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          onSearch={() => {}}
        />
      </div>

      <div className="flex gap-8">
        <FilterSidebar
          keyword={keyword}
          onKeywordChange={setKeyword}
          selectedPositionTypes={selectedPositionTypes}
          onTogglePositionType={(v) =>
            setSelectedPositionTypes((prev) => toggle(prev, v))
          }
          selectedLocations={selectedLocations}
          onToggleLocation={(v) =>
            setSelectedLocations((prev) => toggle(prev, v))
          }
          startDate={startDate}
          onStartDateChange={setStartDate}
          onSearch={() => {}}
          onReset={clearAll}
        />

        <section className="flex-1 min-w-0">
          <div className="flex items-baseline justify-between mb-2">
            <h2 className="text-xl font-bold">Results</h2>
            <span className="text-sm text-gray-400">
              Showing {filteredJobs.length} postings
            </span>
          </div>

          <ActiveFilters
            filters={activeFilters}
            onRemove={removeFilter}
            onClearAll={clearAll}
          />

          <MatchLegend />

          <div className="space-y-3">
            {filteredJobs.map((job) => (
              <JobCard key={job.id} job={job} onClick={setSelectedJob} />
            ))}

            {filteredJobs.length === 0 && (
              <p className="text-gray-400 text-center py-12">
                No postings match your filters.
              </p>
            )}
          </div>
        </section>
      </div>

      {selectedJob && (
        <JobDetail job={selectedJob} onClose={() => setSelectedJob(null)} />
      )}
    </main>
  );
}
