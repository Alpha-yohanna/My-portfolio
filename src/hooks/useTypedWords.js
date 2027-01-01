import { useEffect, useState } from "react";

const TYPE = 75;
const ERASE = 38;
const HOLD = 1900;
const GAP = 350;

// Types each word, holds it, rubs it out and moves on to the next, for as long
// as `running` is true. Returns the letters to show right now.
export function useTypedWords(words, { running = true, delay = 0 } = {}) {
  const [state, setState] = useState({ word: 0, length: 0, erasing: false, started: false });

  useEffect(() => {
    if (!running) return undefined;
    const { word, length, erasing, started } = state;
    const full = words[word].length;

    let wait = erasing ? ERASE : TYPE;
    let next = { ...state, started: true, length: length + (erasing ? -1 : 1) };
    if (!started) wait = delay;
    else if (!erasing && length === full) {
      wait = HOLD;
      next = { ...state, erasing: true };
    } else if (erasing && length === 0) {
      wait = GAP;
      next = { ...state, word: (word + 1) % words.length, erasing: false };
    }

    const timer = setTimeout(() => setState(next), wait);
    return () => clearTimeout(timer);
  }, [state, running, words, delay]);

  const { word, length, erasing } = state;
  return { text: words[word].slice(0, length), resting: !erasing && length === words[word].length };
}
