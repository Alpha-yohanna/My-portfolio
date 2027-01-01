import { useRef } from "react";
import clsx from "clsx";
import { useInView } from "framer-motion";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useTypedWords } from "../../hooks/useTypedWords";

const sentence = "I build websites and mobile apps for businesses, brands and celebrities.";
const opening = "I build websites and mobile apps for".split(" ");
const clients = ["businesses.", "brands.", "celebrities."];

// The opening arrives word by word, then the people it is for are typed in turn.
// Screen readers and search engines get the whole sentence, and so does anyone
// who has asked their device for less movement.
function HeroHeadline({ className }) {
  const reducedMotion = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref);
  const { text, resting } = useTypedWords(clients, { running: inView && !reducedMotion, delay: 1100 });

  if (reducedMotion) return <h1 className={className}>{sentence}</h1>;

  return (
    <h1 ref={ref} className={className}>
      <span className="sr-only">{sentence}</span>
      <span aria-hidden="true">
        {opening.map((word, index) => (
          <span key={word}>
            <span className="hero-word" style={{ "--i": index }}>{word}</span>{" "}
          </span>
        ))}
        {/* On a line of its own, so nothing around it moves as it changes. */}
        <span className="hero-word mt-[0.2em] !flex w-fit items-center bg-white px-[0.16em] pb-[0.13em] pt-[0.05em]" style={{ "--i": opening.length }}>
          <span className="whitespace-pre">{text || "\u200b"}</span>
          <span className={clsx("ml-[0.06em] h-[0.82em] w-[0.06em] translate-y-[0.05em] bg-black", resting && "hero-caret")} />
        </span>
      </span>
    </h1>
  );
}

export default HeroHeadline;
