import clsx from "clsx";
import { useCarousel } from "../../hooks/useCarousel";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import Arrow from "../ui/Arrow";
import ProjectCard from "./ProjectCard";

const controlClass =
  "grid h-14 w-14 place-items-center border-2 border-cream transition-colors duration-300 ease-premium";

function ProjectCarousel({ projects }) {
  const reducedMotion = useReducedMotion();
  const count = projects.length;
  const { index, playing, setPlaying, goTo, trackProps } = useCarousel({ count, autoPlay: !reducedMotion });

  const step = (direction, label) => {
    const unavailable = index + direction < 0 || index + direction >= count;
    return (
      <button
        type="button"
        onClick={() => goTo(index + direction)}
        aria-label={label}
        aria-disabled={unavailable}
        className={clsx(controlClass, unavailable ? "cursor-default opacity-35" : "hover:border-yellow hover:bg-yellow hover:text-black")}
      >
        <Arrow className={clsx("h-6 w-6", direction < 0 && "rotate-180")} />
      </button>
    );
  };

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Selected projects">
      <div className="shell mb-6 flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
        <div className="flex min-w-[12rem] flex-1 gap-2 sm:max-w-md">
          {projects.map(({ id, name }, position) => (
            <button
              key={id}
              type="button"
              onClick={() => goTo(position)}
              aria-label={`Show ${name}`}
              aria-current={position === index ? "true" : undefined}
              className="group flex h-11 flex-1 items-center"
            >
              <span
                className={clsx(
                  "h-1 w-full transition-colors duration-500",
                  position === index ? "bg-yellow" : "bg-white/30 group-hover:bg-white/70",
                )}
              />
            </button>
          ))}
        </div>

        <div className="flex gap-3">
          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setPlaying(!playing)}
              aria-label={playing ? "Pause automatic movement" : "Resume automatic movement"}
              className={clsx(controlClass, "hover:border-yellow hover:bg-yellow hover:text-black")}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5">
                <path d={playing ? "M6 4h4v16H6zM14 4h4v16h-4z" : "M7 4v16l13-8z"} />
              </svg>
            </button>
          )}
          {step(-1, "Previous project")}
          {step(1, "Next project")}
        </div>
      </div>

      <ul
        {...trackProps}
        tabIndex={0}
        aria-label="Projects, scroll sideways"
        className="shell-gutter relative flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain -outline-offset-4 md:gap-6 [&::-webkit-scrollbar]:hidden"
      >
        {projects.map((project) => (
          <li key={project.id} className="w-full shrink-0 snap-start sm:w-[86%] md:w-[76%] lg:w-[min(64vw,880px)]">
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProjectCarousel;
