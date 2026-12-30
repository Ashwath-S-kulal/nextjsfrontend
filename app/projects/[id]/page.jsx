import { notFound } from 'next/navigation';
import CustomCursor from '@/components/CustomCursor';
import ProjectModal from '@/components/ProjectModal';
import { portfolio } from '@/data/portfolio';

export function generateStaticParams() {
  return portfolio.projects.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const project = portfolio.projects.find((item) => item.id === id);

  if (!project) {
    return { title: 'Project Not Found' };
  }

  return {
    title: `${project.title} | ${portfolio.name}`,
    description: project.shortDesc,
  };
}

export default async function ProjectPage({ params }) {
  const { id } = await params;
  const project = portfolio.projects.find((item) => item.id === id);

  if (!project) {
    notFound();
  }

  return (
    <main className="relative min-h-screen bg-[#050505] text-text-primary overflow-x-hidden">
      <CustomCursor />
      <ProjectModal project={project} />
    </main>
  );
}
