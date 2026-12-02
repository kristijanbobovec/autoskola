import { Outlet } from "react-router";
import Navigation from "../components/Navigation";
import { DUMMY_USER } from "../data/dummy";

export default function AppLayout() {
  // TODO: prijavljeni korisnik (undefined = gost) i odjava
  const user = DUMMY_USER;

  return (
    <>
      <Navigation user={user} onLogout={undefined} />
      <Outlet />
    </>
  );
}
