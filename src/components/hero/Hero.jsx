import { Link } from "react-router-dom";
import Button from "../ui/Button";

const services = ["Web applications", "Backend systems", "Mobile apps", "AI integration"];

function Hero() {
  return (
    <section id="home" className="overflow-hidden bg-yellow">
      <div className="shell relative md:flex md:min-h-[min(calc(100svh-5rem),60vw)] md:items-center lg:min-h-[min(calc(100svh-5rem),58vw)]">
        <div className="relative z-10 pt-28 md:w-[54%] md:pb-14">
          <p className="rise text-xl font-bold tracking-[-0.02em] md:text-2xl">Alpha Yohanna</p>

          <h1 className="rise mt-3 text-hero font-extrabold md:mt-4" style={{ "--i": 1 }}>
            I turn real problems into working software.
          </h1>

          <p className="rise mt-5 max-w-xl text-lg leading-relaxed md:mt-6 lg:text-xl lg:leading-relaxed" style={{ "--i": 2 }}>
            I&rsquo;m a software engineer and product builder. I take an idea
            from first sketch to live product, and I stay with it until people
            can use it.
          </p>

          <div className="rise mt-7 flex flex-wrap gap-2 sm:gap-3 md:mt-9 md:gap-4" style={{ "--i": 3 }}>
            <Button as={Link} to="/#contact" arrow="forward" className="max-sm:gap-2 max-sm:!px-3.5 max-sm:text-sm">
              Let&rsquo;s Work Together
            </Button>
            <Button as={Link} to="/#work" variant="outline" className="max-sm:!px-3.5 max-sm:text-sm">
              Explore My Work
            </Button>
          </div>
        </div>

        {/* The portrait stands on the black band below, which crops it at the waist. */}
        <div className="portrait-in mx-auto mt-8 aspect-[1/1.08] w-full max-w-[460px] overflow-hidden md:absolute md:bottom-0 md:right-0 md:top-24 md:mt-0 md:aspect-auto md:w-[46%] md:max-w-[660px] lg:right-6">
          <img
            src="/images/alpha-hero-1022.webp"
            srcSet="/images/alpha-hero-640.webp 640w, /images/alpha-hero-1022.webp 1022w"
            sizes="(min-width: 768px) min(46vw, 660px), min(90vw, 460px)"
            width="1022"
            height="1539"
            alt="Alpha Yohanna wearing a blue kaftan and a patterned cap"
            fetchPriority="high"
            className="h-auto w-full"
          />
        </div>
      </div>

      <div className="relative z-10 bg-black text-cream">
        <div className="shell flex flex-col gap-x-10 gap-y-3 py-6 md:min-h-20 md:flex-row md:items-center md:justify-between md:py-5">
          <p className="shrink-0 font-bold text-yellow">What I do</p>
          <ul className="grid grid-cols-2 gap-x-8 gap-y-2 font-semibold md:flex md:gap-x-7 md:whitespace-nowrap lg:gap-x-12 lg:text-lg">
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
