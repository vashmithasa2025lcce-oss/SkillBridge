
import {
  BriefcaseBusiness,
  Code2,
  Trophy,
  Target,
  ArrowRight,
  Clock,
  CheckCircle2,
  TrendingUp
} from "lucide-react";

import StatCard from "../components/StatCard";

const applications = [
  {
    company: "Vertex Digital",
    role: "MERN Stack Developer",
    date: "28 Nov 2026",
    status: "Shortlisted"
  },
  {
    company: "Northstar Labs",
    role: "Frontend Developer Intern",
    date: "26 Nov 2026",
    status: "Under Review"
  },
  {
    company: "Cloudnest Systems",
    role: "Cloud Trainee",
    date: "24 Nov 2026",
    status: "Applied"
  }
];

const skills = [
  { name: "JavaScript", value: 85 },
  { name: "React", value: 70 },
  { name: "Node.js", value: 55 },
  { name: "MongoDB", value: 65 }
];

export default function Dashboard() {
  const user = JSON.parse(
    localStorage.getItem("skillbridge-demo-user") || "{}"
  );

  return (
    <div className="space-y-8">

      <section className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-forest">
            MONDAY, YOUR CAREER JOURNEY CONTINUES
          </p>

          <h1 className="mt-2 text-3xl font-extrabold tracking-tight">
            Welcome back, {user.name || "Student"}!
          </h1>

          <p className="mt-2 text-sm text-muted">
            Keep learning, keep building and keep moving forward.
          </p>
        </div>

        <a href="/jobs" className="sb-button">
          Explore opportunities <ArrowRight size={17} />
        </a>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Applied Jobs"
          value="12"
          subtitle="3 applications this week"
          icon={BriefcaseBusiness}
        />

        <StatCard
          title="Skills Developed"
          value="08"
          subtitle="Across 4 technologies"
          icon={Code2}
          color="bg-blue-50"
        />

        <StatCard
          title="Interview Practice"
          value="24"
          subtitle="Questions completed"
          icon={Trophy}
          color="bg-orange-50"
        />

        <StatCard
          title="Career Readiness"
          value="78%"
          subtitle="Keep improving your skills"
          icon={Target}
          color="bg-purple-50"
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-3">

        <div className="sb-card p-6 xl:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-extrabold">
                Your career readiness
              </h2>
              <p className="mt-1 text-sm text-muted">
                Progress across important placement areas
              </p>
            </div>

            <TrendingUp className="text-forest" />
          </div>

          <div className="mt-8 flex flex-col items-center gap-8 sm:flex-row">
            <div className="flex h-40 w-40 shrink-0 items-center justify-center rounded-full"
              style={{
                background: "conic-gradient(#244D3A 78%, #E8ECE5 0)"
              }}
            >
              <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-white">
                <span className="text-4xl font-extrabold">78</span>
                <span className="text-xs text-muted">Out of 100</span>
              </div>
            </div>

            <div className="w-full space-y-5">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="font-semibold">{skill.name}</span>
                    <span className="text-muted">{skill.value}%</span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-[#EDF0EA]">
                    <div
                      className="h-full rounded-full bg-forest"
                      style={{ width: `${skill.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-forest p-6 text-white">
          <div className="flex items-center gap-2 text-lime">
            <Target size={20} />
            <span className="text-sm font-semibold">Weekly goals</span>
          </div>

          <h2 className="mt-6 text-3xl font-extrabold">
            4/5 completed
          </h2>

          <p className="mt-2 text-sm text-white/65">
            You're building a great learning habit.
          </p>

          <div className="mt-7 space-y-4">
            {[
              "Practice 10 JavaScript questions",
              "Complete React learning module",
              "Update your resume",
              "Apply for 2 internships",
              "Complete aptitude test"
            ].map((goal, index) => (
              <div key={goal} className="flex items-center gap-3 text-sm">
                <CheckCircle2
                  size={18}
                  className={index < 4 ? "text-lime" : "text-white/40"}
                />
                <span className={index < 4 ? "" : "text-white/60"}>
                  {goal}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sb-card overflow-hidden">
        <div className="flex items-center justify-between p-6">
          <div>
            <h2 className="text-lg font-extrabold">
              Recent applications
            </h2>
            <p className="mt-1 text-sm text-muted">
              Keep track of your opportunities
            </p>
          </div>

          <a href="/applications" className="text-sm font-bold text-forest">
            View all
          </a>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="bg-[#F7F8F5] text-muted">
              <tr>
                <th className="px-6 py-4">Company / Role</th>
                <th className="px-6 py-4">Applied date</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {applications.map((app) => (
                <tr key={app.role} className="border-t border-[#edf0ea]">
                  <td className="px-6 py-4">
                    <p className="font-bold">{app.company}</p>
                    <p className="mt-1 text-xs text-muted">{app.role}</p>
                  </td>

                  <td className="px-6 py-4 text-muted">
                    {app.date}
                  </td>

                  <td className="px-6 py-4">
                    <span className="rounded-full bg-[#E9F0E7] px-3 py-1.5 text-xs font-semibold text-forest">
                      {app.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        <a href="/interview" className="sb-card flex items-center justify-between p-6 hover:shadow-md">
          <div>
            <p className="text-sm font-semibold text-forest">
              PREPARE FOR PLACEMENTS
            </p>
            <h3 className="mt-3 text-xl font-extrabold">
              Practice interviews
            </h3>
            <p className="mt-2 text-sm text-muted">
              Test your technical knowledge.
            </p>
          </div>
          <BrainCircuit size={40} className="text-forest" />
        </a>

        <a href="/aptitude" className="sb-card flex items-center justify-between p-6 hover:shadow-md">
          <div>
            <p className="text-sm font-semibold text-forest">
              TEST YOUR ABILITY
            </p>
            <h3 className="mt-3 text-xl font-extrabold">
              Aptitude challenges
            </h3>
            <p className="mt-2 text-sm text-muted">
              Improve your placement test performance.
            </p>
          </div>
          <Clock size={40} className="text-forest" />
        </a>
      </section>

    </div>
  );
}
