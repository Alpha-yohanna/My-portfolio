import clsx from "clsx";

// The AY mark stands on two fine lines, with the name set beside it.
function Logo({ inverted = false }) {
  return (
    <span className="flex items-center gap-3">
      <span aria-hidden="true" className="w-10 shrink-0">
        <span
          className={clsx(
            "grid h-8 place-items-center text-[0.9375rem] font-extrabold tracking-[-0.06em]",
            inverted ? "bg-yellow text-black" : "bg-black text-yellow",
          )}
        >
          AY
        </span>
        <span className="mt-[3px] block h-[3px] bg-current" />
        <span className="mt-[3px] block h-px bg-current" />
      </span>
      <span className="leading-none">
        <span className="block text-lg font-extrabold leading-none tracking-[-0.03em]">Alpha Yohanna</span>
        <span className="mt-1.5 block text-[0.8125rem] font-medium leading-none">Web &amp; mobile developer</span>
      </span>
    </span>
  );
}

export default Logo;
