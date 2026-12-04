
import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Menu, Bell, Search, ChevronDown } from "lucide-react";
import Sidebar from "./Sidebar";

export default function PortalLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const user = JSON.parse(
    localStorage.getItem("skillbridge-demo-user") || "{}"
  );

  return (
    <div className="min-h-screen bg-canvas">
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="min-h-screen lg:pl-64">
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[#e5e9e2] bg-white/95 px-5 backdrop-blur md:px-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 hover:bg-gray-100 lg:hidden"
            >
              <Menu size={22} />
            </button>

            <div className="relative hidden md:block">
              <Search
                size={17}
                className="absolute left-3 top-3 text-muted"
              />
              <input
                placeholder="Search anything..."
                className="w-64 rounded-xl border border-[#e5e9e2] bg-[#f8f9f6] py-2.5 pl-10 pr-4 text-sm outline-none focus:border-forest"
              />
            </div>

            <span className="font-bold md:hidden">Workspace</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              aria-label="Notifications"
              className="relative rounded-full p-2 hover:bg-gray-100"
            >
              <Bell size={20} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
            </button>

            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E5F0E4] font-bold text-forest">
                {(user.name || "S").charAt(0).toUpperCase()}
              </div>

              <div className="hidden sm:block">
                <p className="text-sm font-bold">
                  {user.name || "Student"}
                </p>
                <p className="text-xs text-muted">Student account</p>
              </div>

              <ChevronDown size={15} className="hidden sm:block" />
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-7xl p-5 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
