import { Outlet } from "react-router";
import Navigation from "../components/Navigation";

export default function AppLayout() {
  return (
    <>
      <Navigation />

      <Outlet />
    </>
  );
}
