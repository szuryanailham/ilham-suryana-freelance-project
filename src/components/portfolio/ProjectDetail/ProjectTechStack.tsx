import { Icon } from "@iconify/react/dist/iconify.js";
import { Project } from "@/types/project";

interface ProjectTechStackProps {
  project: Project;
}

export const ProjectTechStack = ({ project }: ProjectTechStackProps) => {
  if (project.techStack.length === 0) {
    return null;
  }

  return (
    <div className="pb-10">
      <h3 className="text-black text-2xl font-semibold mt-8 dark:text-white">
        Tech Stack
      </h3>
      <div className="w-full flex justify-between gap-0 lg:flex-nowrap flex-wrap p-6 rounded-md border mt-6 border-border dark:border-dark_border">
        {project.techStack.map((item) => (
          <div
            key={item.name}
            className="lg:w-1/5 md:w-1/3 w-1/2 text-center py-4 lg:py-0 lg:border-b-0 border-b lg:border-e lg:last:border-e-0 last:border-b-0 border-border dark:border-dark_border"
          >
            <Icon icon={item.icon} className="mx-auto text-4xl" />
            <p className="text-base font-medium text-midnight_text dark:text-white/50 mt-3.5">
              {item.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
