import { useCallback, useEffect, useRef, useState } from "react";

// Where the track has to scroll to for each slide to sit at its start. The last
// slides can't reach it, so they share the end of the track's range.
function slidePositions(track) {
  const end = track.scrollWidth - track.clientWidth;
  const first = track.children[0].offsetLeft;
  return [...track.children].map((slide) => Math.min(slide.offsetLeft - first, end));
}

// Drives a natively scrolling, snapping row of slides. It advances by itself
// while on screen until the visitor pauses it or takes over, and waits while
// they are pointing at it or have focus inside it.
export function useCarousel({ count, interval = 6000, autoPlay = true }) {
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(autoPlay);
  const [visible, setVisible] = useState(false);
  const [held, setHeld] = useState(false);
  const moving = playing && autoPlay;

  const scrollToSlide = useCallback(
    (next) => {
      const track = trackRef.current;
      track.scrollTo({ left: slidePositions(track)[next], behavior: autoPlay ? "smooth" : "instant" });
    },
    [autoPlay],
  );

  const goTo = useCallback(
    (next) => {
      setPlaying(false);
      scrollToSlide(Math.max(0, Math.min(count - 1, next)));
    },
    [count, scrollToSlide],
  );

  useEffect(() => {
    const track = trackRef.current;
    const update = () => {
      const distances = slidePositions(track).map((left) => Math.abs(left - track.scrollLeft));
      setIndex(distances.indexOf(Math.min(...distances)));
    };
    // Counts as on screen while it crosses the middle fifth of the window, which
    // also works for cards taller than a phone.
    const observer = new IntersectionObserver((entries) => setVisible(entries.at(-1).isIntersecting), {
      rootMargin: "-40% 0px -40% 0px",
    });

    track.addEventListener("scroll", update, { passive: true });
    observer.observe(track);
    return () => {
      track.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!moving || !visible || held) return undefined;
    const timer = setTimeout(() => scrollToSlide((index + 1) % count), interval);
    return () => clearTimeout(timer);
  }, [moving, visible, held, index, count, interval, scrollToSlide]);

  const trackProps = {
    ref: trackRef,
    onPointerEnter: (event) => event.pointerType === "mouse" && setHeld(true),
    onPointerLeave: () => setHeld(false),
    onFocus: () => setHeld(true),
    onBlur: () => setHeld(false),
    onPointerDown: () => setPlaying(false),
    onKeyDown: () => setPlaying(false),
    onWheel: (event) => Math.abs(event.deltaX) > Math.abs(event.deltaY) && setPlaying(false),
  };

  return { index, playing: moving, setPlaying, goTo, trackProps };
}
