import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { navItems } from "../../data/navigation";
import { contactInfo } from "../../data/siteData";
import Logo from "../ui/Logo";

// A native modal dialog supplies the focus trap, Escape to close, and returning
// focus to the button that opened it.
function MobileMenu({ open, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // The menu only exists below the desktop breakpoint.
  useEffect(() => {
    if (!open) return undefined;
    const desktop = window.matchMedia("(min-width: 1024px)");
    desktop.addEventListener("change", onClose);
    return () => desktop.removeEventListener("change", onClose);
  }, [open, onClose]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-label="Site menu"
      className="m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-yellow text-black"
    >
      <div className="flex min-h-full flex-col">
        <div className="shell flex h-20 shrink-0 items-center justify-between">
          <Logo />
          <button type="button" onClick={onClose} aria-label="Close menu" className="-mr-2 grid h-12 w-12 place-items-center">
            <svg viewBox="0 0 24 24" className="h-8 w-8" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M5 5l14 14M19 5 5 19" />
            </svg>
          </button>
        </div>

        <nav aria-label="Mobile" className="shell flex flex-1 flex-col justify-center py-8">
          {navItems.map(({ id, label }, index) => (
            <Link
              key={id}
              to={id === "home" ? "/" : `/#${id}`}
              onClick={onClose}
              style={{ "--i": index }}
              className="rise border-b-2 border-black py-4 text-4xl font-extrabold tracking-[-0.04em] first:border-t-2 sm:text-5xl"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="shell flex shrink-0 flex-wrap gap-x-8 gap-y-2 pb-8">
          <a href={`mailto:${contactInfo.email}`} className="text-link">Email</a>
          <a href={contactInfo.whatsapp} target="_blank" rel="noopener noreferrer" className="text-link">WhatsApp</a>
        </div>
      </div>
    </dialog>
  );
}

export default MobileMenu;
