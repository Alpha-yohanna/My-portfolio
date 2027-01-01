import { MotionConfig } from "framer-motion";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Nav from "./components/navigation/Nav";
import BookingPage from "./pages/BookingPage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import ProductCaseStudyPage from "./pages/ProductCaseStudyPage";
import TermsPage from "./pages/TermsPage";
import { useHashScroll } from "./hooks/useHashScroll";
import { useLenis } from "./hooks/useLenis";
import { useReducedMotion } from "./hooks/useReducedMotion";

function AppShell() {
  const reducedMotion = useReducedMotion();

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

      <main id="main" tabIndex={-1} className="outline-none">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/products/:slug" element={<ProductCaseStudyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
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
