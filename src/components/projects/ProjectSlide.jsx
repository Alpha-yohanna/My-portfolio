import { Link } from "react-router-dom";
import { motion, useTransform, wrap } from "framer-motion";
import Arrow from "../ui/Arrow";
import ProjectStage from "./ProjectStage";

// Only the picture shows here. Clicking it opens the project's own page, which
// has the description and the link to the live website.
function ProjectSlide({ project, slot, count, position, active, onSelect }) {
  const distance = useTransform(position, (value) => wrap(-count / 2, count / 2, slot - value));
  const x = useTransform(distance, (value) => `calc(${value} * (100% + var(--gap)))`);

  return (
    <motion.li
      style={{ x }}
      aria-hidden={!active}
      className="w-[84vw] [grid-area:1/1] md:w-[76vw] lg:w-[min(64vw,1000px)]"
    >
      <Link
        to={`/projects/${project.id}`}
        draggable="false"
        tabIndex={active ? undefined : -1}
        aria-label={`View the ${project.name} project`}
        onClick={(event) => {
          if (active) return;
          event.preventDefault();
          onSelect();
        }}
        className="group relative block text-black"
      >
        <ProjectStage project={project} sizes="(min-width: 1540px) 740px, (min-width: 1024px) 48vw, 62vw" />
        <span
          aria-hidden="true"
          className="absolute right-0 top-0 grid h-11 w-11 place-items-center bg-cream transition-colors duration-300 group-hover:bg-black group-hover:text-yellow md:h-14 md:w-14"
        >
          <Arrow external className="h-5 w-5 md:h-6 md:w-6" />
        </span>
      </Link>
    </motion.li>
  );
}

export default ProjectSlide;
