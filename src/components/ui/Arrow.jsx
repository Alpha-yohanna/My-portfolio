function Arrow({ external = false, className = "h-[1em] w-[1em]" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d={external ? "M6 18 18 6M8 6h10v10" : "M4 12h16M13 5l7 7-7 7"} />
    </svg>
  );
}

export default Arrow;
