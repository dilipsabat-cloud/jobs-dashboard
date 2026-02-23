import React from "react";

const JobsTable = ({ jobs, onSort }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
      <table className="min-w-full text-left">
        
        <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
          <tr>
            <th
              className="px-6 py-4 cursor-pointer hover:text-purple-600"
              onClick={() => onSort("title")}
            >
              Job Title
            </th>
            <th
              className="px-6 py-4 cursor-pointer hover:text-purple-600"
              onClick={() => onSort("jobId")}
            >
              Job ID
            </th>
            <th
              className="px-6 py-4 cursor-pointer hover:text-purple-600"
              onClick={() => onSort("dateAdded")}
            >
              Date Added
            </th>
            <th className="px-6 py-4">Pipeline</th>
            <th className="px-6 py-4">Job Status</th>
          </tr>
        </thead>

        <tbody className="text-sm text-gray-700">
          {jobs.map((job) => (
            <tr
              key={job.jobId}
              className="border-t hover:bg-gray-50 transition"
            >
              <td className="px-6 py-4 font-medium text-gray-900">
                {job.title}
              </td>

              <td className="px-6 py-4 text-gray-500">
                {job.jobId}
              </td>

              <td className="px-6 py-4 text-gray-500">
                {new Date(job.dateAdded).toLocaleDateString()}
              </td>

              <td className="px-6 py-4">
                <div className="flex flex-wrap gap-2">
                  <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs">
                    {job.pipeline.inAssessment} In assessment
                  </span>
                  <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs">
                    {job.pipeline.shortlisted} Shortlisted
                  </span>
                  <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs">
                    {job.pipeline.selected} Selected
                  </span>
                  <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs">
                    {job.pipeline.rejected} Rejected
                  </span>
                </div>
              </td>

              <td className="px-6 py-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    job.status === "Active"
                      ? "bg-green-100 text-green-600"
                      : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {job.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default JobsTable;