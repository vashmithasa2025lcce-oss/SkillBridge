
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  Code2,
  GraduationCap,
  Sparkles,
  Target,
  CheckCircle2,
  MoveUpRight,
} from "lucide-react";

const skills = [
  { name: "Frontend Development", count: "24 learning resources", icon: Code2 },
  { name: "Backend Development", count: "18 learning resources", icon: BrainCircuit },
  { name: "Cloud Computing", count: "16 learning resources", icon: Sparkles },
  { name: "Data Structures", count: "30 practice challenges", icon: Target },
];

const features = [
  {
    number: "01",
    title: "Know where you stand",
    description:
      "Understand your current skills and identify exactly what you need to improve before applying.",
  },
  {
    number: "02",
    title: "Practice with purpose",
    description:
      "Prepare for aptitude tests, technical interviews and real hiring challenges.",
  },
  {
    number: "03",
    title: "Find your opportunity",
    description:
      "Discover internships and jobs that match your skills, interests and career goals.",
  },
];

const opportunities = [
  {
    company: "Northstar Labs",
    title: "Frontend Developer Intern",
    type: "Internship",
    location: "Remote",
    skills: ["React", "JavaScript", "CSS"],
    color: "#E8F0E7",
    letter: "N",
  },
  {
    company: "Vertex Digital",
    title: "Junior MERN Developer",
    type: "Full time",
    location: "Chennai",
    skills: ["Node.js", "MongoDB", "React"],
    color: "#E9EAF8",
    letter: "V",
  },
  {
    company: "Cloudnest Systems",
    title: "Cloud Engineering Trainee",
    type: "Trainee",
    location: "Hybrid",
    skills: ["AWS", "Linux", "Networking"],
    color: "#F4EBDD",
    letter: "C",
  },
];

function Navbar() {
  return (
    <nav className="border-b border-[#e5e9e2] bg-[#f6f7f2]/95">
      <div className="sb-container flex h-[76px] items-center justify-between">
        <a href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-forest text-lime">
            <GraduationCap size={21} />
          </div>
          <span className="font-['Manrope'] text-xl font-extrabold tracking-tight">
            skillbridge<span className="text-forest">.</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 text-sm font-medium text-[#66716a] md:flex">
          <a href="#features" className="hover:text-forest">Features</a>
          <a href="#skills" className="hover:text-forest">Explore Skills</a>
          <a href="#opportunities" className="hover:text-forest">Opportunities</a>
          <a href="#how" className="hover:text-forest">How it works</a>
        </div>

        <div className="flex items-center gap-3">
          <a href="/login" className="hidden text-sm font-semibold md:block">
            Log in
          </a>
          <a href="/register" className="sb-button !px-4 !py-2.5">
            Get started <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="sb-container grid items-center gap-12 py-16 md:grid-cols-2 md:py-24">
      <div>
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#dce5d8] bg-white px-3 py-2 text-xs font-semibold">
          <Sparkles size={14} className="text-forest" />
          Your career, built with intention
        </div>

        <h1 className="max-w-xl font-['Manrope'] text-5xl font-extrabold leading-[1.08] tracking-[-2.5px] md:text-7xl">
          Learn skills.
          <br />
          <span className="text-forest">Build your</span>
          <br />
          future.
        </h1>

        <p className="mt-6 max-w-lg text-base leading-7 text-muted md:text-lg">
          One space to sharpen your skills, practice interviews,
          discover opportunities and become the candidate companies want.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href="/register" className="sb-button">
            Start your journey <ArrowRight size={17} />
          </a>
          <a href="#features" className="sb-button-light">
            Explore platform
          </a>
        </div>

        <div className="mt-10 flex items-center gap-3">
          <div className="flex -space-x-2">
            {["#D9E8CF", "#F2DCCB", "#D7DDF1", "#E9D8EC"].map((color, i) => (
              <div
                key={i}
                className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#f6f7f2] text-xs font-bold"
                style={{ background: color }}
              >
                {["S", "A", "R", "M"][i]}
              </div>
            ))}
          </div>
          <p className="text-sm text-muted">
            Built for students who are <strong className="text-ink">ready to grow</strong>
          </p>
        </div>
      </div>

      <div className="relative">
        <div className="overflow-hidden rounded-[28px] bg-forest p-6 text-white md:p-9">
          <div className="flex items-center justify-between">
            <span className="text-sm text-white/70">Career readiness</span>
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-lime">
              Live progress
            </span>
          </div>

          <div className="mt-8 flex items-center gap-5">
            <div className="relative flex h-32 w-32 shrink-0 items-center justify-center rounded-full border-[10px] border-white/10">
              <div className="absolute inset-[-10px] rounded-full border-[10px] border-lime border-b-transparent border-r-transparent rotate-45" />
              <div>
                <div className="text-4xl font-extrabold">78</div>
                <div className="text-center text-xs text-white/60">out of 100</div>
              </div>
            </div>
            <div>
              <div className="text-lg font-bold">You're getting there.</div>
              <p className="mt-2 text-sm leading-6 text-white/65">
                A little consistency today can open a big opportunity tomorrow.
              </p>
            </div>
          </div>

          <div className="mt-9 space-y-4">
            {[
              ["Technical skills", 85],
              ["Interview practice", 62],
              ["Projects", 80],
            ].map(([label, value]) => (
              <div key={label}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-white/75">{label}</span>
                  <span>{value}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-lime"
                    style={{ width: `${value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-between rounded-2xl bg-white/10 p-4">
            <div>
              <div className="text-xs text-white/60">Recommended next step</div>
              <div className="mt-1 font-semibold">Practice React interviews</div>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-lime text-forest">
              <ArrowUpRight size={19} />
            </div>
          </div>
        </div>

        <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-[#e5e9e2] bg-white p-4 shadow-lg md:block">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#E6F3E7] p-2 text-forest">
              <CheckCircle2 size={21} />
            </div>
            <div>
              <div className="text-xs text-muted">Weekly goal</div>
              <div className="text-sm font-bold">4 of 5 completed</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="features" className="bg-white py-20">
      <div className="sb-container">
        <div className="max-w-2xl">
          <div className="text-xs font-bold uppercase tracking-[2px] text-forest">
            The SkillBridge approach
          </div>
          <h2 className="mt-4 font-['Manrope'] text-3xl font-extrabold tracking-tight md:text-5xl">
            Your preparation.
            <br />
            Your progress. Your next step.
          </h2>
          <p className="mt-5 leading-7 text-muted">
            Stop jumping between platforms. Build your career journey
            with a structured approach that keeps you moving forward.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.number} className="sb-card p-7">
              <div className="text-sm font-bold text-forest">{feature.number}</div>
              <h3 className="mt-5 font-['Manrope'] text-xl font-extrabold">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                {feature.description}
              </p>
              <div className="mt-6 flex h-10 w-10 items-center justify-center rounded-full bg-[#E9F0E7] text-forest">
                <MoveUpRight size={19} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="sb-container py-20">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <div className="text-xs font-bold uppercase tracking-[2px] text-forest">
            Explore your path
          </div>
          <h2 className="mt-3 font-['Manrope'] text-3xl font-extrabold md:text-4xl">
            Skills that move you forward
          </h2>
        </div>
        <a href="/skills" className="text-sm font-bold text-forest">
          Explore all skills <ArrowRight size={16} className="inline" />
        </a>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((skill) => {
          const Icon = skill.icon;
          return (
            <a
              href="/skills"
              key={skill.name}
              className="sb-card group p-6 transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8F0E7] text-forest">
                <Icon size={22} />
              </div>
              <h3 className="mt-5 font-bold">{skill.name}</h3>
              <p className="mt-2 text-sm text-muted">{skill.count}</p>
              <ArrowUpRight
                size={18}
                className="mt-6 text-forest transition group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          );
        })}
      </div>
    </section>
  );
}

function Opportunities() {
  return (
    <section id="opportunities" className="bg-white py-20">
      <div className="sb-container">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-[2px] text-forest">
              Find your opportunity
            </div>
            <h2 className="mt-3 font-['Manrope'] text-3xl font-extrabold md:text-4xl">
              Start with the right opening
            </h2>
          </div>
          <a href="/jobs" className="text-sm font-bold text-forest">
            View opportunities <ArrowRight size={16} className="inline" />
          </a>
        </div>

        <div className="mt-10 space-y-4">
          {opportunities.map((job) => (
            <div
              key={job.title}
              className="flex flex-col gap-5 rounded-2xl border border-[#e5e9e2] p-5 transition hover:shadow-md md:flex-row md:items-center md:justify-between"
            >
              <div className="flex items-center gap-4">
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-2xl text-xl font-extrabold"
                  style={{ background: job.color }}
                >
                  {job.letter}
                </div>
                <div>
                  <h3 className="font-bold">{job.title}</h3>
                  <p className="mt-1 text-sm text-muted">
                    {job.company} · {job.location}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {job.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-[#F1F3EE] px-3 py-1 text-xs font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between gap-4 md:justify-end">
                <span className="rounded-full bg-[#EAF2E8] px-3 py-1.5 text-xs font-bold text-forest">
                  {job.type}
                </span>
                <a href="/jobs" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e5e9e2] hover:bg-[#F1F3EE]">
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how" className="sb-container py-20">
      <div className="rounded-[28px] bg-[#E9EEE5] p-8 md:p-14">
        <div className="max-w-xl">
          <div className="text-xs font-bold uppercase tracking-[2px] text-forest">
            A simple process
          </div>
          <h2 className="mt-4 font-['Manrope'] text-3xl font-extrabold md:text-5xl">
            Small steps.
            <br />
            Stronger career.
          </h2>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {[
            ["01", "Create your profile", "Tell us what you know, what you study and where you want to go."],
            ["02", "Build your abilities", "Follow skill paths and practice questions to strengthen your foundation."],
            ["03", "Take your next step", "Apply for opportunities that align with your skills and goals."],
          ].map(([number, title, description]) => (
            <div key={number} className="border-t border-[#cbd6c6] pt-5">
              <span className="text-sm font-bold text-forest">{number}</span>
              <h3 className="mt-3 text-lg font-extrabold">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#65736A]">{description}</p>
            </div>
          ))}
        </div>

        <a href="/register" className="sb-button mt-10">
          Create your free profile <ArrowRight size={16} />
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#e5e9e2] bg-white py-8">
      <div className="sb-container flex flex-col justify-between gap-5 md:flex-row md:items-center">
        <div>
          <div className="font-['Manrope'] text-lg font-extrabold">
            skillbridge<span className="text-forest">.</span>
          </div>
          <p className="mt-1 text-sm text-muted">
            A better bridge between learning and opportunity.
          </p>
        </div>
        <div className="text-sm text-muted">
          © 2026 SkillBridge. Built for students, powered by ambition.
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Skills />
      <Opportunities />
      <HowItWorks />
      <Footer />
    </>
  );
}
