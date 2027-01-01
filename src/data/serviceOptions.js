// The choices in the "What do you need?" section. The chat assistant reads this
// file too, so a price changed here changes in both places.
// `price` is shown large. Leave it as "Custom quote" until there is a figure you
// are happy to publish.
export const serviceOptions = [
  {
    id: "custom-website",
    title: "Custom Website Development",
    summary: "A complete website designed around your business, from the first page to the last button.",
    audience: [
      "Businesses that need a proper home online.",
      "Service providers who want enquiries and bookings.",
      "Shops ready to take orders on their own website.",
      "Brands that have outgrown a template.",
    ],
    covers: [
      "Page planning and design.",
      "A layout for phones, tablets and laptops.",
      "Contact, enquiry or booking forms.",
      "Online shop and product catalogue.",
      "Database and admin dashboard where needed.",
    ],
    price: "Custom quote",
    priceNotes: [
      "Priced on the number of pages and the features you need.",
      "We agree the scope and the cost before any work begins.",
    ],
    action: "Discuss My Website",
    icon: "M3 5h18v14H3zM3 9h18M6 7h.01M9 7h.01",
  },
  {
    id: "landing-page",
    title: "Landing Page Development",
    summary: "One focused page with one clear message and one thing for visitors to do next.",
    audience: [
      "Product and service launches.",
      "Adverts and campaigns that need somewhere to send people.",
      "Events and registrations.",
      "New ideas you want to put in front of people first.",
    ],
    covers: [
      "A clear headline and page structure.",
      "Design that matches your brand.",
      "One main action, such as sign up, book or enquire.",
      "A layout that works well on phones.",
    ],
    price: "Custom quote",
    priceNotes: [
      "Priced on the content, the design and any form or integration.",
      "We agree the scope and the cost before any work begins.",
    ],
    action: "Discuss My Landing Page",
    icon: "M6 3h12v18H6zM9 7h6M9 10h6M9 15h6v3H9z",
  },
  {
    id: "mobile-app",
    title: "Mobile Application Development",
    summary:
      "Cross-platform mobile applications designed to turn ideas into functional, scalable digital products.",
    audience: [
      "Startups building their first mobile product.",
      "Businesses looking to extend their services to mobile.",
      "Entrepreneurs developing digital platforms.",
      "Organisations that need custom mobile solutions.",
    ],
    covers: [
      "Mobile UI/UX design.",
      "Cross-platform application development.",
      "User authentication and account management.",
      "Backend and database integration.",
      "API integrations.",
      "Push notifications.",
      "Testing and deployment preparation.",
    ],
    price: "$800 \u2013 $2,500+",
    priceNotes: [
      "The final cost depends on the features, integrations and technical requirements.",
      "Complex applications receive a custom quotation.",
    ],
    action: "Discuss My App",
    icon: "M7 2h10v20H7zM11 18.5h2",
  },
];
