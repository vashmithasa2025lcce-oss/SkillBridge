
import { useState } from "react";
import { Plus, Trash2, Code2, Search } from "lucide-react";

const initialSkills = [
  { id: 1, name: "JavaScript", level: "Advanced", progress: 85 },
  { id: 2, name: "React", level: "Intermediate", progress: 65 },
  { id: 3, name: "Node.js", level: "Beginner", progress: 35 },
  { id: 4, name: "MongoDB", level: "Intermediate", progress: 60 },
  { id: 5, name: "Java", level: "Advanced", progress: 90 }
];

export default function Skills() {
  const [skills, setSkills] = useState(initialSkills);
  const [name, setName] = useState("");
  const [level, setLevel] = useState("Beginner");
  const [search, setSearch] = useState("");

  const addSkill = (e) => {
    e.preventDefault();

    if (!name.trim()) return;

    const progress = {
      Beginner: 25,
      Intermediate: 60,
      Advanced: 90
    }[level];

    setSkills([
      ...skills,
      {
        id: Date.now(),
        name: name.trim(),
        level,
        progress
      }
    ]);

    setName("");
    setLevel("Beginner");
  };

  const deleteSkill = (id) => {
    setSkills(skills.filter((skill) => skill.id !== id));
  };

  const updateLevel = (id, newLevel) => {
    const progress = {
      Beginner: 25,
      Intermediate: 60,
      Advanced: 90
    }[newLevel];

    setSkills(skills.map((skill) =>
      skill.id === id
        ? { ...skill, level: newLevel, progress }
        : skill
    ));
  };

  const filteredSkills = skills.filter((skill) =>
    skill.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-7">

      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-forest">
          Personal development
        </p>
        <h1 className="mt-2 text-3xl font-extrabold">My Skills</h1>
        <p className="mt-2 text-sm text-muted">
          Manage your technical skills and track your progress.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <div className="sb-card p-5">
          <p className="text-sm text-muted">Total skills</p>
          <h2 className="mt-3 text-3xl font-extrabold">{skills.length}</h2>
        </div>

        <div className="sb-card p-5">
          <p className="text-sm text-muted">Advanced skills</p>
          <h2 className="mt-3 text-3xl font-extrabold">
            {skills.filter(s => s.level === "Advanced").length}
          </h2>
        </div>

        <div className="sb-card p-5">
          <p className="text-sm text-muted">Average proficiency</p>
          <h2 className="mt-3 text-3xl font-extrabold">
            {skills.length
              ? Math.round(skills.reduce((a, s) => a + s.progress, 0) / skills.length)
              : 0}%
          </h2>
        </div>
      </div>

      <form onSubmit={addSkill} className="sb-card p-6">
        <h2 className="text-lg font-extrabold">Add a new skill</h2>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Example: Python"
            className="rounded-xl border p-3 text-sm outline-none focus:border-forest"
            required
          />

          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="rounded-xl border p-3 text-sm outline-none focus:border-forest"
          >
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>

          <button className="sb-button">
            <Plus size={18} /> Add Skill
          </button>
        </div>
      </form>

      <div className="sb-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-lg font-extrabold">Your skills</h2>

          <div className="relative">
            <Search className="absolute left-3 top-3 text-muted" size={17}/>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search skills..."
              className="rounded-xl border py-2.5 pl-10 pr-3 text-sm outline-none"
            />
          </div>
        </div>

        <div className="mt-6 space-y-6">
          {filteredSkills.map((skill) => (
            <div key={skill.id}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-[#E9F0E7] p-3 text-forest">
                    <Code2 size={20}/>
                  </div>
                  <div>
                    <h3 className="font-bold">{skill.name}</h3>
                    <p className="text-xs text-muted">{skill.level}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <select
                    value={skill.level}
                    onChange={(e) => updateLevel(skill.id, e.target.value)}
                    className="rounded-lg border p-2 text-xs"
                  >
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>

                  <button
                    onClick={() => deleteSkill(skill.id)}
                    aria-label={`Delete ${skill.name}`}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 size={18}/>
                  </button>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-3">
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-forest"
                    style={{ width: `${skill.progress}%` }}
                  />
                </div>
                <span className="w-12 text-right text-xs font-bold">
                  {skill.progress}%
                </span>
              </div>
            </div>
          ))}

          {filteredSkills.length === 0 && (
            <p className="py-8 text-center text-sm text-muted">
              No skills found.
            </p>
          )}
        </div>
      </div>

    </div>
  );
}
