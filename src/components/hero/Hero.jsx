import { Link } from "react-router-dom";
import Button from "../ui/Button";
import HeroHeadline from "./HeroHeadline";

const services = ["Websites", "Mobile apps", "Responsive design", "Custom solutions"];

function Hero() {
  return (
    <section id="home" className="flex min-h-[min(100svh,60rem)] flex-col bg-yellow">
      <div className="shell flex flex-1 flex-col justify-center pb-16 pt-36 md:pb-20 md:pt-40">
        <HeroHeadline className="max-w-[19ch] text-[clamp(2.625rem,7vw,6.75rem)] font-extrabold leading-[0.98] tracking-[-0.05em]" />

        <div className="mt-9 flex flex-col gap-8 md:mt-12 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <p className="rise max-w-xl text-lg leading-relaxed lg:text-xl lg:leading-relaxed" style={{ "--i": 1 }}>
            Whether you run a business, manage a brand or have a public name,
            I&rsquo;ll help you look professional online and make it easy for
            people to reach you.
          </p>

          <div className="rise flex shrink-0 flex-wrap gap-3 md:gap-4" style={{ "--i": 2 }}>
            <Button as={Link} to="/#contact" arrow="forward">
              Let&rsquo;s Work Together
            </Button>
            <Button as={Link} to="/#projects" variant="outline">
              See My Projects
            </Button>
          </div>
        </div>
      </div>

      {/* Kept to the left, clear of the chat button in the corner. */}
      <div className="bg-black text-cream">
        <div className="shell flex flex-col gap-x-10 gap-y-3 py-6 md:min-h-20 md:flex-row md:items-center md:py-5">
          <p className="shrink-0 font-bold text-yellow">What I do</p>
          <ul className="grid grid-cols-2 gap-x-8 gap-y-2 font-semibold md:flex md:gap-x-7 md:whitespace-nowrap xl:gap-x-12 xl:text-lg">
            {services.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Hero;
