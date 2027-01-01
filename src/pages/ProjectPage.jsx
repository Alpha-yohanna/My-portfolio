import clsx from "clsx";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import ProjectStage from "../components/projects/ProjectStage";
import Arrow from "../components/ui/Arrow";
import Button from "../components/ui/Button";
import { Laptop, Phone } from "../components/ui/Devices";
import { getProject, projects } from "../data/projects";
import { usePageMeta } from "../hooks/usePageMeta";
import { grounds } from "../lib/grounds";
import { fadeUp, inViewProps } from "../lib/motion";
import NotFoundPage from "./NotFoundPage";

const external = { target: "_blank", rel: "noopener noreferrer" };

function Project({ project }) {
  const { name, category, description, features, stack, note, liveUrl, sourceUrl, ground, gallery = [] } = project;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const dark = ground === "black";

  usePageMeta({
    title: `${name} | Alpha Yohanna`,
    description,
  });

  return (
    <>
      <article>
        <header className={clsx("overflow-hidden", grounds[ground])}>
          <div className="shell pt-32 md:pt-44">
            <Link to="/#projects" className="rise group inline-flex items-center gap-3 py-2 font-semibold">
              <Arrow className="h-5 w-5 rotate-180 transition-transform duration-300 ease-premium group-hover:-translate-x-1" />
              All projects
            </Link>
            <div className="mt-6 grid gap-x-16 gap-y-7 lg:grid-cols-12 lg:items-end">
              <div className="rise lg:col-span-7" style={{ "--i": 1 }}>
                <h1 className="text-hero font-extrabold">{name}</h1>
                <p className="mt-4 text-lg md:text-xl">{category}</p>
              </div>
              <div className="rise lg:col-span-5" style={{ "--i": 2 }}>
                <p className="max-w-lg text-lg leading-relaxed">{description}</p>
                {liveUrl && (
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Button as="a" href={liveUrl} {...external} variant={dark ? "yellow" : "black"} arrow="external">
                      Visit Website
                    </Button>
                    {sourceUrl && (
                      <Button as="a" href={sourceUrl} {...external} variant={dark ? "light" : "outline"}>
                        View Source
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </div>
            <div className="rise mx-auto max-w-5xl py-14 md:py-20" style={{ "--i": 4 }}>
              <Laptop image={`${project.image}-desktop`} alt={project.desktopAlt} sizes="(min-width: 1120px) 920px, 84vw" eager />
            </div>
          </div>
        </header>

        <section className="shell grid items-center gap-x-16 gap-y-14 py-20 md:grid-cols-2 md:py-32">
          <motion.div {...inViewProps} variants={fadeUp} className={clsx("grid place-items-center py-14 md:py-20", dark ? "bg-yellow" : "bg-black")}>
            <Phone image={`${project.image}-mobile`} alt={project.mobileAlt} className="w-[min(58%,18rem)]" />
          </motion.div>
          <motion.div {...inViewProps} variants={fadeUp}>
            <h2 className="text-title font-extrabold">What&rsquo;s inside</h2>
            <ul className="mt-6 border-t-2 border-black">
              {features.map((feature) => (
                <li key={feature} className="border-b border-black/20 py-4 text-lg leading-snug">{feature}</li>
              ))}
            </ul>
            <p className="mt-6 text-muted">Built with {stack.join(", ")}.</p>
            {note && <p className="mt-2 text-muted">{note}</p>}
          </motion.div>
        </section>

        {gallery.map(({ image, alt, caption }) => (
          <motion.figure key={image} {...inViewProps} variants={fadeUp} className="shell pb-20 md:pb-32">
            <div className="overflow-hidden bg-sand px-[5%] py-[6%]">
              <Laptop image={image} alt={alt} sizes="(min-width: 1120px) 920px, 80vw" className="mx-auto max-w-5xl" />
            </div>
            <figcaption className="mt-5 text-lg">{caption}</figcaption>
          </motion.figure>
        ))}
      </article>

      <section aria-label="Next project" className="shell border-t border-black/20 py-20 md:py-32">
        <Link to={`/projects/${next.id}`} className="group grid items-center gap-x-16 gap-y-8 md:grid-cols-2">
          <span>
            <span className="block text-lg text-muted">Next project</span>
            <span className="mt-2 flex items-center gap-5 text-section font-extrabold">{next.name}</span>
            <Arrow className="mt-6 h-10 w-10 transition-transform duration-500 ease-premium group-hover:translate-x-3" />
          </span>
          <span aria-hidden="true" className="block">
            <ProjectStage project={next} sizes="(min-width: 768px) 40vw, 72vw" />
          </span>
        </Link>
      </section>
    </>
  );
}

function ProjectPage() {
  const { id } = useParams();
  const project = getProject(id);

  return project ? <Project project={project} /> : <NotFoundPage />;
}

export default ProjectPage;
