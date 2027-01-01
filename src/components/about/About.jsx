import { motion } from "framer-motion";
import { curtain, fadeUp, inViewProps, stagger } from "../../lib/motion";

const roles = [
  "Software Engineer",
  "Product Builder",
  "Creative Technologist",
  "Digital Solutions Developer",
  "AI Explorer",
];

function About() {
  return (
    <section id="about" className="bg-black text-cream">
      <div className="shell grid gap-12 py-24 md:py-36 lg:grid-cols-12 lg:gap-16">
        <motion.div {...inViewProps} className="relative max-w-[560px] self-start lg:col-span-5">
          <img
            src="/images/alpha-portrait-768.webp"
            width="768"
            height="756"
            loading="lazy"
            decoding="async"
            alt="Portrait of Alpha Yohanna in a navy suit and orange tie"
            className="h-auto w-full"
          />
          <motion.span aria-hidden="true" variants={curtain} className="absolute -inset-px origin-bottom bg-black" />
        </motion.div>

        <motion.div {...inViewProps} variants={stagger(0.1)} className="lg:col-span-7">
          <motion.h2 variants={fadeUp} className="text-section font-extrabold text-yellow">
            Engineering, design and product thinking in one person.
          </motion.h2>

          <motion.div variants={fadeUp} className="mt-8 max-w-2xl space-y-5 text-lg leading-relaxed text-[#d1d1d1]">
            <p>
              I build software people can rely on, from responsive web platforms
              to mobile products and the backend systems that hold them together.
            </p>
            <p>
              Before I write any code, I want to understand the problem and the
              people who live with it. Then I work in stages, from architecture to
              interface to iteration, so each decision has a reason behind it.
            </p>
            <p>
              Lately I&rsquo;ve been drawn to products that pair everyday
              usefulness with intelligent systems. I use AI and automation where
              they make someone&rsquo;s work easier, and leave them out where they
              don&rsquo;t.
            </p>
          </motion.div>

          <motion.ul variants={fadeUp} className="mt-12 grid border-t border-white/25 sm:grid-cols-2 sm:gap-x-10">
            {roles.map((role) => (
              <li key={role} className="border-b border-white/25 py-4 text-lg font-semibold">
                {role}
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
