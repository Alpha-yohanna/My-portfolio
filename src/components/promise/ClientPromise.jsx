import clsx from "clsx";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { promises } from "../../data/promises";
import { grounds } from "../../lib/grounds";
import { fadeUp, inViewProps, stagger } from "../../lib/motion";

// Each note leans a little, as if laid down by hand, and straightens on hover.
const leans = [
  "-rotate-1 lg:-rotate-2",
  "rotate-1 lg:translate-y-4 lg:rotate-[1.5deg]",
  "-rotate-1",
  "rotate-1 lg:rotate-[1.5deg]",
  "-rotate-1 lg:translate-y-4 lg:-rotate-[1.5deg]",
  "rotate-1 lg:rotate-2",
];

function ClientPromise() {
  return (
    <section id="what-to-expect" aria-labelledby="promise-heading" className="overflow-hidden bg-sand">
      <div className="shell py-24 md:py-36">
        <motion.div {...inViewProps} variants={fadeUp} className="grid gap-x-16 gap-y-5 lg:grid-cols-12 lg:items-end">
          <h2 id="promise-heading" className="text-section font-extrabold lg:col-span-7">
            What you can expect from me
          </h2>
          <div className="max-w-md text-lg leading-relaxed lg:col-span-5">
            <p>
              You&rsquo;re trusting me with your name, so here is how I&rsquo;ll
              treat you and your project.
            </p>
            <Link to="/terms" className="text-link mt-3 inline-block py-1">
              Read the project terms
            </Link>
          </div>
        </motion.div>

        <motion.ul
          {...inViewProps}
          variants={stagger(0.08)}
          className="mt-14 grid gap-5 md:mt-20 md:grid-cols-2 md:gap-6 lg:grid-cols-3 lg:gap-x-7 lg:gap-y-8 lg:pb-4"
        >
          {promises.map(({ title, description, icon, ground }, index) => (
            <motion.li key={title} variants={fadeUp}>
              <div
                className={clsx(
                  "flex h-full flex-col p-7 shadow-[0_18px_32px_-20px_rgba(0,0,0,0.45)] transition-transform duration-700 ease-premium hover:translate-y-0 hover:rotate-0 sm:p-8 lg:min-h-[19rem]",
                  grounds[ground],
                  leans[index],
                )}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  aria-hidden="true"
                  className={clsx("h-10 w-10", ground === "black" && "text-yellow")}
                >
                  <path d={icon} />
                </svg>
                <h3 className="mt-auto pt-8 text-2xl font-extrabold tracking-[-0.03em] lg:text-[1.75rem] lg:leading-tight">{title}</h3>
                <p className="mt-3 text-lg leading-relaxed">{description}</p>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

export default ClientPromise;
