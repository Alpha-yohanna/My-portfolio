import About from "../components/about/About";
import Audience from "../components/audience/Audience";
import Hero from "../components/hero/Hero";
import Needs from "../components/needs/Needs";
import ProjectShowcase from "../components/projects/ProjectShowcase";
import ClientPromise from "../components/promise/ClientPromise";
import Services from "../components/services/Services";
import Testimonials from "../components/testimonials/Testimonials";
import { usePageMeta } from "../hooks/usePageMeta";

function HomePage() {
  usePageMeta({
    title: "Alpha Yohanna | Web and Mobile Developer",
    description:
      "Alpha Yohanna is a web and mobile developer who designs and builds professional websites and mobile apps for businesses, brands and celebrities.",
  });

  return (
    <>
      <Hero />
      <ProjectShowcase />
      <Services />
      <Needs />
      <Audience />
      <About />
      <ClientPromise />
      <Testimonials />
    </>
  );
}

export default HomePage;
