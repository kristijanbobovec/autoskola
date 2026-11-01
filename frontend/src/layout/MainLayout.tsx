import { Outlet } from "react-router";

export default function MainLayout() {
  return (
    <main className="max-w-360 mx-auto mt-4 px-4">
      <Outlet />
    </main>
  );
}
