import { Icon } from "@iconify/react/dist/iconify.js";
import { Project } from "@/types/project";

interface ProjectLinksProps {
  project: Project;
}

export const ProjectLinks = ({ project }: ProjectLinksProps) => {
  if (!project.links || project.links.length === 0) {
    return null;
  }

  return (
    <div className="pb-10">
      <h3 className="text-black text-2xl font-semibold mt-8 dark:text-white">
        Links
      </h3>
      <div className="flex flex-wrap gap-4 p-6 rounded-md border mt-6 border-border dark:border-dark_border">
        {project.links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-primary text-white font-medium hover:bg-primary/90 transition-all duration-300"
          >
            {link.label}
            <Icon icon="mdi:arrow-top-right" className="text-lg" />
          </a>
        ))}
      </div>
    </div>
  );
};
