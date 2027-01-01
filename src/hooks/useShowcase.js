import { useCallback, useEffect, useRef, useState } from "react";
import { animate, useAnimationFrame, useMotionValue, useMotionValueEvent, wrap } from "framer-motion";

const QUICK = [0.16, 1, 0.3, 1];
// Slides per second.
const DRIFT = 0.075;

// Drives an endless row of slides. `position` counts slides travelled and never
// resets, so the last slide leads straight on to the first. The row drifts along
// by itself while on screen, waits while someone points at it or has focus
// inside it, and stops once they take over.
export function useShowcase({ count, reducedMotion = false }) {
  const stageRef = useRef(null);
  const position = useMotionValue(0);
  const target = useRef(0);
  const speed = useRef(0);
  const panStart = useRef(null);
  const justDragged = useRef(false);
  const lastWheel = useRef(0);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);
  const [held, setHeld] = useState(false);
  const moving = playing && !reducedMotion;

  const travelTo = useCallback(
    (next, transition) => {
      target.current = next;
      speed.current = 0;
      if (reducedMotion) position.set(next);
      else animate(position, next, transition);
    },
    [position, reducedMotion],
  );

  useMotionValueEvent(position, "change", (value) => setIndex(wrap(0, count, Math.round(value))));

  const step = (direction) => {
    // While drifting there is no target yet, so start from the nearest slide.
    const from = moving ? Math.round(position.get()) : target.current;
    setPlaying(false);
    travelTo(from + direction, { duration: 0.9, ease: QUICK });
  };

  // Takes the shorter way round.
  const goTo = (slide) => step(wrap(-count / 2, count / 2, slide - index));

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => setVisible(entries.at(-1).isIntersecting), {
      rootMargin: "-35% 0px -35% 0px",
    });
    observer.observe(stageRef.current);
    return () => observer.disconnect();
  }, []);

  useAnimationFrame((_, delta) => {
    if (!moving) return;
    // Eases in and out, so pointing at the row doesn't stop it dead.
    const wanted = visible && !held ? DRIFT : 0;
    speed.current += (wanted - speed.current) * Math.min(1, delta / 350);
    if (speed.current > 0.0005) position.set(position.get() + (speed.current * Math.min(delta, 50)) / 1000);
  });

  // The distance between two neighbouring slides.
  const slideStep = () => {
    const [first] = stageRef.current.children;
    return first.offsetWidth + parseFloat(getComputedStyle(stageRef.current).columnGap || 0);
  };

  const stageProps = {
    ref: stageRef,
    onPointerEnter: (event) => event.pointerType === "mouse" && setHeld(true),
    onPointerLeave: () => setHeld(false),
    onFocus: () => setHeld(true),
    onBlur: () => setHeld(false),
    onPointerDown: () => {
      justDragged.current = false;
    },
    onPanStart: (_, { offset }) => {
      // A mostly vertical movement is the visitor scrolling the page.
      if (Math.abs(offset.y) > Math.abs(offset.x)) return;
      position.stop();
      panStart.current = position.get();
      setPlaying(false);
    },
    onPan: (_, { offset }) => {
      if (panStart.current === null) return;
      // A finger slides a little during a normal tap, which should still count.
      if (Math.abs(offset.x) > 12) justDragged.current = true;
      position.set(panStart.current - offset.x / slideStep());
    },
    onPanEnd: (_, { velocity }) => {
      if (panStart.current === null) return;
      const from = Math.round(panStart.current);
      const flick = Math.abs(velocity.x) > 300 ? -Math.sign(velocity.x) * 0.4 : 0;
      const next = Math.round(position.get() + flick);
      panStart.current = null;
      travelTo(Math.max(from - 1, Math.min(from + 1, next)), { duration: 0.8, ease: QUICK });
    },
    onWheel: ({ deltaX, deltaY, timeStamp }) => {
      if (Math.abs(deltaX) < 24 || Math.abs(deltaX) < Math.abs(deltaY) || timeStamp - lastWheel.current < 900) return;
      lastWheel.current = timeStamp;
      step(Math.sign(deltaX));
    },
    // Letting go after a drag shouldn't open the project under the pointer.
    onClickCapture: (event) => {
      if (!justDragged.current) return;
      justDragged.current = false;
      event.preventDefault();
      event.stopPropagation();
    },
  };

  // Pausing settles on the nearest slide.
  const togglePlaying = () => {
    if (moving) step(0);
    else setPlaying(true);
  };

  return { index, position, playing: moving, togglePlaying, step, goTo, stageProps };
}
