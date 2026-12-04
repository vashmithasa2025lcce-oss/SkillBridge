
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GraduationCap, Eye, EyeOff, ArrowRight } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.email.includes("@") || form.password.length < 6) {
      setError("Enter a valid email and password of at least 6 characters.");
      return;
    }

    const user = {
      name: form.email.split("@")[0],
      email: form.email,
      role: "student"
    };

    localStorage.setItem(
      "skillbridge-demo-user",
      JSON.stringify(user)
    );

    navigate("/dashboard");
  };

  return (
    <div className="grid min-h-screen bg-canvas lg:grid-cols-2">

      <div className="hidden flex-col justify-between bg-forest p-12 text-white lg:flex">
        <Link to="/" className="flex items-center gap-3 text-xl font-extrabold">
          <GraduationCap className="text-lime"/>
          skillbridge.
        </Link>

        <div className="max-w-lg">
          <p className="text-xs font-bold uppercase tracking-[3px] text-lime">
            Your next chapter starts here
          </p>

          <h1 className="mt-6 text-6xl font-extrabold leading-tight">
            Turn your skills into opportunities.
          </h1>

          <p className="mt-6 leading-7 text-white/65">
            Learn, practice, grow and discover the career
            you've been working towards.
          </p>
        </div>

        <p className="text-sm text-white/50">
          © 2026 SkillBridge
        </p>
      </div>

      <div className="flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md">

          <Link to="/" className="flex items-center gap-2 font-extrabold lg:hidden">
            <GraduationCap className="text-forest"/>
            skillbridge.
          </Link>

          <p className="mt-10 text-xs font-bold uppercase tracking-widest text-forest">
            Welcome back
          </p>

          <h2 className="mt-3 text-3xl font-extrabold">
            Sign in to SkillBridge
          </h2>

          <p className="mt-3 text-sm text-muted">
            Continue your learning and placement journey.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Email address
              </label>

              <input
                type="email"
                required
                value={form.email}
                onChange={e => setForm({
                  ...form,
                  email: e.target.value
                })}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-[#e5e9e2] bg-white p-3.5 text-sm outline-none focus:border-forest"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={form.password}
                  onChange={e => setForm({
                    ...form,
                    password: e.target.value
                  })}
                  placeholder="Enter password"
                  className="w-full rounded-xl border border-[#e5e9e2] bg-white p-3.5 pr-12 text-sm outline-none focus:border-forest"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-4 text-muted"
                >
                  {showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-sm text-red-600">{error}</p>
            )}

            <button className="sb-button w-full">
              Sign in <ArrowRight size={17}/>
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-muted">
            Don't have an account?{" "}
            <Link to="/register" className="font-bold text-forest">
              Create account
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}
