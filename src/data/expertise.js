// `ground` is the tile colour and `span` its width on a 12-column grid.
// `screen` is a real project screenshot from public/images/projects.
export const expertise = [
  {
    title: "Web application development",
    description:
      "Fast, responsive websites and web apps that explain what you do and make the next step obvious, on any screen.",
    useful: "your business needs a site that brings in enquiries, or a tool your customers log in to.",
    tools: "React, Next.js, Tailwind CSS",
    ground: "yellow",
    span: 7,
    screen: {
      image: "agency-desktop",
      alt: "The Digital Agency website homepage",
    },
  },
  {
    title: "Mobile application development",
    description:
      "Mobile apps built once for both Android and iPhone, taken from early prototype to a working interface.",
    useful: "the people you serve reach for their phone first.",
    tools: "React Native, Expo",
    ground: "black",
    span: 5,
    phone: true,
  },
  {
    title: "AI integration and automation",
    description:
      "AI features and automated workflows that take repetitive work off people's hands.",
    useful: "your team keeps doing the same task by hand.",
    tools: "AI integration, workflow automation",
    ground: "butter",
    span: 4,
  },
  {
    title: "Backend and API integration",
    description:
      "The part nobody sees: secure sign-in, well-organised data and reliable connections to other services.",
    useful: "your product has to store information or talk to another system.",
    tools: "Node.js, Supabase, REST APIs",
    ground: "sand",
    span: 4,
  },
  {
    title: "Interactive digital experiences",
    description:
      "Motion, 3D and interaction that guide attention and make a product easier to understand.",
    useful: "a static page doesn't do your idea justice.",
    tools: "Framer Motion, Three.js, WebGL",
    ground: "butter",
    span: 4,
  },
  {
    title: "Full-stack product engineering",
    description:
      "One person across the interface, the database and everything between, so the whole product fits together.",
    useful: "you have an idea and need a complete product, not just a front end.",
    tools: "React, Supabase, PostgreSQL",
    ground: "black",
    span: 6,
    screen: {
      image: "teamhub-dashboard",
      alt: "TeamHub dashboard with member, project and task totals above an activity chart",
    },
  },
  {
    title: "Product design and development",
    description:
      "User flows, structure and interface design that settle the hard questions before they become expensive to change.",
    useful: "the idea is still rough and you want to know what to build first.",
    tools: "Architecture, design systems",
    ground: "yellow",
    span: 6,
    screen: {
      image: "teamhub-board",
      alt: "A TeamHub project board with tasks sorted into columns by progress",
    },
  },
];
