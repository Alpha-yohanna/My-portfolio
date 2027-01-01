import { MotionConfig } from "framer-motion";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Chat from "./components/chat/Chat";
import Footer from "./components/Footer";
import Nav from "./components/navigation/Nav";
import BookingPage from "./pages/BookingPage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import ProjectPage from "./pages/ProjectPage";
import TermsPage from "./pages/TermsPage";
import { useHashScroll } from "./hooks/useHashScroll";
import { useLenis } from "./hooks/useLenis";
import { useReducedMotion } from "./hooks/useReducedMotion";

function AppShell() {
  const reducedMotion = useReducedMotion();
  const { pathname } = useLocation();

  useLenis(!reducedMotion);
  useHashScroll();

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[100] -translate-y-24 bg-black px-5 py-3 font-semibold text-yellow focus:translate-y-0"
      >
        Skip to content
      </a>

      <Nav />

      <main key={pathname} id="main" tabIndex={-1} className="page-in outline-none">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/projects" element={<Navigate to="/#projects" replace />} />
          <Route path="/projects/:id" element={<ProjectPage />} />
          {/* The case studies that used to live here have been retired. */}
          <Route path="/products/*" element={<Navigate to="/#projects" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
      <Chat />
    </>
  );
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
