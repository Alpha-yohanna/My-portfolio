import { useEffect, useRef, useState } from "react";

// True while the visitor scrolls down the page, false once they scroll back up.
export function useHideOnScroll() {
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      // Ignore tiny movements so the bar doesn't flicker on touch screens.
      if (Math.abs(y - lastScrollY.current) < 6) return;
      setHidden(y > lastScrollY.current && y > 240);
      lastScrollY.current = y;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return hidden;
}
