import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import AppLayout from "./layout/AppLayout";
import MainLayout from "./layout/MainLayout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";
import Candidates from "./pages/Candidates";
import CandidateView from "./pages/CandidateView";
import CandidateFormPage from "./pages/CandidateFormPage";
import Instructors from "./pages/Instructors";
import InstructorView from "./pages/InstructorView";
import InstructorFormPage from "./pages/InstructorFormPage";
import Lessons from "./pages/Lessons";
import LessonView from "./pages/LessonView";
import LessonFormPage from "./pages/LessonFormPage";
import Categories from "./pages/Categories";
import CategoryView from "./pages/CategoryView";
import CategoryFormPage from "./pages/CategoryFormPage";

// Deklarativni router (bez loadera/actions): podaci idu kroz Context i Redux.
// TODO: Redux <Provider> i Context provideri oko <BrowserRouter>, zaštita ruta (prijava, staff)
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route element={<MainLayout />}>
            <Route index element={<Navigate to="/candidates" replace />} />

            <Route path="/candidates">
              <Route index element={<Candidates />} />
              <Route path="new" element={<CandidateFormPage mode="create" />} />
              <Route path=":id" element={<CandidateView />} />
              <Route
                path=":id/edit"
                element={<CandidateFormPage mode="edit" />}
              />
            </Route>

            <Route path="/instructors">
              <Route index element={<Instructors />} />
              <Route
                path="new"
                element={<InstructorFormPage mode="create" />}
              />
              <Route path=":id" element={<InstructorView />} />
              <Route
                path=":id/edit"
                element={<InstructorFormPage mode="edit" />}
              />
            </Route>

            <Route path="/lessons">
              <Route index element={<Lessons />} />
              <Route path="new" element={<LessonFormPage mode="create" />} />
              <Route path=":id" element={<LessonView />} />
              <Route path=":id/edit" element={<LessonFormPage mode="edit" />} />
            </Route>

            <Route path="/categories">
              <Route index element={<Categories />} />
              <Route path="new" element={<CategoryFormPage mode="create" />} />
              <Route path=":id" element={<CategoryView />} />
              <Route
                path=":id/edit"
                element={<CategoryFormPage mode="edit" />}
              />
            </Route>
          </Route>

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
