
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GraduationCap, ArrowRight } from "lucide-react";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    college: "",
    department: ""
  });

  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (!form.email.includes("@")) {
      setError("Enter a valid email address.");
      return;
    }

    const user = {
      name: form.name,
      email: form.email,
      college: form.college,
      department: form.department,
      role: "student"
    };

    localStorage.setItem(
      "skillbridge-demo-user",
      JSON.stringify(user)
    );

    navigate("/dashboard");
  };

  const update = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas p-5">

      <div className="sb-card w-full max-w-xl p-7 md:p-10">

        <Link to="/" className="flex items-center gap-2 text-xl font-extrabold">
          <GraduationCap className="text-forest"/>
          skillbridge.
        </Link>

        <p className="mt-8 text-xs font-bold uppercase tracking-widest text-forest">
          Begin your journey
        </p>

        <h1 className="mt-3 text-3xl font-extrabold">
          Create your student account
        </h1>

        <p className="mt-2 text-sm text-muted">
          Build your profile and start preparing for your career.
        </p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Full name
            </label>
            <input
              name="name"
              value={form.name}
              onChange={update}
              placeholder="Your full name"
              required
              className="w-full rounded-xl border p-3 outline-none focus:border-forest"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Email address
            </label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={update}
              placeholder="you@example.com"
              required
              className="w-full rounded-xl border p-3 outline-none focus:border-forest"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              College name
            </label>
            <input
              name="college"
              value={form.college}
              onChange={update}
              placeholder="Enter your college"
              required
              className="w-full rounded-xl border p-3 outline-none focus:border-forest"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Department
            </label>
            <select
              name="department"
              value={form.department}
              onChange={update}
              required
              className="w-full rounded-xl border p-3 outline-none focus:border-forest"
            >
              <option value="">Select department</option>
              <option>Computer Science</option>
              <option>Information Technology</option>
              <option>Computer and Communication Engineering</option>
              <option>Electronics and Communication</option>
              <option>Electrical Engineering</option>
              <option>Mechanical Engineering</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Password
            </label>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={update}
              placeholder="Minimum 6 characters"
              required
              className="w-full rounded-xl border p-3 outline-none focus:border-forest"
            />
          </div>

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          <button className="sb-button w-full">
            Create account <ArrowRight size={17}/>
          </button>

        </form>

        <p className="mt-6 text-center text-sm text-muted">
          Already registered?{" "}
          <Link to="/login" className="font-bold text-forest">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}
