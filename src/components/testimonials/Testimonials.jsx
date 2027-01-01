import { motion } from "framer-motion";
import { testimonial } from "../../data/testimonials";
import { fadeUp, inViewProps, stagger } from "../../lib/motion";

function Testimonials() {
  if (!testimonial) return null;
  const { quote, name, role, photo, placeholder } = testimonial;

  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="bg-black text-cream">
      <motion.div {...inViewProps} variants={stagger(0.1)} className="shell py-24 md:py-36">
        <motion.h2 id="testimonials-heading" variants={fadeUp} className="text-title font-extrabold text-yellow">
          What clients say
        </motion.h2>
        {placeholder && (
          <p className="mt-4 w-fit border border-dashed border-yellow px-3 py-2 text-sm">
            Layout preview only. Hidden on the public site until a real testimonial is added.
          </p>
        )}

        <figure className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12 md:items-end md:gap-12">
          <motion.div variants={fadeUp} className="aspect-[4/5] w-full max-w-[18rem] bg-coal md:col-span-4 md:max-w-none">
            {photo && (
              <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
            )}
          </motion.div>
          <motion.div variants={fadeUp} className="md:col-span-8">
            <blockquote className="text-[clamp(1.625rem,3.2vw,3rem)] font-bold leading-[1.18] tracking-[-0.03em]">
              <p>&ldquo;{quote}&rdquo;</p>
            </blockquote>
            <figcaption className="mt-8 border-t border-white/25 pt-6 text-lg">
              <span className="block font-bold text-yellow">{name}</span>
              <span className="text-[#d1d1d1]">{role}</span>
            </figcaption>
          </motion.div>
        </figure>
      </motion.div>
    </section>
  );
}

export default Testimonials;
