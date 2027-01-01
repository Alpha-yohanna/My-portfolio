import { Link } from "react-router-dom";
import { motion, useTransform, wrap } from "framer-motion";
import Arrow from "../ui/Arrow";
import ProjectStage from "./ProjectStage";

function ProjectSlide({ project, slot, count, position, active, onSelect }) {
  const distance = useTransform(position, (value) => wrap(-count / 2, count / 2, slot - value));
  const x = useTransform(distance, (value) => `calc(${value} * (100% + var(--gap)))`);

  return (
    <motion.li
      style={{ x }}
      aria-hidden={!active}
      className="group relative w-[84vw] [grid-area:1/1] md:w-[76vw] lg:w-[min(64vw,1000px)]"
    >
      <ProjectStage project={project} sizes="(min-width: 1540px) 740px, (min-width: 1024px) 48vw, 62vw" />

      <div className="mt-7 grid gap-x-10 gap-y-4 md:grid-cols-[1fr_1.2fr_auto] md:items-start lg:mt-9">
        <div>
          <h3 className="text-title font-extrabold">
            <Link
              to={`/projects/${project.id}`}
              draggable="false"
              tabIndex={active ? undefined : -1}
              onClick={(event) => {
                if (active) return;
                event.preventDefault();
                onSelect();
              }}
              className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-[3px] focus-visible:after:outline-offset-4 focus-visible:after:outline-black"
            >
              {project.name}
            </Link>
          </h3>
          <p className="mt-2 text-muted">{project.category}</p>
        </div>
        <p className="max-w-md leading-relaxed lg:text-lg lg:leading-relaxed">{project.description}</p>
        <span aria-hidden="true" className="flex items-center gap-3 border-b-2 border-black pb-1 font-semibold max-md:justify-self-start">
          View project
          <Arrow className="h-5 w-5 transition-transform duration-500 ease-premium group-hover:translate-x-1.5" />
        </span>
      </div>
    </motion.li>
  );
}

export default ProjectSlide;
