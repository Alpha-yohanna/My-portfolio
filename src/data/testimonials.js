// The quote, name and role below are copied word for word from
// digitalagency.alphayohanna.com, where the same card is repeated ten times.
// Set `confirmed` to true once you have checked that this is a real client who
// is happy to be quoted. Unconfirmed entries appear only while developing and
// are left out of the public site.
//
// Add `photo: "/images/testimonials/name.webp"` to show a client's own picture.
// Without one, the card shows their initials.
const entries = [
  {
    quote:
      "Thank You for your service. I am very pleased with the result. I have seen exponential growth in my business and it is all thanks to your amazing service.",
    name: "Emily Stones",
    role: "CEO, Marketing Guru",
    confirmed: false,
  },
];

export const testimonials = entries.filter(({ confirmed }) => confirmed || import.meta.env.DEV);
