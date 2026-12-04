
import { useState } from "react";
import { BriefcaseBusiness, Search } from "lucide-react";

const initialApplications = [
  {
    id: 1,
    company: "Vertex Digital",
    position: "MERN Developer",
    date: "28 Nov 2026",
    status: "Shortlisted"
  },
  {
    id: 2,
    company: "Northstar Labs",
    position: "Frontend Intern",
    date: "26 Nov 2026",
    status: "Under Review"
  },
  {
    id: 3,
    company: "Cloudnest Systems",
    position: "Cloud Trainee",
    date: "24 Nov 2026",
    status: "Applied"
  },
  {
    id: 4,
    company: "PixelWorks",
    position: "React Developer",
    date: "20 Nov 2026",
    status: "Interview"
  }
];

export default function Applications() {
  const [applications] = useState(initialApplications);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = applications.filter(app => {
    const matchesFilter = filter === "All" || app.status === filter;
    const matchesSearch =
      `${app.company} ${app.position}`
        .toLowerCase()
        .includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const statusStyle = {
    Applied: "bg-blue-50 text-blue-700",
    "Under Review": "bg-orange-50 text-orange-700",
    Shortlisted: "bg-green-50 text-green-700",
    Interview: "bg-purple-50 text-purple-700",
    Selected: "bg-emerald-100 text-emerald-800",
    Rejected: "bg-red-50 text-red-700"
  };

  return (
    <div className="space-y-7">

      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-forest">
          Career journey
        </p>
        <h1 className="mt-2 text-3xl font-extrabold">
          My Applications
        </h1>
        <p className="mt-2 text-sm text-muted">
          Track your job applications and recruitment progress.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="sb-card p-5">
          <p className="text-sm text-muted">Total applications</p>
          <h2 className="mt-3 text-3xl font-extrabold">
            {applications.length}
          </h2>
        </div>

        <div className="sb-card p-5">
          <p className="text-sm text-muted">Shortlisted</p>
          <h2 className="mt-3 text-3xl font-extrabold text-forest">
            {applications.filter(a => a.status === "Shortlisted").length}
          </h2>
        </div>

        <div className="sb-card p-5">
          <p className="text-sm text-muted">Interviews</p>
          <h2 className="mt-3 text-3xl font-extrabold">
            {applications.filter(a => a.status === "Interview").length}
          </h2>
        </div>
      </div>

      <div className="sb-card p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative">
            <Search size={17} className="absolute left-3 top-3 text-muted"/>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search company or role"
              className="rounded-xl border p-3 pl-10 text-sm outline-none"
            />
          </div>

          <select
            value={filter}
            onChange={e => setFilter(e.target.value)}
            className="rounded-xl border p-3 text-sm"
          >
            <option>All</option>
            <option>Applied</option>
            <option>Under Review</option>
            <option>Shortlisted</option>
            <option>Interview</option>
            <option>Selected</option>
            <option>Rejected</option>
          </select>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="bg-[#F6F7F2] text-muted">
              <tr>
                <th className="p-4">Company</th>
                <th className="p-4">Position</th>
                <th className="p-4">Applied date</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map(app => (
                <tr key={app.id} className="border-b border-[#edf0ea]">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-[#E9F0E7] p-2 text-forest">
                        <BriefcaseBusiness size={18}/>
                      </div>
                      <span className="font-bold">{app.company}</span>
                    </div>
                  </td>

                  <td className="p-4">{app.position}</td>
                  <td className="p-4 text-muted">{app.date}</td>

                  <td className="p-4">
                    <span className={`rounded-full px-3 py-1.5 text-xs font-bold ${statusStyle[app.status]}`}>
                      {app.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filtered.length === 0 && (
            <p className="py-10 text-center text-sm text-muted">
              No applications found.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
