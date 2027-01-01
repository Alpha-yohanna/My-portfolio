import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { processStages } from "../../data/processStages";
import { fadeUp, inViewProps } from "../../lib/motion";

function Process() {
  const listRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 65%", "end 65%"],
  });

  return (
    <section className="bg-black text-cream" aria-labelledby="process-heading">
      <div className="shell grid gap-14 py-24 md:py-36 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <motion.div {...inViewProps} variants={fadeUp}>
              <h2 id="process-heading" className="text-section font-extrabold">
                From problem to product
              </h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-[#d1d1d1]">
                The same eight stages apply to a small site or a full product.
                Only the time spent on each one changes.
              </p>
            </motion.div>
          </div>
        </div>

        <div ref={listRef} className="relative lg:col-span-7">
          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[3px] bg-white/20" />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: scrollYProgress }}
            className="absolute inset-y-0 left-0 w-[3px] origin-top bg-yellow"
          />
          <ol>
            {processStages.map((stage, index) => (
              <motion.li
                key={stage.title}
                {...inViewProps}
                variants={fadeUp}
                className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-b border-white/20 py-8 pl-6 first:pt-0 last:border-b-0 last:pb-0 sm:grid-cols-[4rem_1fr] sm:pl-10"
              >
                <span aria-hidden="true" className="text-title font-extrabold text-yellow">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-title font-bold">{stage.title}</h3>
                  <p className="mt-2 max-w-lg text-lg leading-relaxed text-[#d1d1d1]">{stage.description}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Process;
