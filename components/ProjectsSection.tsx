'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { PROJECTS } from '@/data/portfolio';
import type { ProjectEntry } from '@/types/portfolio';
import ProjectCard from '@/components/ProjectCard';
import ProjectModal from '@/components/ProjectModal';

interface ProjectsSectionProps {
  onRequestDemo: (projectTitle: string) => void;
}

export default function ProjectsSection({
  onRequestDemo,
}: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(
    null
  );

  const handleRequestDemo = (projectTitle: string) => {
    setSelectedProject(null);
    onRequestDemo(projectTitle);
  };

  return (
    <section
      id="projects"
      className="py-12 lg:py-24 border-b border-outline-variant/30 bg-surface-dim/50"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[1200px] mx-auto px-6 flex flex-col gap-12"
      >
        <div className="flex flex-col gap-2 max-w-2xl">
          <span className="font-mono text-[12px] leading-[16px] tracking-widest uppercase font-medium text-primary">
            Selected Work
          </span>
          <h2 className="font-headline text-[26px] leading-[32px] md:text-[36px] md:leading-[44px] tracking-[-0.7px] font-bold text-on-surface text-balance">
            Featured Projects
          </h2>
          <p className="font-body text-[15px] leading-[24px] text-on-surface-variant">
            Selected projects are showcased below. <span className='text-red-700'>Client ERP platforms and
            enterprise integrations are confidential and cannot be publicly
            displayed</span>, while personal projects are available to explore.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {PROJECTS.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelectProject={setSelectedProject}
            />
          ))}
        </div>
      </motion.div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestDemo={handleRequestDemo}
      />
    </section>
  );
}
