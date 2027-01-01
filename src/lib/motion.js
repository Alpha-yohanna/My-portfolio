const premium = [0.16, 1, 0.3, 1];

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: premium } },
};

// A panel in the section's background colour that slides off an image. Clipping
// the image itself would stop the browser from lazy-loading it in advance.
export const curtain = {
  hidden: { scaleY: 1 },
  visible: { scaleY: 0, transition: { duration: 1.1, ease: premium } },
};

export const stagger = (delay = 0.08) => ({
  hidden: {},
  visible: { transition: { staggerChildren: delay } },
});

export const inViewProps = {
  initial: "hidden",
  whileInView: "visible",
  viewport: { once: true, margin: "0px 0px -80px 0px" },
};
