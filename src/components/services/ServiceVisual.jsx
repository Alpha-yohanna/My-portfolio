import clsx from "clsx";
import { grounds } from "../../lib/grounds";
import { Laptop, Phone } from "../ui/Devices";

const sizes = "(min-width: 1024px) 46vw, 90vw";

function ServiceVisual({ service, className }) {
  const { visual, screens, ground } = service;
  const [first, second, third] = screens;

  return (
    <div className={clsx("grid place-items-center overflow-hidden p-[7%]", grounds[ground], className)}>
      {visual === "laptop" && <Laptop {...first} sizes={sizes} className="w-full" />}

      {visual === "pair" && (
        <div className="flex w-full items-end gap-[3%]">
          <Laptop {...first} sizes={sizes} className="w-[78%]" />
          <Phone {...second} className="w-[19%]" />
        </div>
      )}

      {visual === "phones" && (
        <div className="flex w-full items-center justify-center gap-[5%]">
          <Phone {...first} className="w-[25%]" />
          <Phone {...second} className="w-[31%]" />
          <Phone {...third} className="w-[25%]" />
        </div>
      )}
    </div>
  );
}

export default ServiceVisual;
