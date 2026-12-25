"use client";

import { ProjectCard } from "./project/project.card";
import { BEST_PROJECTS, type ProjectItem } from "./project/project.data";
import { AwardCertificateIcon } from "./project/project.icons";

interface ProjectPageProps {
  isDarkMode: boolean;
  onSelectProject: (project: ProjectItem) => void;
}

export default function BestProjectPage({
  isDarkMode,
  onSelectProject,
}: ProjectPageProps) {
  return (
    <div className="w-full flex flex-col gap-6 relative">
      <div className="space-y-1">
        <h2
          className={`text-xl font-extrabold tracking-tight flex items-center gap-2 ${
            isDarkMode ? "text-white" : "text-[#012970]"
          }`}
        >
          <AwardCertificateIcon /> Best Projects
        </h2>
      </div>

      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {BEST_PROJECTS.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            isDarkMode={isDarkMode}
            onOpenDetail={onSelectProject}
          />
        ))}
      </div>
    </div>
  );
}