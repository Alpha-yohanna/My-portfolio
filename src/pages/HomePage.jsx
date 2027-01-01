import About from "../components/about/About";
import Hero from "../components/hero/Hero";
import ProjectShowcase from "../components/projects/ProjectShowcase";
import Services from "../components/services/Services";
import Testimonials from "../components/testimonials/Testimonials";
import { usePageMeta } from "../hooks/usePageMeta";

function HomePage() {
  usePageMeta({
    title: "Alpha Yohanna | Web and Mobile Developer",
    description:
      "Alpha Yohanna is a web and mobile developer who designs and builds professional websites and mobile apps for businesses and individuals.",
  });

  return (
    <>
      <Hero />
      <ProjectShowcase />
      <Services />
      <About />
      <Testimonials />
    </>
  );
}

export default HomePage;
