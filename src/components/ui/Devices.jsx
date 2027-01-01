import clsx from "clsx";

const source = (name, width) => `/images/projects/${name}-${width}.webp`;

// Screenshots keep their own proportions, so nothing is cropped or stretched.
export function Laptop({ image, alt, sizes, eager = false, className }) {
  return (
    <div className={clsx("drop-shadow-[0_28px_32px_rgba(0,0,0,0.28)]", className)}>
      <div className="mx-[5%] rounded-t-[2.2%/3.4%] bg-coal p-[1.5%] ring-1 ring-white/25">
        <img
          src={source(image, 960)}
          srcSet={`${source(image, 960)} 960w, ${source(image, 1920)} 1920w`}
          sizes={sizes}
          width="1440"
          height="900"
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          draggable="false"
          alt={alt}
          className="block h-auto w-full bg-white"
        />
      </div>
      <div aria-hidden="true" className="relative aspect-[70/1] rounded-b-full bg-[#3a3a3a]">
        <span className="absolute inset-x-[43%] top-0 h-1/2 rounded-b-full bg-black/60" />
      </div>
    </div>
  );
}

export function Phone({ image, alt, className }) {
  return (
    <div className={clsx("rounded-[11%/5.2%] bg-coal p-[1.6%] shadow-[0_24px_40px_-12px_rgba(0,0,0,0.45)] ring-1 ring-white/25", className)}>
      <img
        src={source(image, 480)}
        width="390"
        height="844"
        loading="lazy"
        decoding="async"
        draggable="false"
        alt={alt}
        className="block h-auto w-full rounded-[10%/4.7%] bg-white"
      />
    </div>
  );
}
