// In display order. Each project gets its own page at /projects/{id}.
// Only give a project a `liveUrl` or `sourceUrl` if visitors should be able to
// open it. Images live in public/images/projects as {image}-desktop-960.webp,
// {image}-desktop-1920.webp (16:10) and {image}-mobile-480.webp (390:844).
// `gallery` lists further desktop screenshots for the project page.
export const projects = [
  {
    id: "teamhub",
    name: "TeamHub",
    category: "Team collaboration app",
    ground: "yellow",
    gallery: [
      {
        image: "teamhub-dashboard",
        alt: "TeamHub dashboard with member, project and task totals above an activity chart",
        caption: "The dashboard shows the whole workspace at a glance.",
      },
      {
        image: "teamhub-board",
        alt: "A TeamHub project board with tasks sorted into columns by progress",
        caption: "Project boards move tasks from to do to completed.",
      },
    ],
    image: "teamhub",
    desktopAlt:
      "TeamHub messages on desktop, with a list of channels beside a team conversation",
    mobileAlt: "A TeamHub conversation on a phone",
    description:
      "One place for a team to talk, plan projects and keep track of who is doing what.",
    features: [
      "Secure sign-up and sign-in",
      "Shared workspaces",
      "Real-time channels and direct messages",
      "Project boards for organising tasks",
    ],
    stack: ["React", "Vite", "Supabase Auth", "Supabase Realtime", "PostgreSQL"],
    liveUrl: "https://teamhub.alphayohanna.com",
    sourceUrl: "https://github.com/Alpha-Yohanna/TeamHub",
    note: "Screens show sample data.",
  },
  {
    id: "digital-agency",
    name: "Digital Agency Website",
    category: "Agency website",
    ground: "black",
    image: "agency",
    desktopAlt:
      "Digital Agency homepage on desktop, with the headline Increase Your Customers Loyalty and Satisfaction",
    mobileAlt: "Digital Agency homepage on a phone",
    description:
      "A marketing site for a digital agency. It presents the services clearly, then gives visitors a direct way to get in touch.",
    features: [
      "Responsive design for every screen",
      "Clear presentation of each service",
      "A contact form that saves every enquiry",
      "A private dashboard for reading enquiries",
    ],
    stack: ["React", "Tailwind CSS", "Supabase"],
    liveUrl: "https://digitalagency.alphayohanna.com/",
    sourceUrl: "https://github.com/Alpha-Yohanna/DigitalAgency",
  },
  {
    id: "dominion-city",
    name: "Dominion City Church Addo",
    category: "Church website and member app",
    ground: "sand",
    image: "dominion",
    desktopAlt:
      "Dominion City Church Addo homepage on desktop, with a welcome message and Sunday service times",
    mobileAlt: "Dominion City Church Addo homepage on a phone",
    description:
      "A digital home for a church family in Ajah, Lagos. Visitors find service times and directions straight away, and members can register, check in and follow announcements.",
    features: [
      "Service times and directions up front",
      "Member registration and sign-in",
      "QR check-in for services",
      "An admin area for attendance and announcements",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase"],
  },
  {
    id: "premium-aesthetic",
    name: "Premium Aesthetic",
    category: "Skincare and aesthetics business",
    ground: "butter",
    image: "premium",
    desktopAlt:
      "Premium Aesthetic welcome section on desktop, with the headline Your Skin Deserves Exceptional Care",
    mobileAlt: "Premium Aesthetic skincare shop on a phone",
    description:
      "A calm, editorial website for a skincare and laser clinic, where visitors can explore treatments, shop and request an appointment.",
    features: [
      "A calm, editorial look for the brand",
      "A catalogue of treatments",
      "An online shop",
      "Appointment requests",
    ],
    stack: ["React", "Tailwind CSS", "Supabase", "Framer Motion"],
  },
  {
    id: "phalz-solar",
    name: "Phalz Solar Energy",
    category: "Solar energy business",
    ground: "black",
    image: "phalz",
    desktopAlt:
      "Phalz Solar Energy homepage on desktop, with the headline Powering Homes, Industry and Limitless Ambition",
    mobileAlt: "Phalz Solar Energy homepage on a phone",
    description:
      "A business website for a Nigerian solar company serving homes and commercial sites. It makes a technical offer easier to understand and leads visitors towards a quote.",
    features: [
      "Clear structure for services and products",
      "A step-by-step quote calculator",
      "A layout that works on phones and laptops",
      "Simple routes to request a quote",
    ],
    stack: ["React", "Vite"],
  },
];

export function getProject(id) {
  return projects.find((project) => project.id === id);
}
