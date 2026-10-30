import { BrowserRouter, Routes, Route } from "react-router";
import AppLayout from "./layout/AppLayout";
import Authentification from "./pages/Authentification";
import NotFound from "./pages/NotFound";
import MainLayout from "./layout/MainLayout";
import Candidates from "./pages/Candidates";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/login" element={<Authentification />} />

          <Route element={<MainLayout />}>
            <Route path="/candidates" element={<Candidates />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
