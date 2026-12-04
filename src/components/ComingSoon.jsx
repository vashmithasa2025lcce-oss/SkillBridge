
import { Sparkles } from "lucide-react";

export default function ComingSoon({ title, description }) {
  return (
    <div className="sb-card flex min-h-[400px] flex-col items-center justify-center p-8 text-center">
      <div className="rounded-2xl bg-[#E9F0E7] p-5 text-forest">
        <Sparkles size={35}/>
      </div>

      <h1 className="mt-6 text-3xl font-extrabold">{title}</h1>

      <p className="mt-3 max-w-md text-sm leading-6 text-muted">
        {description || "This module will be developed in the next SkillBridge development phase."}
      </p>

      <span className="mt-6 rounded-full bg-[#E9F0E7] px-4 py-2 text-xs font-bold text-forest">
        Coming in the next development phase
      </span>
    </div>
  );
}
