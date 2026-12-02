import { Navigate, Outlet, useLocation, type Location } from "react-router";
import { useAuth } from "../context/AuthContext";

// Prijava i registracija samo za goste. Nakon prijave korisnik se vraća
// na stranicu s koje ga je ProtectedRoute poslao (state.from) ili na početnu.
export default function GuestRoute() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return null;

  if (user) {
    const from = (location.state as { from?: Location } | null)?.from;
    return <Navigate to={from ?? "/"} replace />;
  }

  return <Outlet />;
}
