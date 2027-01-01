import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { Link, useLocation } from "react-router-dom";
import { navItems } from "../../data/navigation";
import { getLenis } from "../../lib/lenisSingleton";
import Button from "../ui/Button";
import Logo from "../ui/Logo";
import MobileMenu from "./MobileMenu";

function useActiveSection(pathname) {
  const [active, setActive] = useState("home");

  useEffect(() => {
    if (pathname !== "/") return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (current) setActive(current.target.id);
      },
      { rootMargin: "-45% 0px -55% 0px" },
    );

    navItems.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [pathname]);

  return pathname === "/" ? active : null;
}

function Nav() {
  const { pathname } = useLocation();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScrollY = useRef(0);
  const active = useActiveSection(pathname);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      // Ignore tiny movements so the bar doesn't flicker on touch screens.
      if (Math.abs(y - lastScrollY.current) < 6) return;
      setHidden(y > lastScrollY.current && y > 240);
      lastScrollY.current = y;
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const openMenu = () => {
    getLenis()?.stop();
    setMenuOpen(true);
  };

  const closeMenu = () => {
    getLenis()?.start();
    setMenuOpen(false);
  };

  return (
    <>
      <header
        className={clsx(
          "fixed inset-x-0 top-0 z-50 text-black transition-[transform,background-color] duration-500 ease-premium focus-within:translate-y-0",
          hidden && "-translate-y-full",
          scrolled ? "bg-cream shadow-[0_1px_0_rgba(0,0,0,0.12)]" : "bg-yellow",
        )}
      >
        <div className="shell flex h-20 items-center justify-between gap-6">
          <Link to="/" aria-label="Alpha Yohanna, home">
            <Logo />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {navItems.slice(0, -1).map(({ id, label }) => (
              <Link
                key={id}
                to={id === "home" ? "/" : `/#${id}`}
                aria-current={active === id ? "true" : undefined}
                className={clsx(
                  "relative py-2 text-base font-medium after:absolute after:inset-x-0 after:bottom-0.5 after:h-0.5 after:origin-left after:bg-black after:transition-transform after:duration-500 after:ease-premium hover:after:scale-x-100",
                  active === id ? "after:scale-x-100" : "after:scale-x-0",
                )}
              >
                {label}
              </Link>
            ))}
            <Button as={Link} to="/#contact" arrow="forward" className="!min-h-12 !px-6 !py-2">
              Contact
            </Button>
          </nav>

          <button
            type="button"
            onClick={openMenu}
            aria-haspopup="dialog"
            aria-label="Open menu"
            className="-mr-2 grid h-12 w-12 place-items-center lg:hidden"
          >
            <span aria-hidden="true" className="space-y-[7px]">
              <span className="block h-[3px] w-7 bg-black" />
              <span className="block h-[3px] w-7 bg-black" />
            </span>
          </button>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}

export default Nav;
