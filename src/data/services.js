// `visual` picks the picture shown beside the service. `screens` are real
// project screenshots from public/images/projects.
export const services = [
  {
    id: "websites",
    title: "Website Development",
    description:
      "Business websites, online shops and landing pages that explain what you do and give visitors a clear way to call, book or buy.",
    visual: "laptop",
    ground: "yellow",
    screens: [{ image: "premium-desktop", alt: "Premium Aesthetic clinic website on a laptop" }],
  },
  {
    id: "mobile",
    title: "Mobile Application Development",
    description:
      "Apps for Android and iPhone, built together from one shared codebase, so you can reach both without paying for two separate builds.",
    visual: "phones",
    ground: "black",
    screens: [
      { image: "dominion-mobile", alt: "Dominion City Church Addo member app on a phone" },
      { image: "teamhub-mobile", alt: "A TeamHub conversation on a phone" },
      { image: "premium-mobile", alt: "Premium Aesthetic shop on a phone" },
    ],
  },
  {
    id: "responsive",
    title: "Responsive Web Experiences",
    description:
      "Your customers arrive on phones, tablets and laptops. I design for each of them, so the text stays readable and every button is easy to reach.",
    visual: "pair",
    ground: "butter",
    screens: [
      { image: "phalz-desktop", alt: "Phalz Solar Energy website on a laptop" },
      { image: "phalz-mobile", alt: "The same Phalz Solar Energy website on a phone" },
    ],
  },
  {
    id: "custom",
    title: "Custom Digital Solutions",
    description:
      "When an off-the-shelf tool doesn\u2019t fit the way you work, I build one that does, such as a member portal, a booking system or a team dashboard.",
    visual: "laptop",
    ground: "sand",
    screens: [{ image: "teamhub-board", alt: "A TeamHub project board with tasks sorted by progress" }],
  },
];
