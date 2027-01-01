import { Link } from "react-router-dom";
import Arrow from "../ui/Arrow";

// One testimonial on its own: the client beside their words.
function FeaturedTestimonial({ testimonial }) {
  const { quote, name, role, photo, projectId } = testimonial;

  return (
    <figure className="mt-12 grid bg-white shadow-[0_24px_48px_-24px_rgba(0,0,0,0.4)] md:mt-16 lg:grid-cols-[minmax(18rem,1fr)_2.4fr]">
      <blockquote className="p-7 sm:p-10 lg:order-2 lg:p-14">
        <svg viewBox="0 0 48 36" fill="currentColor" aria-hidden="true" className="h-8 w-auto lg:h-10">
          <path d="M0 36V19C0 8 6 1 18 0v8c-5 1-8 4-8 9h8v19zM28 36V19c0-11 6-18 18-19v8c-5 1-8 4-8 9h8v19z" />
        </svg>
        <p className="mt-7 text-[clamp(1.375rem,2.5vw,2.25rem)] font-bold leading-[1.32] tracking-[-0.025em]">{quote}</p>
      </blockquote>
      <figcaption className="flex flex-wrap items-center gap-x-5 gap-y-4 bg-black p-7 text-cream sm:p-10 lg:order-1 lg:flex-col lg:items-start lg:justify-end lg:gap-y-7">
        {photo && (
          <img src={photo} alt="" loading="lazy" decoding="async" width="400" height="400" className="h-20 w-20 shrink-0 rounded-full object-cover ring-4 ring-yellow lg:h-40 lg:w-40" />
        )}
        <span className="min-w-0 flex-1 lg:flex-none">
          <span className="block text-xl font-extrabold leading-tight tracking-[-0.02em]">{name}</span>
          <span className="mt-1 block text-[#d1d1d1]">{role}</span>
          {projectId && (
            <Link to={`/projects/${projectId}`} className="group mt-3 inline-flex items-center gap-2 py-1 font-semibold text-yellow">
              See the website
              <Arrow className="h-4 w-4 transition-transform duration-300 ease-premium group-hover:translate-x-1" />
            </Link>
          )}
        </span>
      </figcaption>
    </figure>
  );
}

export default FeaturedTestimonial;
