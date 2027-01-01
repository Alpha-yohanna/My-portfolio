import About from "../components/about/About";
import Contact from "../components/contact/Contact";
import Expertise from "../components/expertise/Expertise";
import Hero from "../components/hero/Hero";
import Process from "../components/process/Process";
import SelectedWork from "../components/work/SelectedWork";
import Testimonials from "../components/testimonials/Testimonials";
import { usePageMeta } from "../hooks/usePageMeta";

function HomePage() {
  usePageMeta({
    title: "Alpha Yohanna | Software Engineer and Product Builder",
    description:
      "Alpha Yohanna is a software engineer and product builder creating responsive web applications, backend systems and practical AI features that solve real problems.",
  });

  return (
    <>
      <Hero />
      <SelectedWork />
      <Expertise />
      <About />
      <Process />
      <Testimonials />
      <Contact />
    </>
  );
}

export default HomePage;
