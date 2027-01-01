import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { Link } from "react-router-dom";
import { navItems, navPath } from "../../data/navigation";
import { getLenis } from "../../lib/lenisSingleton";
import Button from "../ui/Button";
import Logo from "../ui/Logo";
import Menu from "./Menu";
import MenuIcon from "./MenuIcon";

function Nav() {
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      // Ignore tiny movements so the bar doesn't flicker on touch screens.
      if (Math.abs(y - lastScrollY.current) < 6) return;
      setHidden(y > lastScrollY.current && y > 240);
      lastScrollY.current = y;
    };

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
          "header-frame pointer-events-none fixed inset-x-0 top-0 z-50 text-black transition-transform duration-700 ease-premium focus-within:translate-y-0",
          hidden && "-translate-y-full",
        )}
      >
        <div className="header-bar pointer-events-auto bg-cream shadow-[0_12px_32px_-16px_rgba(0,0,0,0.35)]">
          <Link to="/" aria-label="Alpha Yohanna, home">
            <Logo />
          </Link>

          <div className="flex items-center gap-3 md:gap-6">
            <nav aria-label="Primary" className="mr-2 hidden gap-8 lg:flex">
              {navItems.slice(1).map(({ id, label }) => (
                <Link
                  key={id}
                  to={navPath(id)}
                  className="relative py-2 font-medium after:absolute after:inset-x-0 after:bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-black after:transition-transform after:duration-500 after:ease-premium hover:after:scale-x-100"
                >
                  {label}
                </Link>
              ))}
            </nav>
            <Button as={Link} to="/booking" arrow="forward" className="!min-h-12 !px-5 !py-2 max-sm:!hidden">
              Start a Project
            </Button>
            <button type="button" onClick={openMenu} aria-haspopup="dialog" aria-label="Open menu" className="menu-button">
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      <Menu open={menuOpen} onClose={closeMenu} />
    </>
  );
}

export default Nav;
