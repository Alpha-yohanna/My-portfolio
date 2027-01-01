import { Link } from "react-router-dom";
import { navItems } from "../data/navigation";
import { socialLinks } from "../data/siteData";

const linkClass = "inline-block py-1.5 text-lg transition-colors duration-300 hover:text-yellow";

function Footer() {
  return (
    <footer className="bg-black text-cream">
      <div className="shell py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="text-title font-extrabold text-yellow">Alpha Yohanna</p>
            <p className="mt-3 max-w-xs text-lg leading-relaxed text-[#d1d1d1]">
              Software engineer and digital product builder
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <ul>
              {navItems.map(({ id, label }) => (
                <li key={id}>
                  <Link to={id === "home" ? "/" : `/#${id}`} className={linkClass}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <ul aria-label="Social profiles" className="md:col-span-3">
            {socialLinks.map(({ href, label }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-16 border-t border-white/25 pt-7 text-[#d1d1d1]">
          &copy; {new Date().getFullYear()} Alpha Yohanna. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
