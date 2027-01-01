import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { featuredProducts } from "../../data/featuredProducts";
import { fadeUp, inViewProps } from "../../lib/motion";
import Arrow from "../ui/Arrow";

function InDevelopment() {
  return (
    <motion.div {...inViewProps} variants={fadeUp} className="shell mt-24 md:mt-32">
      <h3 className="text-title font-extrabold">Also in development</h3>
      <ul className="mt-8 grid border-t border-white/25 lg:grid-cols-3 lg:gap-x-10 lg:border-t-0">
        {featuredProducts.map(({ slug, name, summary }) => (
          <li key={slug} className="border-b border-white/25 lg:border-b-0 lg:border-t">
            <Link to={`/products/${slug}`} className="group flex h-full flex-col py-7">
              <span className="text-2xl font-bold tracking-[-0.03em] transition-colors duration-300 group-hover:text-yellow">{name}</span>
              <span className="mt-3 max-w-md leading-relaxed text-[#d1d1d1]">{summary}</span>
              <span className="mt-auto flex items-center gap-3 pt-5 font-semibold text-yellow">
                Read the case study
                <Arrow className="h-5 w-5 transition-transform duration-300 ease-premium group-hover:translate-x-1" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default InDevelopment;
