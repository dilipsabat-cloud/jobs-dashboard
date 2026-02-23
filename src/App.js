import React, { useEffect, useState } from "react";
import { fetchJobs } from "./api/jobsApi";
import JobsTable from "./components/JobsTable";

function App() {
  const [activeTab, setActiveTab] = useState("active");
  const [jobs, setJobs] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: "", direction: "" });

  useEffect(() => {
    fetchJobs(activeTab).then((data) => setJobs(data));
  }, [activeTab]);

  const handleSort = (key) => {
    let direction = "ascending";
    if (sortConfig.key === key && sortConfig.direction === "ascending") {
      direction = "descending";
    }

    const sorted = [...jobs].sort((a, b) => {
      if (a[key] < b[key]) return direction === "ascending" ? -1 : 1;
      if (a[key] > b[key]) return direction === "ascending" ? 1 : -1;
      return 0;
    });

    setSortConfig({ key, direction });
    setJobs(sorted);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      
      <div className="bg-white border-b px-10 py-4 flex justify-between items-center">
        <div className="flex gap-8 text-sm font-medium">
          <span className="text-purple-600 cursor-pointer">Jobs</span>
          <span className="text-gray-500 cursor-pointer hover:text-gray-700">
            Candidates
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
        </div>
      </div>

      <div className="px-10 py-8">
        
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-semibold text-gray-800">Jobs</h1>

          <button className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-lg text-sm font-medium shadow">
            + Add New Job
          </button>
        </div>

        <div className="mb-6">
          <div className="inline-flex bg-gray-100 p-1 rounded-lg">
            <button
              className={`px-5 py-2 text-sm rounded-md transition ${
                activeTab === "active"
                  ? "bg-white shadow text-gray-800"
                  : "text-gray-500"
              }`}
              onClick={() => setActiveTab("active")}
            >
              Active
            </button>

            <button
              className={`px-5 py-2 text-sm rounded-md transition ${
                activeTab === "closed"
                  ? "bg-white shadow text-gray-800"
                  : "text-gray-500"
              }`}
              onClick={() => setActiveTab("closed")}
            >
              Closed
            </button>
          </div>
        </div>

        <JobsTable jobs={jobs} onSort={handleSort} />
      </div>
    </div>
  );
}

export default App;