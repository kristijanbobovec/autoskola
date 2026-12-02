import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import { Provider } from "react-redux";
import { store } from "./store/store";
import { AuthProvider } from "./context/AuthContext";
import AppLayout from "./layout/AppLayout";
import MainLayout from "./layout/MainLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import GuestRoute from "./components/GuestRoute";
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

// Deklarativni router (bez loadera/actions): podaci idu kroz Redux (store/), prijava kroz Context.
// Pristup (design.md): čitanje je javno; kandidate i vožnje mijenja prijavljeni
// korisnik, a instruktore i kategorije samo djelatnik (staff).
export default function App() {
  return (
    <Provider store={store}>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<AppLayout />}>
              <Route element={<GuestRoute />}>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
              </Route>

              <Route element={<MainLayout />}>
                <Route index element={<Navigate to="/candidates" replace />} />

                <Route path="/candidates">
                  <Route index element={<Candidates />} />
                  <Route path=":id" element={<CandidateView />} />
                  <Route element={<ProtectedRoute />}>
                    <Route
                      path="new"
                      element={<CandidateFormPage mode="create" />}
                    />
                    <Route
                      path=":id/edit"
                      element={<CandidateFormPage mode="edit" />}
                    />
                  </Route>
                </Route>

                <Route path="/instructors">
                  <Route index element={<Instructors />} />
                  <Route path=":id" element={<InstructorView />} />
                  <Route element={<ProtectedRoute staffOnly />}>
                    <Route
                      path="new"
                      element={<InstructorFormPage mode="create" />}
                    />
                    <Route
                      path=":id/edit"
                      element={<InstructorFormPage mode="edit" />}
                    />
                  </Route>
                </Route>

                <Route path="/lessons">
                  <Route index element={<Lessons />} />
                  <Route path=":id" element={<LessonView />} />
                  <Route element={<ProtectedRoute />}>
                    <Route
                      path="new"
                      element={<LessonFormPage mode="create" />}
                    />
                    <Route
                      path=":id/edit"
                      element={<LessonFormPage mode="edit" />}
                    />
                  </Route>
                </Route>

                <Route path="/categories">
                  <Route index element={<Categories />} />
                  <Route path=":id" element={<CategoryView />} />
                  <Route element={<ProtectedRoute staffOnly />}>
                    <Route
                      path="new"
                      element={<CategoryFormPage mode="create" />}
                    />
                    <Route
                      path=":id/edit"
                      element={<CategoryFormPage mode="edit" />}
                    />
                  </Route>
                </Route>
              </Route>

              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </Provider>
  );
}
