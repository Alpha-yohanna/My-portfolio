import { motion } from "framer-motion";
import { expertise } from "../../data/expertise";
import { fadeUp, inViewProps } from "../../lib/motion";

function Expertise() {
  return (
    <section id="expertise" className="bg-cream">
      <div className="shell py-24 md:py-36">
        <motion.h2 {...inViewProps} variants={fadeUp} className="max-w-4xl text-section font-extrabold">
          What I can build with you
        </motion.h2>

        <ul className="mt-14 border-t-2 border-black md:mt-20">
          {expertise.map((item) => (
            <motion.li
              key={item.title}
              {...inViewProps}
              variants={fadeUp}
              className="group relative border-b border-black/20"
            >
              <span
                aria-hidden="true"
                className="absolute inset-y-0 -left-5 -right-5 origin-bottom scale-y-0 bg-yellow transition-transform duration-500 ease-premium group-hover:scale-y-100 sm:-left-8 sm:-right-8"
              />
              <div className="relative grid gap-4 py-8 md:grid-cols-12 md:gap-8 md:py-10">
                <h3 className="text-title font-bold md:col-span-5">{item.title}</h3>
                <p className="max-w-xl text-lg leading-relaxed text-muted transition-colors duration-300 group-hover:text-black md:col-span-4">
                  {item.description}
                </p>
                <p className="font-semibold leading-relaxed md:col-span-3 md:pt-0.5">{item.tools}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Expertise;
