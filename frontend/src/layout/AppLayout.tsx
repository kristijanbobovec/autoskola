import { Outlet } from "react-router";
import Navigation from "../components/Navigation";
import Toasts from "../components/Toasts";
import { useAuth } from "../context/AuthContext";

export default function AppLayout() {
  const { user, logout } = useAuth();

  return (
    <>
      <Navigation user={user ?? undefined} onLogout={logout} />
      <Outlet />
      <Toasts />
    </>
  );
}
