import clsx from "clsx";
import Arrow from "./Arrow";

const variants = {
  black: "border-black bg-black text-white hover:text-yellow",
  yellow: "border-yellow bg-yellow text-black hover:border-cream hover:bg-cream",
  light: "border-cream text-cream hover:bg-cream hover:text-black",
  outline: "border-black text-black hover:bg-black hover:text-yellow",
};

// `arrow` is "forward" for links within the site and "external" for links out.
function Button({ as: Tag = "button", variant = "black", arrow, className, children, ...props }) {
  return (
    <Tag
      className={clsx(
        "group/button inline-flex min-h-[3.5rem] items-center justify-center gap-3 border-2 px-7 py-3 text-base font-semibold transition-colors duration-300 ease-premium active:translate-y-px",
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
      {arrow && (
        <span
          className={clsx(
            "transition-transform duration-300 ease-premium group-hover/button:translate-x-1",
            arrow === "external" && "group-hover/button:-translate-y-1",
          )}
        >
          <Arrow external={arrow === "external"} />
        </span>
      )}
    </Tag>
  );
}

export default Button;
