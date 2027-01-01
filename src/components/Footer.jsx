import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { navItems, navPath } from "../data/navigation";
import { contactInfo, socialLinks } from "../data/siteData";
import { fadeUp, inViewProps, stagger } from "../lib/motion";
import Arrow from "./ui/Arrow";
import Button from "./ui/Button";
import Logo from "./ui/Logo";

const external = { target: "_blank", rel: "noopener noreferrer" };
const linkClass = "inline-block py-1.5 text-lg transition-colors duration-300 hover:text-yellow";

const channels = [
  { label: "Email", value: contactInfo.email, href: `mailto:${contactInfo.email}` },
  { label: "WhatsApp", value: "Message me directly", href: contactInfo.whatsapp, ...external },
  { label: "Phone", value: contactInfo.phoneDisplay, href: `tel:${contactInfo.phoneTel}` },
];

function Footer() {
  return (
    <footer>
      <section id="contact" aria-labelledby="contact-heading" className="bg-yellow">
        <motion.div {...inViewProps} variants={stagger(0.1)} className="shell py-24 md:py-36">
          <motion.h2
            id="contact-heading"
            variants={fadeUp}
            className="max-w-[11ch] text-[clamp(3rem,8.6vw,8.5rem)] font-extrabold leading-[0.96] tracking-[-0.05em]"
          >
            Have something worth building?
          </motion.h2>

          <motion.div variants={fadeUp} className="mt-10 flex flex-col gap-8 md:mt-14 md:flex-row md:items-end md:justify-between">
            <p className="max-w-lg text-lg leading-relaxed md:text-xl md:leading-relaxed">
              Tell me about your business or brand and what you need. A rough
              idea is enough for us to start talking.
            </p>
            <Button as={Link} to="/booking" arrow="forward" className="!min-h-16 shrink-0 !px-9 !text-lg">
              Start a Project
            </Button>
          </motion.div>

          <motion.ul variants={fadeUp} className="mt-16 grid border-t-2 border-black md:mt-24 lg:grid-cols-3">
            {channels.map(({ label, value, ...link }) => (
              <li key={label} className="border-b border-black/25 lg:border-b-0 lg:border-l lg:first:border-l-0 lg:[&:first-child>a]:pl-0">
                <a {...link} className="group flex h-full items-start justify-between gap-4 py-6 lg:px-6 lg:pb-2">
                  <span className="min-w-0">
                    <span className="block">{label}</span>
                    <span className="mt-1 block font-bold [overflow-wrap:anywhere] max-lg:text-xl xl:text-xl xl:tracking-[-0.02em]">{value}</span>
                  </span>
                  <Arrow
                    external
                    className="mt-1 h-5 w-5 transition-transform duration-300 ease-premium group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </a>
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </section>

      <div className="overflow-hidden bg-black text-cream">
        <div className="shell pb-28 pt-16 md:pt-24">
          <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-12">
            <div className="col-span-2 md:col-span-6">
              <Link to="/" aria-label="Alpha Yohanna, home" className="inline-block">
                <Logo inverted />
              </Link>
              <p className="mt-6 max-w-sm text-lg leading-relaxed text-[#d1d1d1]">
                I build websites and mobile apps for businesses, brands and celebrities.
              </p>
            </div>

            <nav aria-label="Footer" className="md:col-span-3">
              <ul>
                {navItems.map(({ id, label }) => (
                  <li key={id}>
                    <Link to={navPath(id)} className={linkClass}>{label}</Link>
                  </li>
                ))}
              </ul>
            </nav>

            <ul aria-label="Social profiles" className="md:col-span-3">
              {socialLinks.map(({ href, label }) => (
                <li key={label}>
                  <a href={href} {...external} className={linkClass}>{label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* The name runs the full width, on the same two lines as the logo. */}
          <div aria-hidden="true" className="mt-16 text-yellow md:mt-24">
            <p className="whitespace-nowrap text-[13.3vw] lg:text-[min(13.7vw,12.35rem)] font-extrabold leading-[1.1] tracking-[-0.06em]">
              Alpha Yohanna
            </p>
            <span className="mt-3 block h-1.5 bg-yellow md:mt-5 md:h-2" />
            <span className="mt-1.5 block h-0.5 bg-yellow md:mt-2" />
          </div>

          <div className="mt-8 flex flex-wrap justify-between gap-x-8 gap-y-3 text-[#d1d1d1]">
            <p>&copy; {new Date().getFullYear()} Alpha Yohanna. All rights reserved.</p>
            <Link to="/terms" className="transition-colors hover:text-yellow">Project terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
