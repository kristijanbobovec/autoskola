import { Outlet } from "react-router";
import Navigation from "../components/Navigation";

export default function AppLayout() {
  return (
    <div className="bg-slate-50 flex flex-col">
      <Navigation />

      <Outlet />
    </div>
  );
}
