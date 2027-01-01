import clsx from "clsx";

// Small pieces of interface, pinned at angles. They shift when the card is
// hovered. Decorative only, so nothing here is read out.
const piece = "absolute transition-transform duration-700 ease-premium";
const line = "block h-1.5 bg-black/15";

function Icon({ path, filled = false, className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke={filled ? "none" : "currentColor"}
      strokeWidth="2"
      className={className}
    >
      <path d={path} />
    </svg>
  );
}

function ProfileArt() {
  return (
    <>
      <div className={clsx(piece, "left-[17%] top-[13%] w-[50%] -rotate-3 bg-cream p-[5%] shadow-xl group-hover:-rotate-1")}>
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-black text-yellow">
            <Icon path="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0" className="h-6 w-6" />
          </span>
          <span className="flex-1 space-y-2">
            <span className="block h-2 w-3/4 bg-black" />
            <span className={clsx(line, "w-1/2")} />
          </span>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-1.5">
          <span className="aspect-square bg-sand" />
          <span className="aspect-square bg-yellow" />
          <span className="aspect-square bg-black" />
        </div>
        <span className="mt-4 block bg-black py-2 text-center text-xs font-semibold text-yellow">Book me</span>
      </div>
      <span className={clsx(piece, "right-[14%] top-[16%] grid h-16 w-16 rotate-6 place-items-center bg-black text-yellow shadow-xl group-hover:-translate-y-2 group-hover:rotate-12")}>
        <Icon filled path="M8 5v14l11-7z" className="h-8 w-8" />
      </span>
      <span className={clsx(piece, "bottom-[15%] right-[18%] grid h-14 w-14 -rotate-6 place-items-center bg-cream shadow-xl group-hover:translate-y-1.5 group-hover:-rotate-12")}>
        <Icon filled path="M12 20s-8-5-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15 12 20 12 20z" className="h-7 w-7" />
      </span>
    </>
  );
}

function StoreArt() {
  const bag = "M5 8h14l1 13H4zM8 8a4 4 0 0 1 8 0";
  return (
    <>
      <div className={clsx(piece, "left-[13%] top-[15%] w-[36%] -rotate-3 bg-cream p-[3%] text-black shadow-xl group-hover:-translate-y-1.5 group-hover:-rotate-6")}>
        <span className="grid aspect-square place-items-center bg-yellow">
          <Icon path="M8 4L3 7l2 4 2-1v10h10V10l2 1 2-4-5-3a4 4 0 0 1-8 0z" className="h-1/2 w-1/2" />
        </span>
        <span className={clsx(line, "mt-3 w-4/5")} />
        <span className="mt-2 block h-2 w-2/5 bg-black" />
      </div>
      <div className={clsx(piece, "right-[13%] top-[23%] w-[36%] rotate-3 bg-cream p-[3%] text-black shadow-xl group-hover:translate-y-1 group-hover:rotate-6")}>
        <span className="grid aspect-square place-items-center bg-sand">
          <Icon path="M3 17v-3c3 0 5-2 6-6l3 2c2 3 5 4 9 4v3zM3 17v2h18v-2" className="h-1/2 w-1/2" />
        </span>
        <span className={clsx(line, "mt-3 w-3/5")} />
        <span className="mt-2 block h-2 w-2/5 bg-black" />
      </div>
      <span className={clsx(piece, "bottom-[11%] left-[30%] flex -rotate-2 items-center gap-2 bg-yellow px-4 py-3 text-sm font-bold text-black shadow-xl group-hover:scale-105 group-hover:rotate-0")}>
        <Icon path={bag} className="h-5 w-5" />
        Add to bag
      </span>
    </>
  );
}

function BookingArt() {
  return (
    <>
      <div className={clsx(piece, "left-[15%] top-[13%] w-[54%] rotate-2 bg-cream p-[5%] shadow-xl group-hover:rotate-0")}>
        <div className="flex items-center justify-between">
          <span className="block h-2 w-2/5 bg-black" />
          <Icon path="M4 6h16v14H4zM4 10h16M8 3v5M16 3v5" className="h-5 w-5" />
        </div>
        <div className="mt-4 grid grid-cols-5 gap-1.5">
          {Array.from({ length: 20 }, (_, day) => (
            <span
              key={day}
              className={clsx("aspect-square", day === 8 ? "bg-black" : [3, 11, 17].includes(day) ? "bg-yellow" : "bg-sand")}
            />
          ))}
        </div>
      </div>
      <span className={clsx(piece, "right-[11%] top-[24%] grid h-14 w-14 rotate-6 place-items-center bg-black text-yellow shadow-xl group-hover:-translate-y-2 group-hover:rotate-12")}>
        <Icon path="M5 12.5l4.5 4.5L19 7.5" className="h-8 w-8" />
      </span>
      <span className={clsx(piece, "bottom-[12%] right-[13%] -rotate-3 bg-yellow px-4 py-3 text-sm font-bold shadow-xl group-hover:scale-105 group-hover:rotate-0")}>
        Booking confirmed
      </span>
    </>
  );
}

const pictures = { profile: ProfileArt, store: StoreArt, booking: BookingArt };

function AudienceArt({ name, className }) {
  const Picture = pictures[name];
  return (
    <div aria-hidden="true" className={clsx("overflow-hidden", className)}>
      <div className="relative mx-auto h-72 w-full max-w-[26rem]">
        <Picture />
      </div>
    </div>
  );
}

export default AudienceArt;
