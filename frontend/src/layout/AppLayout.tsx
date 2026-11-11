import { Outlet } from "react-router";
import Navigation from "../components/Navigation";
import { DUMMY_USER, DUMMY_VIEW } from "../data/dummy";

export default function AppLayout() {
  return (
    <>
      {/* DUMMY: korisnik dolazi iz auth stanja */}
      <Navigation user={DUMMY_VIEW.isGuest ? undefined : DUMMY_USER} />

      <Outlet />
    </>
  );
}
