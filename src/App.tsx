import { Suspense, lazy } from "react";
import { useRoutes, Routes, Route } from "react-router-dom";
import Home from "./components/home";

// Secondary pages are code-split so the home page loads faster.
const CertificatesPage = lazy(() => import("./components/CertificatesPage"));
const ProjectDetailsPage = lazy(() => import("./components/ProjectDetailsPage"));
import routes from "tempo-routes";

function App() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0D0D0D]" />}>
      <>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:slug" element={<ProjectDetailsPage />} />
          <Route path="/certificates" element={<CertificatesPage />} />
        </Routes>
        {import.meta.env.VITE_TEMPO === "true" && useRoutes(routes)}
      </>
    </Suspense>
  );
}

export default App;
