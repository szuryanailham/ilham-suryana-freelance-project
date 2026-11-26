import { notFound } from "next/navigation";
import { Metadata } from "next";
import HeroSub from "@/components/SharedComponent/HeroSub";
import { ProjectDetail } from "@/components/portfolio/ProjectDetail";
import { portfolioinfo } from "@/app/api/data";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

// Static export needs every slug known at build time.
// New projects are picked up automatically from `portfolioinfo`.
export function generateStaticParams() {
  return portfolioinfo.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = portfolioinfo.find((item) => item.slug === slug);

  return {
    title: project
      ? `${project.title} | Ilham Suryana`
      : "Project Not Found | Ilham Suryana",
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = portfolioinfo.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const breadcrumbLinks = [
    { href: "/", text: "Home" },
    { href: "/portfolio", text: "Portfolio" },
    { href: `/portfolio/${project.slug}`, text: project.title },
  ];

  return (
    <>
      <HeroSub
        title={project.title}
        description={project.info}
        breadcrumbLinks={breadcrumbLinks}
      />
      <ProjectDetail project={project} />
    </>
  );
}
