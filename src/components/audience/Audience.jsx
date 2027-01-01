import clsx from "clsx";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { audiences } from "../../data/audiences";
import { grounds } from "../../lib/grounds";
import { fadeUp, inViewProps, stagger } from "../../lib/motion";
import Button from "../ui/Button";
import AudienceArt from "./AudienceArt";

function Audience() {
  return (
    <section id="who-i-work-with" aria-labelledby="audience-heading" className="bg-cream">
      <div className="shell py-24 md:py-36">
        <motion.div {...inViewProps} variants={fadeUp} className="grid gap-x-16 gap-y-5 lg:grid-cols-12 lg:items-end">
          <h2 id="audience-heading" className="text-section font-extrabold lg:col-span-7">
            Who I work with
          </h2>
          <p className="max-w-md text-lg leading-relaxed text-muted lg:col-span-5">
            A creator, a shop and a consultant each need something different
            from a website. Find yours.
          </p>
        </motion.div>

        <motion.ul {...inViewProps} variants={stagger(0.12)} className="mt-12 grid gap-5 md:mt-16 lg:grid-cols-3 lg:gap-6">
          {audiences.map(({ title, problem, answer, action, art, ground }) => (
            <motion.li
              key={title}
              variants={fadeUp}
              className={clsx("group flex flex-col md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:items-center", grounds[ground])}
            >
              <AudienceArt name={art} />
              <div className="flex flex-1 flex-col p-6 pt-2 sm:p-8 sm:pt-2 md:max-lg:pt-8">
                <h3 className="text-title font-extrabold lg:text-[clamp(1.5rem,2.1vw,2rem)]">{title}</h3>
                <p className="mt-4 text-lg font-semibold leading-snug">{problem}</p>
                <p className="mb-8 mt-3 leading-relaxed">{answer}</p>
                <Button as={Link} to="/booking" variant={ground === "black" ? "yellow" : "black"} arrow="forward" className="mt-auto self-start">
                  {action}
                </Button>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

export default Audience;
