import { motion } from "framer-motion";
import { fadeUp, inViewProps, stagger } from "../../lib/motion";

const roles = [
  "Web developer",
  "Mobile app developer",
  "Product builder",
];

function About() {
  return (
    <section id="about" className="overflow-hidden bg-black text-cream">
      <div className="shell pt-24 md:pt-36">
        <motion.h2 {...inViewProps} variants={fadeUp} className="max-w-5xl text-section font-extrabold text-yellow">
          One developer, from first idea to launch.
        </motion.h2>

        <div className="mt-12 grid gap-x-16 gap-y-10 md:mt-16 lg:grid-cols-12">
          <motion.div {...inViewProps} variants={stagger(0.1)} className="lg:order-2 lg:col-span-6 lg:pb-36">
            <motion.p variants={fadeUp} className="text-title font-bold">
              I build websites and apps people can rely on, and I care about how
              they feel to use.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-7 max-w-xl space-y-5 text-lg leading-relaxed text-[#d1d1d1]">
              <p>
                Before I write any code, I want to understand the problem and the
                people who live with it. Then I design, build and test in stages,
                so you can see progress and give feedback along the way.
              </p>
              <p>
                That is how I built TeamHub, a workspace where teams talk and
                plan together, and a church platform where members register and
                check in to services.
              </p>
              <p>
                You deal with me directly the whole way through, and I stay on
                after launch to fix bugs and make small adjustments.
              </p>
            </motion.div>

            <motion.ul variants={fadeUp} className="mt-10 flex max-w-xl flex-wrap gap-x-8 gap-y-3 border-t border-white/25 pt-6 font-semibold">
              {roles.map((role) => (
                <li key={role}>{role}</li>
              ))}
            </motion.ul>
          </motion.div>

          {/* The photograph's black backdrop disappears into the section, and its
              lower edge lines up with the end of the section. */}
          <motion.div {...inViewProps} variants={fadeUp} className="-mx-5 self-end sm:mx-auto sm:max-w-[560px] lg:order-1 lg:col-span-6 lg:-ml-12 lg:mr-0 lg:max-w-none">
            <img
              src="/images/alpha-portrait-1254.webp"
              srcSet="/images/alpha-portrait-768.webp 768w, /images/alpha-portrait-1254.webp 1254w"
              sizes="(min-width: 1400px) 670px, (min-width: 1024px) 48vw, (min-width: 640px) 560px, 100vw"
              width="1254"
              height="1254"
              loading="lazy"
              decoding="async"
              alt="Portrait of Alpha Yohanna in a navy suit and orange tie"
              className="block h-auto w-full"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
