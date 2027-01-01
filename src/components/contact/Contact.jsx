import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { contactInfo } from "../../data/siteData";
import { fadeUp, inViewProps, stagger } from "../../lib/motion";
import Arrow from "../ui/Arrow";
import Button from "../ui/Button";

const external = { target: "_blank", rel: "noopener noreferrer" };

const channels = [
  { label: "Email", value: contactInfo.email, href: `mailto:${contactInfo.email}` },
  { label: "Phone", value: contactInfo.phoneDisplay, href: `tel:${contactInfo.phoneTel}` },
  { label: "WhatsApp", value: "Message me directly", href: contactInfo.whatsapp, ...external },
];

function Contact() {
  return (
    <section id="contact" className="bg-yellow">
      <motion.div {...inViewProps} variants={stagger(0.1)} className="shell grid gap-14 py-24 md:py-36 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <motion.h2 variants={fadeUp} className="text-hero font-extrabold">
            Have something worth building?
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-7 max-w-lg text-lg leading-relaxed md:text-xl md:leading-relaxed">
            Tell me about the product, the problem or the role. A rough idea is
            enough to start with.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-9">
            <Button as={Link} to="/booking" arrow="forward">
              Start a Project
            </Button>
          </motion.div>
        </div>

        <motion.div variants={fadeUp} className="lg:col-span-6 lg:self-end">
          <ul className="border-t-2 border-black">
            {channels.map(({ label, value, ...link }) => (
              <li key={label} className="border-b-2 border-black">
                <a {...link} className="group flex items-center justify-between gap-5 py-6">
                  <span className="min-w-0">
                    <span className="block text-base">{label}</span>
                    <span className="mt-1 block text-xl font-bold tracking-[-0.02em] [overflow-wrap:anywhere] sm:text-2xl">
                      {value}
                    </span>
                  </span>
                  <Arrow
                    external
                    className="h-7 w-7 transition-transform duration-300 ease-premium group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            Ready to go ahead?{" "}
            <Link to="/terms" className="text-link">
              Review the project terms
            </Link>
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Contact;
