
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  UserRound,
  Code2,
  BriefcaseBusiness,
  BookOpen,
  BrainCircuit,
  ClipboardList,
  FileText,
  Bookmark,
  Bell,
  Settings,
  GraduationCap,
  LogOut,
  X
} from "lucide-react";

const menuItems = [
  { name: "Overview", path: "/dashboard", icon: LayoutDashboard },
  { name: "My Profile", path: "/profile", icon: UserRound },
  { name: "My Skills", path: "/skills", icon: Code2 },
  { name: "Find Jobs", path: "/jobs", icon: BriefcaseBusiness },
  { name: "Applications", path: "/applications", icon: ClipboardList },
  { name: "Learning Hub", path: "/learning", icon: BookOpen },
  { name: "Interview Practice", path: "/interview", icon: BrainCircuit },
  { name: "Aptitude Tests", path: "/aptitude", icon: FileText },
  { name: "Resume Builder", path: "/resume", icon: FileText },
  { name: "Saved Jobs", path: "/saved-jobs", icon: Bookmark },
  { name: "Notifications", path: "/notifications", icon: Bell },
  { name: "Settings", path: "/settings", icon: Settings }
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-[#e5e9e2] bg-white transition-transform duration-300 lg:translate-x-0 ${
        open ? "translate-x-0" : "-translate-x-full"
      }`}>
        <div className="flex h-[76px] items-center justify-between border-b px-6">
          <a href="/" className="flex items-center gap-2">
            <div className="rounded-xl bg-forest p-2 text-lime">
              <GraduationCap size={21} />
            </div>
            <span className="text-xl font-extrabold">
              skillbridge<span className="text-forest">.</span>
            </span>
          </a>

          <button onClick={onClose} className="lg:hidden">
            <X />
          </button>
        </div>

        <div className="px-4 py-5">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[2px] text-muted">
            Student workspace
          </p>

          <nav className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/dashboard"}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-[#E9F0E7] text-forest"
                        : "text-[#68736b] hover:bg-[#f5f7f3]"
                    }`
                  }
                >
                  <Icon size={18} />
                  {item.name}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t p-4">
          <button
            onClick={() => {
              localStorage.removeItem("skillbridge-demo-user");
              window.location.href = "/login";
            }}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-600 hover:bg-red-50"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
