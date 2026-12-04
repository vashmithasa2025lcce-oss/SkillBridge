
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
      <h1 className="text-6xl font-extrabold text-forest">404</h1>
      <h2 className="mt-4 text-2xl font-bold">Page not found</h2>
      <p className="mt-2 text-muted">
        The page you are looking for doesn't exist.
      </p>
      <Link to="/dashboard" className="sb-button mt-6">
        <ArrowLeft size={16}/> Back to dashboard
      </Link>
    </div>
  );
}
