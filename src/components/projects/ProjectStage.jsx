import clsx from "clsx";
import { grounds } from "../../lib/grounds";
import { Laptop, Phone } from "../ui/Devices";

// A project's website on a laptop with its phone version alongside.
function ProjectStage({ project, sizes, className }) {
  return (
    <div className={clsx("flex items-end justify-center gap-[3%] overflow-hidden px-[5%] py-[6.5%]", grounds[project.ground], className)}>
      <Laptop image={`${project.image}-desktop`} alt={project.desktopAlt} sizes={sizes} className="w-[80%]" />
      <Phone image={`${project.image}-mobile`} alt={project.mobileAlt} className="w-[14%] shrink-0" />
    </div>
  );
}

export default ProjectStage;
