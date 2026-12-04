
import { Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Jobs from "./pages/Jobs";
import Skills from "./pages/Skills";
import Applications from "./pages/Applications";
import InterviewPractice from "./pages/InterviewPractice";
import Aptitude from "./pages/Aptitude";
import NotFound from "./pages/NotFound";

import PortalLayout from "./components/PortalLayout";
import ComingSoon from "./components/ComingSoon";

function DemoProtectedRoute() {
  const user = localStorage.getItem("skillbridge-demo-user");

  return user ? <PortalLayout /> : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <Routes>
      {/* Public website */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Student portal */}
      <Route element={<DemoProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/applications" element={<Applications />} />
        <Route path="/interview" element={<InterviewPractice />} />
        <Route path="/aptitude" element={<Aptitude />} />

        {/* Modules to develop */}
        <Route
          path="/profile"
          element={<ComingSoon title="My Profile" description="Manage your personal details, education, projects, skills and resume." />}
        />

        <Route
          path="/learning"
          element={<ComingSoon title="Learning Hub" description="Explore technology courses, learning paths and track your course progress." />}
        />

        <Route
          path="/resume"
          element={<ComingSoon title="Resume Builder" description="Create, edit and download professional resumes." />}
        />

        <Route
          path="/saved-jobs"
          element={<ComingSoon title="Saved Opportunities" description="View and manage your bookmarked jobs and internships." />}
        />

        <Route
          path="/notifications"
          element={<ComingSoon title="Notifications" description="See application updates, interview reminders and learning notifications." />}
        />

        <Route
          path="/settings"
          element={<ComingSoon title="Settings" description="Manage your account and application preferences." />}
        />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
