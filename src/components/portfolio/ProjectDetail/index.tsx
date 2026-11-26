import { Project, ProjectImage } from "@/types/project";
import { ImageLightboxProvider } from "./ImageLightbox";
import { ProjectOverview } from "./ProjectOverview";
import { ProjectTechStack } from "./ProjectTechStack";
import { ProjectListSection } from "./ProjectListSection";
import { ProjectGallery } from "./ProjectGallery";
import { ProjectLinks } from "./ProjectLinks";
import { ProjectDemoAccess } from "./ProjectDemoAccess";

interface ProjectDetailProps {
  project: Project;
}

// Template for a single project detail page.
// To add a new project, do NOT copy this file — add a new entry to
// `portfolioinfo` in src/app/api/data.tsx instead. This component renders
// whichever project matches the current /portfolio/[slug] route.
// Everything renders in one section, in this order: Overview → Tech Stack →
// Challenge → Technical Contribution → Results → Gallery → Demo Access → Links.
// Empty parts are hidden automatically.
// Hero image first, then the gallery; the hero is often repeated in the
// gallery, so duplicates (by src) are dropped to avoid showing it twice.
const getLightboxImages = (project: Project): ProjectImage[] => {
  const hero: ProjectImage = { src: project.image, alt: project.alt };
  const gallery = project.gallery ?? [];
  const galleryHero = gallery.find((image) => image.src === hero.src);
  const rest = gallery.filter((image) => image.src !== hero.src);

  return [galleryHero ?? hero, ...rest];
};

export const ProjectDetail = ({ project }: ProjectDetailProps) => {
  return (
    <section className="dark:bg-darklight pt-2">
      <ImageLightboxProvider images={getLightboxImages(project)}>
        <div className="container mx-auto max-w-4xl p-6 lg:mt-16 mt-16 pt-10!">
          <ProjectOverview project={project} />
          <ProjectTechStack project={project} />
          <ProjectListSection
            title="Challenge"
            icon="mdi:alert-circle-outline"
            items={project.challenges}
          />
          <ProjectListSection
            title="Technical Contribution"
            icon="mdi:check-circle"
            items={project.contributions}
          />
          <ProjectListSection
            title="Results"
            icon="mdi:trophy-outline"
            items={project.results}
          />
          <ProjectGallery project={project} />
          <ProjectDemoAccess project={project} />
          <ProjectLinks project={project} />
        </div>
      </ImageLightboxProvider>
    </section>
  );
};
