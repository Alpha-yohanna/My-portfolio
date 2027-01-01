import clsx from "clsx";
import Button from "../ui/Button";

const external = { target: "_blank", rel: "noopener noreferrer" };

function ProjectVisual({ project }) {
  const base = `/images/projects/${project.image}`;

  return (
    <div className={clsx("relative overflow-hidden p-[5%] pr-[13%]", project.flagship ? "bg-yellow" : "bg-sand")}>
      <img
        src={`${base}-desktop-960.webp`}
        srcSet={`${base}-desktop-960.webp 960w, ${base}-desktop-1920.webp 1920w`}
        sizes="(min-width: 1180px) 740px, (min-width: 768px) 60vw, 72vw"
        width="1440"
        height="900"
        loading="lazy"
        decoding="async"
        draggable="false"
        alt={project.desktopAlt}
        className="h-auto w-full shadow-[0_24px_60px_-24px_rgba(0,0,0,0.45)] transition-transform duration-1000 ease-premium group-hover:scale-[1.015]"
      />
      <img
        src={`${base}-mobile-480.webp`}
        width="390"
        height="844"
        loading="lazy"
        decoding="async"
        draggable="false"
        alt={project.mobileAlt}
        className="absolute bottom-[8%] right-[4%] h-auto w-[17%] rounded-[6%/2.8%] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.55)] transition-transform duration-1000 ease-premium group-hover:-translate-y-[4%]"
      />
    </div>
  );
}

function ProjectCard({ project }) {
  const { name, category, description, focus, stack, liveUrl, sourceUrl, note } = project;

  return (
    <article className="group flex h-full flex-col bg-coal">
      <ProjectVisual project={project} />

      <div className="grid flex-1 content-start gap-x-10 gap-y-6 p-6 sm:p-8 lg:grid-cols-[1fr_1.35fr]">
        <div>
          <h3 className="text-title font-extrabold">{name}</h3>
          <p className="mt-2 leading-relaxed text-[#d1d1d1]">{category}</p>
          {liveUrl && (
            <div className="mt-6 flex flex-wrap gap-3">
              <Button as="a" href={liveUrl} {...external} variant="yellow" arrow="external" className="!min-h-12 !px-5 !py-2">
                View Live
              </Button>
              {sourceUrl && (
                <Button as="a" href={sourceUrl} {...external} variant="light" className="!min-h-12 !px-5 !py-2">
                  View Source
                </Button>
              )}
            </div>
          )}
        </div>

        <div className="leading-relaxed">
          <p className="text-lg leading-relaxed">{description}</p>
          <p className="mt-4 text-[#d1d1d1]">{focus}</p>
          <p className="mt-4 font-semibold text-yellow">
            <span className="sr-only">Built with </span>
            {stack.join(", ")}
          </p>
          {note && <p className="mt-2 text-sm text-[#d1d1d1]">{note}</p>}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
