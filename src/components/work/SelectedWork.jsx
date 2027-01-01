import { motion } from "framer-motion";
import { projects } from "../../data/projects";
import { fadeUp, inViewProps } from "../../lib/motion";
import ProjectShowcase from "./ProjectShowcase";

function SelectedWork() {
  return (
    <section id="work" className="bg-cream">
      <div className="shell pb-24 pt-8 md:pb-40 md:pt-12">
        <motion.div {...inViewProps} variants={fadeUp} className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="text-section font-extrabold lg:col-span-7">Selected work</h2>
          <p className="max-w-lg text-lg leading-relaxed text-muted lg:col-span-5">
            A team collaboration platform, followed by websites for an agency,
            a church, a skincare clinic and a solar company.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-x-10 gap-y-24 md:mt-20 md:gap-y-32 lg:grid-cols-2 xl:gap-x-16">
          {projects.map((project) => (
            <ProjectShowcase key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default SelectedWork;
