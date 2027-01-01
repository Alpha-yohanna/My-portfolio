import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { navItems, navPath } from "../../data/navigation";
import { contactInfo, socialLinks } from "../../data/siteData";
import Logo from "../ui/Logo";
import MenuIcon from "./MenuIcon";

const external = { target: "_blank", rel: "noopener noreferrer" };

// A native modal dialog supplies the focus trap, Escape to close, and returning
// focus to the button that opened it.
function Menu({ open, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-label="Site menu"
      className="menu m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto overscroll-contain bg-black text-cream"
    >
      <div className="flex min-h-full flex-col">
        <div className="header-frame shrink-0">
          <div className="header-bar">
            <Link to="/" onClick={onClose} aria-label="Alpha Yohanna, home">
              <Logo inverted />
            </Link>
            <button type="button" onClick={onClose} aria-label="Close menu" className="menu-button">
              <MenuIcon />
            </button>
          </div>
        </div>

        <div className="shell flex flex-1 flex-col justify-center gap-12 py-10 lg:flex-row lg:items-end lg:justify-between lg:gap-20 lg:py-16">
          <nav aria-label="Main">
            <ul>
              {navItems.map(({ id, label }, index) => (
                <li key={id} className="menu-item" style={{ "--i": index }}>
                  <Link
                    to={navPath(id)}
                    onClick={onClose}
                    className="group flex items-center gap-5 py-[0.09em] text-[clamp(2.75rem,min(9vw,11.5vh),6.5rem)] font-extrabold leading-[1.02] tracking-[-0.045em] transition-colors duration-300 hover:text-yellow focus-visible:text-yellow"
                  >
                    <span className="transition-transform duration-500 ease-premium group-hover:translate-x-3">{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="menu-item grid gap-8 border-t border-white/25 pt-8 text-lg sm:grid-cols-2 lg:w-[22rem] lg:grid-cols-1" style={{ "--i": 6 }}>
            <div>
              <p className="font-bold text-yellow">Start a conversation</p>
              <a href={`mailto:${contactInfo.email}`} className="mt-2 block py-1 transition-colors hover:text-yellow">{contactInfo.email}</a>
              <a href={contactInfo.whatsapp} {...external} className="block py-1 transition-colors hover:text-yellow">WhatsApp</a>
            </div>
            <ul aria-label="Social profiles" className="flex flex-wrap content-start gap-x-6 gap-y-1">
              {socialLinks.map(({ href, label }) => (
                <li key={label}>
                  <a href={href} {...external} className="block py-1 transition-colors hover:text-yellow">{label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </dialog>
  );
}

export default Menu;
