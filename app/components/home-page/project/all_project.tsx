"use client";

import { ProjectCard } from "./project.card";
import { ALL_PROJECTS, type ProjectItem } from "./project.data";
import { AwardCertificateIcon } from "./project.icons";

interface AllProjectProps {
  isDarkMode: boolean;
  onSelectProject: (project: ProjectItem) => void;
}

export default function AllProject({
  isDarkMode,
  onSelectProject,
}: AllProjectProps) {
  return (
    <div className="w-full flex flex-col gap-6 relative">
      <div className="space-y-1">
        <h2
          className={`text-xl font-extrabold tracking-tight flex items-center gap-2 ${
            isDarkMode ? "text-white" : "text-[#012970]"
          }`}
        >
          <AwardCertificateIcon /> All Projects
        </h2>
      </div>

      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ALL_PROJECTS.map((project) => (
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