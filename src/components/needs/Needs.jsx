import { useState } from "react";
import clsx from "clsx";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { serviceOptions } from "../../data/serviceOptions";
import { contactInfo } from "../../data/siteData";
import { openChat } from "../../lib/chat";
import { fadeUp, inViewProps, stagger } from "../../lib/motion";
import Button from "../ui/Button";

function Points({ title, items }) {
  return (
    <div>
      <h4 className="text-lg font-bold">{title}</h4>
      <ul className="mt-3 border-t-2 border-black">
        {items.map((item) => (
          <li key={item} className="border-b border-black/20 py-2.5 leading-snug">{item}</li>
        ))}
      </ul>
    </div>
  );
}

function Option({ option, open, onToggle }) {
  const { id, title, summary, audience, covers, price, priceNotes, action, icon } = option;
  const message = `Hello Alpha, I'd like to discuss a project: ${title}.`;

  return (
    <motion.li variants={fadeUp} className="bg-cream">
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={`need-${id}`}
          className="grid w-full grid-cols-[1fr_auto] items-center gap-x-5 gap-y-3 p-5 text-left sm:p-8 md:grid-cols-[auto_1fr_auto_auto] md:gap-x-8"
        >
          <span aria-hidden="true" className="hidden h-16 w-16 place-items-center bg-black text-yellow md:grid">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-8 w-8">
              <path d={icon} />
            </svg>
          </span>
          <span className="text-[clamp(1.375rem,2.4vw,2.125rem)] font-extrabold leading-[1.1] tracking-[-0.03em]">{title}</span>
          <span className="whitespace-nowrap text-lg font-bold max-md:col-span-2 max-md:row-start-2 lg:text-xl">{price}</span>
          <span aria-hidden="true" className="relative h-5 w-5 shrink-0 max-md:col-start-2 max-md:row-start-1">
            <span className="absolute inset-x-0 top-[9px] h-0.5 bg-black" />
            <span
              className={clsx(
                "absolute inset-x-0 top-[9px] h-0.5 bg-black transition-transform duration-500 ease-premium",
                open ? "rotate-0" : "rotate-90",
              )}
            />
          </span>
        </button>
      </h3>
      <p className="-mt-1 max-w-2xl px-5 pb-6 text-lg leading-relaxed text-muted sm:px-8 sm:pb-8 md:-mt-4 md:pl-[8rem]">{summary}</p>

      <div
        id={`need-${id}`}
        className={clsx(
          "grid transition-[grid-template-rows,visibility] duration-700 ease-premium",
          open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <div className="grid gap-x-10 gap-y-9 px-5 pb-6 pt-1 sm:px-8 sm:pb-8 md:grid-cols-2 lg:grid-cols-3">
            <Points title="Who is it for?" items={audience} />
            <Points title="What can it cover?" items={covers} />
            <div className="flex flex-col bg-black p-6 text-cream md:max-lg:col-span-2 sm:p-7">
              <h4 className="text-lg font-bold">Investment</h4>
              <p className="mt-3 text-[clamp(1.875rem,3vw,2.5rem)] font-extrabold leading-none tracking-[-0.04em] text-yellow">{price}</p>
              <div className="mb-7 mt-4 space-y-2 leading-relaxed">
                {priceNotes.map((note) => (
                  <p key={note}>{note}</p>
                ))}
              </div>
              <div className="mt-auto flex flex-col items-start gap-3">
                <Button as={Link} to="/booking" variant="yellow" arrow="forward" className="max-sm:w-full max-sm:!px-4">
                  {action}
                </Button>
                <a
                  href={`${contactInfo.whatsapp}?text=${encodeURIComponent(message)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link py-2"
                >
                  Or message me on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.li>
  );
}

function Needs() {
  // Each one opens on its own. Closing the others would pull the page up and
  // carry the heading just tapped off the screen.
  const [openIds, setOpenIds] = useState([serviceOptions[0].id]);

  const toggle = (id) =>
    setOpenIds((ids) => (ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id]));

  return (
    <section id="what-do-you-need" aria-labelledby="needs-heading" className="bg-yellow">
      <div className="shell py-24 md:py-36">
        <motion.div {...inViewProps} variants={fadeUp} className="grid gap-x-16 gap-y-5 lg:grid-cols-12 lg:items-end">
          <h2 id="needs-heading" className="text-section font-extrabold lg:col-span-7">
            What do you need?
          </h2>
          <div className="max-w-md text-lg leading-relaxed lg:col-span-5">
            <p>Open the one that sounds like your project to see what it covers and what it costs.</p>
            <button type="button" onClick={openChat} className="text-link mt-2 py-1 text-left">
              Not sure? Ask my AI assistant
            </button>
          </div>
        </motion.div>

        <motion.ul {...inViewProps} variants={stagger(0.1)} className="mt-12 grid gap-4 md:mt-16 md:gap-5">
          {serviceOptions.map((option) => (
            <Option
              key={option.id}
              option={option}
              open={openIds.includes(option.id)}
              onToggle={() => toggle(option.id)}
            />
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

export default Needs;
