import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { scrollToTarget } from "../lib/lenisSingleton";

// Scrolls to the section named in the URL hash, or to the top without one.
// Within a page the scroll is animated; arriving from another page it jumps.
export function useHashScroll() {
  const { pathname, hash, key } = useLocation();
  const previousPath = useRef(null);

  useEffect(() => {
    const samePage = previousPath.current === pathname;

    const frame = window.requestAnimationFrame(() => {
      previousPath.current = pathname;
      const target = hash ? document.getElementById(hash.slice(1)) : 0;
      if (target === null) return;
      scrollToTarget(target, { immediate: !samePage });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [pathname, hash, key]);
}
