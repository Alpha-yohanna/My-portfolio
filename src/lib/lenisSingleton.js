let instance = null;

export function setLenis(lenis) {
  instance = lenis;
}

export function getLenis() {
  return instance;
}

// `target` is an element or a scroll offset in pixels.
export function scrollToTarget(target, { immediate = false } = {}) {
  if (instance) {
    // After a route change Lenis still holds the previous page's height and
    // would stop short of the target.
    instance.resize();
    instance.scrollTo(target, { immediate, force: true });
    return;
  }

  // "auto" defers to the CSS scroll-behavior, which honours reduced motion.
  const behavior = immediate ? "instant" : "auto";

  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior });
  } else {
    target.scrollIntoView({ behavior, block: "start" });
  }
}
