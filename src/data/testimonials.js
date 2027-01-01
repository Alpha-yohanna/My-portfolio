// Only add words a real client has written or approved, with their real name and
// their own photograph. The section stays hidden on the public site until then.
//
//   {
//     quote: "Their exact words.",
//     name: "Client name",
//     role: "Role, business",
//     photo: { src: "/images/testimonials/client.webp", alt: "Portrait of ..." },
//   }
const testimonials = [];

// Shows the layout while developing. Production builds leave it out.
const layoutPreview = import.meta.env.DEV
  ? {
      placeholder: true,
      quote: "Your client\u2019s exact words will appear here, in their own voice, at this size.",
      name: "Client name",
      role: "Role, business",
    }
  : undefined;

export const testimonial = testimonials[0] ?? layoutPreview;
