import { Link } from "react-router-dom";
import Button from "../ui/Button";

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-yellow">
      <div className="shell flex flex-col justify-center pt-28 md:min-h-[min(100svh,calc(66vw+5rem))] md:pb-16 md:pt-28">
        <div className="md:w-[54%] lg:w-[52%]">
          <p className="rise text-xl font-bold tracking-[-0.02em] md:text-2xl">Alpha Yohanna</p>

          <h1 className="rise mt-4 text-hero font-extrabold" style={{ "--i": 1 }}>
            I turn real problems into working software.
          </h1>

          <p className="rise mt-6 max-w-xl text-lg leading-relaxed lg:text-xl lg:leading-relaxed" style={{ "--i": 2 }}>
            I&rsquo;m a software engineer and product builder. I design and build
            responsive web applications, backend systems and practical AI
            features for people who need them to work.
          </p>

          <div className="rise mt-9 flex flex-wrap gap-3 sm:gap-4" style={{ "--i": 3 }}>
            <Button as={Link} to="/#contact" arrow="forward">
              Let&rsquo;s Work Together
            </Button>
            <Button as={Link} to="/#work" variant="outline">
              Explore My Work
            </Button>
          </div>
        </div>
      </div>

      {/* The photograph's own edge crops the sleeve on the right, so the
          portrait always sits flush with the edge of the screen. */}
      <div className="portrait-in ml-auto mt-10 aspect-[10/11] w-[88%] max-w-[480px] overflow-hidden md:absolute md:bottom-0 md:right-0 md:top-20 md:mt-0 md:flex md:aspect-auto md:w-[44vw] md:max-w-[820px] md:flex-col">
        <img
          src="/images/alpha-hero-1022.webp"
          srcSet="/images/alpha-hero-640.webp 640w, /images/alpha-hero-1022.webp 1022w"
          sizes="(min-width: 768px) min(44vw, 820px), min(88vw, 480px)"
          width="1022"
          height="1539"
          alt="Alpha Yohanna wearing a blue kaftan and a patterned cap"
          fetchPriority="high"
          className="h-auto w-full shrink-0 md:mt-auto"
        />
      </div>
    </section>
  );
}

export default Hero;
