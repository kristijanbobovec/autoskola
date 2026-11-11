import { Outlet } from "react-router";

export default function MainLayout() {
  return (
    <main className="mx-auto max-w-7xl px-4 pt-6 pb-10 sm:px-8 sm:pt-8 sm:pb-12">
      <Outlet />
    </main>
  );
}
