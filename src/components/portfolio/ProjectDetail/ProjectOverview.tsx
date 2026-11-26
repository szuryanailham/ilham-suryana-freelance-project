import Image from "next/image";
import { Project } from "@/types/project";
import { LightboxTrigger } from "./ImageLightbox";

interface ProjectOverviewProps {
  project: Project;
}

export const ProjectOverview = ({ project }: ProjectOverviewProps) => {
  return (
    <div>
      <div className="relative w-full overflow-hidden rounded-md border border-border dark:border-dark_border">
        <LightboxTrigger src={project.image} alt={project.alt}>
          <Image
            src={project.image}
            alt={project.alt}
            width={1200}
            height={800}
            style={{ width: "100%", height: "auto" }}
          />
        </LightboxTrigger>
      </div>

      <div className="flex flex-wrap gap-6 p-6 mt-6 rounded-md border border-border dark:border-dark_border">
        <div>
          <p className="text-base font-medium text-midnight_text dark:text-white/50">
            Role
          </p>
          <p className="text-lg font-semibold dark:text-white">
            {project.role}
          </p>
        </div>
        <div>
          <p className="text-base font-medium text-midnight_text dark:text-white/50">
            Duration / Team
          </p>
          <p className="text-lg font-semibold dark:text-white">
            {project.duration}
          </p>
        </div>
      </div>

      <h3 className="text-black text-2xl font-semibold mt-8 dark:text-white">
        Overview
      </h3>
      <div className="p-6 rounded-md border mt-6 border-border dark:border-dark_border flex flex-col gap-4">
        {project.overview.map((paragraph, index) => (
          <p
            key={index}
            className="text-base font-medium text-midnight_text dark:text-white/50"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );
};
