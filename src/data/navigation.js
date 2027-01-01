// In the order the sections appear on the homepage.
export const navItems = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export const navPath = (id) => (id === "home" ? "/" : `/#${id}`);
