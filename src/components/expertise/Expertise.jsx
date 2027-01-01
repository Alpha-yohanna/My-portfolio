import clsx from "clsx";
import { motion } from "framer-motion";
import { expertise } from "../../data/expertise";
import { fadeUp, inViewProps } from "../../lib/motion";
import VeriRentVisual from "../featuredProducts/visuals/VeriRentVisual";

const grounds = {
  yellow: "bg-yellow",
  black: "bg-black text-cream",
  butter: "bg-butter",
  sand: "bg-sand",
};

// Written out in full so Tailwind can find the class names.
const spans = {
  4: "lg:col-span-4",
  5: "lg:col-span-5",
  6: "lg:col-span-6",
  7: "md:col-span-2 lg:col-span-7",
};

function Capability({ item }) {
  const { title, description, useful, tools, ground, span, screen, phone } = item;

  return (
    <motion.li
      {...inViewProps}
      variants={fadeUp}
      className={clsx("group flex flex-col overflow-hidden", grounds[ground], spans[span])}
    >
      <div className="flex flex-1 flex-col p-6 sm:p-8 lg:p-10">
        <h3 className="text-title font-bold">{title}</h3>
        <p className="mt-4 max-w-xl text-lg leading-relaxed">{description}</p>
        <p className="mt-4 max-w-xl leading-relaxed">
          <strong>Useful when</strong> {useful}
        </p>
        <p className={clsx("mt-auto pt-7 font-semibold", ground === "black" && "text-yellow")}>{tools}</p>
      </div>

      {screen && (
        <div className="overflow-hidden pl-6 sm:pl-8 lg:pl-10">
          <img
            src={`/images/projects/${screen.image}-960.webp`}
            srcSet={`/images/projects/${screen.image}-960.webp 960w, /images/projects/${screen.image}-1920.webp 1920w`}
            sizes="(min-width: 1400px) 720px, (min-width: 1024px) 54vw, 92vw"
            width="1600"
            height="1000"
            loading="lazy"
            decoding="async"
            alt={screen.alt}
            className="aspect-[16/9] h-auto w-full origin-bottom-right object-cover object-left-top transition-transform duration-700 ease-premium group-hover:scale-[1.03]"
          />
        </div>
      )}

      {phone && (
        <div aria-hidden="true" className="-mb-24 transition-transform duration-700 ease-premium group-hover:-translate-y-3">
          <VeriRentVisual />
        </div>
      )}
    </motion.li>
  );
}

function Expertise() {
  return (
    <section id="expertise" className="bg-cream">
      <div className="shell py-24 md:py-36">
        <motion.div {...inViewProps} variants={fadeUp} className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="text-section font-extrabold lg:col-span-7">What I can build with you</h2>
          <p className="max-w-lg text-lg leading-relaxed text-muted lg:col-span-5">
            Bring one piece of the work or the whole product. Here is what I do,
            and when it helps.
          </p>
        </motion.div>

        <ul className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {expertise.map((item) => (
            <Capability key={item.title} item={item} />
          ))}
        </ul>
        <p className="mt-5 text-muted">TeamHub screens use sample data. The phone screen is a concept for VeriRent.</p>
      </div>
    </section>
  );
}

export default Expertise;
