import { motion } from "framer-motion";
import { projects } from "../../data/projects";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useShowcase } from "../../hooks/useShowcase";
import { fadeUp, inViewProps } from "../../lib/motion";
import Arrow from "../ui/Arrow";
import ProjectSlide from "./ProjectSlide";

const controlClass =
  "grid h-12 w-12 shrink-0 place-items-center border-2 border-black transition-colors duration-300 ease-premium hover:bg-black hover:text-yellow sm:h-14 sm:w-14";

function ProjectShowcase() {
  const reducedMotion = useReducedMotion();
  const count = projects.length;
  const { index, position, playing, togglePlaying, step, goTo, stageProps } = useShowcase({ count, reducedMotion });

  return (
    <section id="projects" aria-labelledby="projects-heading" className="overflow-hidden bg-cream py-24 md:py-36">
      <motion.div {...inViewProps} variants={fadeUp} className="shell text-center">
        <h2 id="projects-heading" className="text-section font-extrabold">
          Websites and apps I&rsquo;ve built
        </h2>
      </motion.div>

      <div role="region" aria-roledescription="carousel" aria-label="Projects" className="mt-12 md:mt-16">
        <motion.ul
          {...stageProps}
          className="grid cursor-grab touch-pan-y select-none grid-cols-1 justify-items-center gap-x-[--gap] [--gap:1rem] active:cursor-grabbing md:[--gap:2.5rem]"
        >
          {projects.map((project, slot) => (
            <ProjectSlide
              key={project.id}
              project={project}
              slot={slot}
              count={count}
              position={position}
              active={slot === index}
              onSelect={() => goTo(slot)}
            />
          ))}
        </motion.ul>

        <p aria-live={playing ? "off" : "polite"} className="sr-only">
          {projects[index].name}, project {index + 1} of {count}
        </p>

        <div className="shell mt-8 flex items-center justify-center gap-3 md:mt-12">
          <button type="button" onClick={() => step(-1)} aria-label="Previous project" className={controlClass}>
            <Arrow className="h-5 w-5 rotate-180" />
          </button>

          <button type="button" onClick={() => step(1)} aria-label="Next project" className={controlClass}>
            <Arrow className="h-5 w-5" />
          </button>

          {!reducedMotion && (
            <button
              type="button"
              onClick={togglePlaying}
              aria-label={playing ? "Pause automatic movement" : "Resume automatic movement"}
              className="grid h-12 w-10 shrink-0 place-items-center sm:w-12"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5">
                <path d={playing ? "M6 4h4v16H6zM14 4h4v16h-4z" : "M7 4v16l13-8z"} />
              </svg>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

export default ProjectShowcase;
