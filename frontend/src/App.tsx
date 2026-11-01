import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import AppLayout from "./layout/AppLayout";
import Authentification from "./pages/Authentification";
import NotFound from "./pages/NotFound";
import MainLayout from "./layout/MainLayout";
import Candidates from "./pages/Candidates";
import Instructors from "./pages/Instructors";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/login" element={<Authentification />} />

          <Route element={<MainLayout />}>
            <Route index element={<Navigate to="/candidates" />} />
            <Route path="/candidates" element={<Candidates />} />
            <Route path="/instructors" element={<Instructors />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
