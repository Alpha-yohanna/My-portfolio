import { useState } from "react";
import clsx from "clsx";
import { motion } from "framer-motion";
import { services } from "../../data/services";
import { fadeUp, inViewProps } from "../../lib/motion";
import ServiceVisual from "./ServiceVisual";

function Services() {
  const [openId, setOpenId] = useState(services[0].id);

  return (
    <section id="services" aria-labelledby="services-heading" className="bg-sand">
      <div className="shell py-24 md:py-36">
        <motion.div {...inViewProps} variants={fadeUp} className="grid gap-x-16 gap-y-5 lg:grid-cols-12 lg:items-end">
          <h2 id="services-heading" className="text-section font-extrabold lg:col-span-7">
            What I can build for you
          </h2>
          <p className="max-w-md text-lg leading-relaxed lg:col-span-5">
            For business owners, brands and celebrities who want a professional
            home online that customers and fans can find and use.
          </p>
        </motion.div>

        <motion.div {...inViewProps} variants={fadeUp} className="mt-12 grid bg-cream md:mt-16 lg:grid-cols-2">
          {/* On large screens the picture changes with the open service. */}
          <div className="relative hidden min-h-[36rem] lg:block">
            {services.map((service) => (
              <div
                key={service.id}
                aria-hidden={service.id !== openId}
                className={clsx(
                  "absolute inset-0 transition-opacity duration-700 ease-premium",
                  service.id === openId ? "opacity-100" : "opacity-0",
                )}
              >
                <ServiceVisual service={service} className="h-full" />
              </div>
            ))}
          </div>

          <ul className="flex flex-col justify-center px-5 py-4 sm:px-8 lg:px-12 lg:py-10">
            {services.map((service) => {
              const open = service.id === openId;
              return (
                <li key={service.id} className="border-b border-black/20 last:border-b-0">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenId(service.id)}
                      aria-expanded={open}
                      aria-controls={`service-${service.id}`}
                      className="group flex w-full items-center justify-between gap-6 py-6 text-left text-[clamp(1.375rem,2.1vw,2rem)] font-bold leading-tight tracking-[-0.03em]"
                    >
                      {service.title}
                      <span aria-hidden="true" className="relative h-5 w-5 shrink-0">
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
                  <div
                    id={`service-${service.id}`}
                    className={clsx(
                      "grid transition-[grid-template-rows,visibility] duration-700 ease-premium",
                      open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]",
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-lg text-lg leading-relaxed text-muted">{service.description}</p>
                      <ServiceVisual service={service} className="mt-6 lg:hidden" />
                      <div className="h-7" />
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

export default Services;
