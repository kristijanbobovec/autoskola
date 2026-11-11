import { Navigate, createBrowserRouter, RouterProvider } from "react-router";
import AppLayout from "./layout/AppLayout";
import Authentification from "./pages/Authentification";
import NotFound from "./pages/NotFound";
import MainLayout from "./layout/MainLayout";
import Candidates from "./pages/Candidates";
import candidatesLoader from "./loaders/candidatesLoader";
import CandidatesError from "./components/candidates/CandidatesError";
import CandidatesFallback from "./components/candidates/CandidatesFallback";

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        path: "/login",
        element: <Authentification />,
      },
      {
        element: <MainLayout />,
        children: [
          {
            index: true,
            element: <Navigate to="/candidates" replace />,
          },
          {
            path: "/candidates",
            element: <Candidates />,
            loader: candidatesLoader,
            errorElement: <CandidatesError />,
            hydrateFallbackElement: <CandidatesFallback />,
          },
        ],
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
