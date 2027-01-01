// Selected work, in display order. Only give a project a `liveUrl` or
// `sourceUrl` if visitors should be able to open it: the showcase renders no
// link, frame or URL without one.
// Images live in public/images/projects as {image}-desktop-960.webp,
// {image}-desktop-1920.webp (16:10) and {image}-mobile-480.webp (390:844).
export const projects = [
  {
    id: "teamhub",
    name: "TeamHub",
    category: "Flagship project, team collaboration platform",
    image: "teamhub",
    desktopAlt:
      "TeamHub messages on desktop, with a list of channels beside a team conversation",
    mobileAlt: "A TeamHub conversation on a phone",
    description:
      "TeamHub is a collaborative productivity platform that helps teams manage their workspaces, talk to each other and organise their work in one place.",
    focus:
      "Secure sign-up and sign-in, shared workspaces, real-time channels and direct messages, project boards, and data that stays saved between sessions.",
    stack: ["React", "Vite", "Supabase Auth", "Supabase Realtime", "PostgreSQL"],
    liveUrl: "https://teamhub.alphayohanna.com",
    liveLabel: "View Live",
    sourceUrl: "https://github.com/Alpha-Yohanna/TeamHub",
    // Real screens from the app, filled with sample people and content.
    gallery: [
      {
        image: "teamhub-dashboard",
        alt: "TeamHub dashboard with member, project and task totals above an activity chart",
        caption: "The dashboard gives workspace owners a quick view of people, projects and activity.",
      },
      {
        image: "teamhub-board",
        alt: "A TeamHub project board with tasks sorted into columns by progress",
        caption: "Project boards show what is planned, in progress, in review and done. All screens use sample data.",
      },
    ],
    flagship: true,
    wide: true,
  },
  {
    id: "digital-agency",
    name: "Digital Agency Website",
    category: "Agency website and enquiry dashboard",
    image: "agency",
    desktopAlt:
      "Digital Agency homepage on desktop, with the headline Increase Your Customers Loyalty and Satisfaction",
    mobileAlt: "Digital Agency homepage on a phone",
    description:
      "A marketing site for a digital agency. It presents the services clearly, then gives visitors a direct way to get in touch.",
    focus:
      "Responsive interface, services presentation, a contact form that saves each enquiry, and a password-protected admin dashboard for reading them.",
    stack: ["React", "Tailwind CSS", "Supabase"],
    liveUrl: "https://digitalagency.alphayohanna.com/",
    wide: true,
  },
  {
    id: "dominion-city",
    name: "Dominion City Church Addo",
    category: "Church website and member app",
    image: "dominion",
    desktopAlt:
      "Dominion City Church Addo homepage on desktop, with a welcome message and Sunday service times",
    mobileAlt: "Dominion City Church Addo homepage on a phone",
    description:
      "A digital home for a church family in Ajah, Lagos. Visitors find service times and directions straight away, and members can register, check in and follow announcements.",
    focus:
      "Information architecture, visual design, registration and sign-in, QR check-in for services, and an admin area for attendance and announcements.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase"],
  },
  {
    id: "premium-aesthetic",
    name: "Premium Aesthetic",
    category: "Skincare and aesthetics business",
    image: "premium",
    desktopAlt:
      "Premium Aesthetic welcome section on desktop, with the headline Your Skin Deserves Exceptional Care",
    mobileAlt: "Premium Aesthetic skincare shop on a phone",
    description:
      "A calm, editorial website for a skincare and laser clinic, where visitors can explore treatments, shop and request an appointment.",
    focus:
      "Brand experience, responsive interface, treatment catalogue, online shop and appointment booking.",
    stack: ["React", "Tailwind CSS", "Supabase", "Framer Motion"],
  },
  {
    id: "phalz-solar",
    name: "Phalz Solar Energy",
    category: "Solar energy business",
    image: "phalz",
    desktopAlt:
      "Phalz Solar Energy homepage on desktop, with the headline Powering Homes, Industry and Limitless Ambition",
    mobileAlt: "Phalz Solar Energy homepage on a phone",
    description:
      "A business website for a Nigerian solar company serving homes and commercial sites. It makes a technical offer easier to understand and leads visitors towards a quote.",
    focus:
      "Energy-sector positioning, service and product structure, and a step-by-step calculator interface connected to the company's existing quotation service.",
    stack: ["React", "Vite"],
    wide: true,
  },
];
