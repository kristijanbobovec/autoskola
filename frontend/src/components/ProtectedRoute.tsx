import { Navigate, Outlet, useLocation } from "react-router";
import LoadingState from "./LoadingState";
import { useAuth } from "../context/AuthContext";

interface ProtectedRouteArgs {
  // samo djelatnik (kategorije i instruktori)
  staffOnly?: boolean;
}

// Layout ruta: propušta dalje samo prijavljenog korisnika (i djelatnika ako je staffOnly)
export default function ProtectedRoute({
  staffOnly = false,
}: ProtectedRouteArgs) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <LoadingState />;

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (staffOnly && user.role !== "staff") {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
