import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { motion } from "framer-motion";
import { testimonials } from "../../data/testimonials";
import { fadeUp, inViewProps } from "../../lib/motion";
import Arrow from "../ui/Arrow";

const initials = (name) => name.split(" ").map((part) => part[0]).slice(0, 2).join("");

// Laid out like the Digital Agency site: heading on the left, arrows at the
// lower right, and a sliding row of cards with the client under their words.
function Testimonials() {
  const trackRef = useRef(null);
  const [ends, setEnds] = useState({ start: true, end: true });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    const update = () =>
      setEnds({
        start: track.scrollLeft < 4,
        end: track.scrollLeft > track.scrollWidth - track.clientWidth - 4,
      });
    const observer = new ResizeObserver(update);
    observer.observe(track);
    track.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", update);
    };
  }, []);

  if (!testimonials.length) return null;

  const slide = (direction) => {
    const track = trackRef.current;
    track.scrollBy({ left: direction * track.firstElementChild.offsetWidth });
  };

  const arrow = (direction, label, unavailable) => (
    <button
      type="button"
      onClick={() => slide(direction)}
      aria-label={label}
      aria-disabled={unavailable}
      className={clsx(
        "grid h-12 w-12 place-items-center bg-yellow transition-colors duration-300",
        unavailable ? "cursor-default opacity-40" : "hover:bg-black hover:text-yellow",
      )}
    >
      <Arrow className={clsx("h-5 w-5", direction < 0 && "rotate-180")} />
    </button>
  );

  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="bg-cream">
      <motion.div {...inViewProps} variants={fadeUp} className="shell py-24 md:py-36">
        {testimonials.some(({ confirmed }) => !confirmed) && (
          <p className="mb-8 w-fit border border-dashed border-black px-3 py-2 text-sm">
            Preview only. This section stays off the public site until the testimonial is confirmed.
          </p>
        )}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="testimonials-heading" className="max-w-2xl text-section font-extrabold">
            See what my clients say
          </h2>
          <div className="flex gap-3">
            {arrow(-1, "Previous testimonials", ends.start)}
            {arrow(1, "More testimonials", ends.end)}
          </div>
        </div>

        <ul
          ref={trackRef}
          tabIndex={0}
          aria-label="Testimonials"
          className="-mx-3 mt-8 flex snap-x snap-mandatory overflow-x-auto scroll-smooth py-4 [scrollbar-width:none] motion-reduce:scroll-auto md:mt-10"
        >
          {testimonials.map(({ quote, name, role, photo }) => (
            <li key={name + quote} className="w-full shrink-0 snap-start px-3 md:w-1/2 xl:w-[40%]">
              <figure className="flex h-full flex-col bg-white p-7 shadow-[0_16px_32px_-16px_rgba(0,0,0,0.3)] sm:p-9">
                <blockquote className="text-lg leading-relaxed lg:text-xl lg:leading-relaxed">
                  <p>{quote}</p>
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-4 pt-8">
                  {photo ? (
                    <img src={photo} alt="" loading="lazy" decoding="async" className="h-14 w-14 rounded-full object-cover" />
                  ) : (
                    <span aria-hidden="true" className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-black font-bold text-yellow">
                      {initials(name)}
                    </span>
                  )}
                  <span>
                    <span className="block text-lg font-bold">{name}</span>
                    <span className="block text-muted">{role}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}

export default Testimonials;
