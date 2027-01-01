import { useRef } from "react";
import clsx from "clsx";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { curtain, fadeUp, inViewProps } from "../../lib/motion";
import Button from "../ui/Button";

function ProjectVisual({ project }) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [28, -28]);
  const base = `/images/projects/${project.image}`;

  return (
    <motion.div ref={ref} {...inViewProps} className={clsx("group relative overflow-hidden", project.flagship ? "bg-yellow" : "bg-sand")}>
      <div className={clsx("relative", project.wide ? "p-[5%] pr-[13%]" : "p-[5%] pr-[19%]")}>
        <img
          src={`${base}-desktop-960.webp`}
          srcSet={`${base}-desktop-960.webp 960w, ${base}-desktop-1920.webp 1920w`}
          sizes={
            project.wide
              ? "(min-width: 1400px) 1070px, 78vw"
              : "(min-width: 1400px) 480px, (min-width: 1024px) 36vw, 76vw"
          }
          width="1440"
          height="900"
          loading="lazy"
          decoding="async"
          alt={project.desktopAlt}
          className="h-auto w-full shadow-[0_24px_60px_-24px_rgba(0,0,0,0.45)] transition-transform duration-1000 ease-premium group-hover:scale-[1.015]"
        />
        <motion.div
          style={{ y: drift }}
          className={clsx("absolute bottom-[9%] right-[4%]", project.wide ? "w-[17%]" : "w-[18%]")}
        >
          <img
            src={`${base}-mobile-480.webp`}
            width="390"
            height="844"
            loading="lazy"
            decoding="async"
            alt={project.mobileAlt}
            className="h-auto w-full rounded-[6%/2.8%] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.55)]"
          />
        </motion.div>
      </div>
      <motion.span aria-hidden="true" variants={curtain} className="absolute -inset-px origin-bottom bg-cream" />
    </motion.div>
  );
}

function ProjectGallery({ items }) {
  return (
    <div className="mt-12 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:gap-x-8">
      {items.map(({ image, alt, caption }) => (
        <motion.figure key={image} {...inViewProps}>
          <div className="relative overflow-hidden bg-yellow p-[5%]">
            <img
              src={`/images/projects/${image}-960.webp`}
              srcSet={`/images/projects/${image}-960.webp 960w, /images/projects/${image}-1920.webp 1920w`}
              sizes="(min-width: 1400px) 580px, (min-width: 640px) 42vw, 82vw"
              width="1600"
              height="1000"
              loading="lazy"
              decoding="async"
              alt={alt}
              className="h-auto w-full"
            />
            <motion.span aria-hidden="true" variants={curtain} className="absolute -inset-px origin-bottom bg-cream" />
          </div>
          <figcaption className="mt-4 max-w-md leading-relaxed text-muted">{caption}</figcaption>
        </motion.figure>
      ))}
    </div>
  );
}

function ProjectShowcase({ project }) {
  const { name, category, description, focus, stack, liveUrl, liveLabel, sourceUrl, gallery, flagship, wide } = project;

  return (
    <article className={clsx("flex flex-col", wide && "lg:col-span-2")}>
      <ProjectVisual project={project} />

      <motion.div
        {...inViewProps}
        variants={fadeUp}
        className={clsx("mt-8 grid gap-8", wide && "lg:grid-cols-12 lg:gap-10")}
      >
        <div className={clsx(wide && "lg:col-span-5")}>
          <h3 className={clsx("font-extrabold", flagship ? "text-section" : "text-title")}>{name}</h3>
          <p className="mt-2 text-lg text-muted">{category}</p>
          {liveUrl && (
            <div className="mt-7 flex flex-wrap gap-3">
              <Button as="a" href={liveUrl} target="_blank" rel="noopener noreferrer" arrow="external">
                {liveLabel ?? "Visit Live Project"}
              </Button>
              {sourceUrl && (
                <Button as="a" href={sourceUrl} target="_blank" rel="noopener noreferrer" variant="outline">
                  View Source
                </Button>
              )}
            </div>
          )}
        </div>

        <div className={clsx(wide && "lg:col-span-7")}>
          <p className="max-w-2xl text-lg leading-relaxed">{description}</p>
          <dl className="mt-7 grid gap-x-8 gap-y-5 border-t border-black/20 pt-6 leading-relaxed sm:grid-cols-[1.7fr_1fr]">
            <div>
              <dt className="font-bold">Development focus</dt>
              <dd className="mt-1 text-muted">{focus}</dd>
            </div>
            <div>
              <dt className="font-bold">Built with</dt>
              <dd className="mt-1 text-muted">{stack.join(", ")}</dd>
            </div>
          </dl>
        </div>
      </motion.div>
      {gallery && <ProjectGallery items={gallery} />}
    </article>
  );
}

export default ProjectShowcase;
