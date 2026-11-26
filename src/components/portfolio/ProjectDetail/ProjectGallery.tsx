import Image from "next/image";
import { Project } from "@/types/project";
import { LightboxTrigger } from "./ImageLightbox";

interface ProjectGalleryProps {
  project: Project;
}

export const ProjectGallery = ({ project }: ProjectGalleryProps) => {
  if (!project.gallery || project.gallery.length === 0) {
    return null;
  }

  return (
    <div className="pb-10">
      <h3 className="text-black text-2xl font-semibold mt-8 dark:text-white">
        Gallery
      </h3>
      <div className="grid md:grid-cols-2 grid-cols-1 gap-6 mt-6">
        {project.gallery.map((image) => (
          <figure
            key={image.src}
            className="overflow-hidden rounded-md border border-border dark:border-dark_border"
          >
            <LightboxTrigger src={image.src} alt={image.alt}>
              <Image
                src={image.src}
                alt={image.alt}
                width={800}
                height={600}
                style={{ width: "100%", height: "auto" }}
              />
            </LightboxTrigger>
            {image.caption && (
              <figcaption className="p-4 text-sm font-medium text-midnight_text dark:text-white/50">
                {image.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
    </div>
  );
};
