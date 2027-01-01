import { motion } from "framer-motion";
import { projects } from "../../data/projects";
import { fadeUp, inViewProps } from "../../lib/motion";
import InDevelopment from "./InDevelopment";
import ProjectCarousel from "./ProjectCarousel";

function SelectedWork() {
  return (
    <section id="work" className="overflow-hidden bg-black text-cream">
      <div className="py-24 md:py-32">
        <motion.div {...inViewProps} variants={fadeUp} className="shell grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="text-section font-extrabold text-yellow lg:col-span-7">Built for people to use</h2>
          <p className="max-w-lg text-lg leading-relaxed text-[#d1d1d1] lg:col-span-5">
            A workspace for teams, an agency, a church, a skincare clinic and a
            solar company. Each one started with a different problem.
          </p>
        </motion.div>

        <motion.div {...inViewProps} variants={fadeUp} className="mt-12 md:mt-16">
          <ProjectCarousel projects={projects} />
        </motion.div>

        <InDevelopment />
      </div>
    </section>
  );
}

export default SelectedWork;
