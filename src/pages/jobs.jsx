
import { useState } from "react";
import { Search, MapPin, BriefcaseBusiness, ArrowUpRight, Bookmark } from "lucide-react";
import { jobs } from "../data/jobs";

export default function Jobs() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All");
  const [type, setType] = useState("All");
  const [saved, setSaved] = useState([]);

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      `${job.title} ${job.company} ${job.skills.join(" ")}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesLocation =
      location === "All" || job.location === location;

    const matchesType =
      type === "All" || job.type === type;

    return matchesSearch && matchesLocation && matchesType;
  });

  const toggleSave = (id) => {
    setSaved((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  return (
    <div className="space-y-7">

      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-forest">
          Career opportunities
        </p>
        <h1 className="mt-2 text-3xl font-extrabold">Explore Jobs</h1>
        <p className="mt-2 text-sm text-muted">
          Discover opportunities that match your skills.
        </p>
      </div>

      <div className="sb-card p-5">
        <div className="grid gap-4 md:grid-cols-3">

          <div className="relative md:col-span-1">
            <Search className="absolute left-3 top-3 text-muted" size={18}/>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Job title, company or skill"
              className="w-full rounded-xl border p-3 pl-10 text-sm outline-none focus:border-forest"
            />
          </div>

          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="rounded-xl border p-3 text-sm"
          >
            <option value="All">All locations</option>
            <option>Chennai</option>
            <option>Coimbatore</option>
            <option>Bangalore</option>
            <option>Remote</option>
          </select>

          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="rounded-xl border p-3 text-sm"
          >
            <option value="All">All job types</option>
            <option>Full Time</option>
            <option>Internship</option>
            <option>Trainee</option>
          </select>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <h2 className="font-bold">
          {filteredJobs.length} opportunities found
        </h2>
        <span className="text-xs text-muted">
          Demonstration listings
        </span>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {filteredJobs.map((job) => (
          <article key={job.id} className="sb-card p-6 transition hover:shadow-md">

            <div className="flex items-start justify-between">
              <div className="flex gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E9F0E7] text-forest">
                  <BriefcaseBusiness size={22}/>
                </div>

                <div>
                  <h3 className="font-extrabold">{job.title}</h3>
                  <p className="mt-1 text-sm text-muted">{job.company}</p>
                </div>
              </div>

              <button
                onClick={() => toggleSave(job.id)}
                aria-label="Save job"
                className={saved.includes(job.id) ? "text-forest" : "text-muted"}
              >
                <Bookmark fill={saved.includes(job.id) ? "currentColor" : "none"}/>
              </button>
            </div>

            <div className="mt-5 flex flex-wrap gap-4 text-xs text-muted">
              <span className="flex items-center gap-1">
                <MapPin size={14}/> {job.location}
              </span>
              <span>{job.type}</span>
              <span>{job.experience}</span>
            </div>

            <p className="mt-4 text-sm leading-6 text-muted">
              {job.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {job.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-[#F0F2ED] px-3 py-1 text-xs font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between border-t pt-5">
              <div>
                <p className="text-xs text-muted">Compensation</p>
                <p className="mt-1 font-extrabold">{job.salary}</p>
              </div>

              <button
                onClick={() => alert("Job application will be connected to the backend in the next phase.")}
                className="sb-button !px-4 !py-2.5"
              >
                Apply now <ArrowUpRight size={16}/>
              </button>
            </div>
          </article>
        ))}
      </div>

      {filteredJobs.length === 0 && (
        <div className="sb-card p-10 text-center text-muted">
          No matching jobs found. Try another search.
        </div>
      )}

    </div>
  );
}
