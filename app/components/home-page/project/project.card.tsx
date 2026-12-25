"use client";

import type { ProjectItem } from "./project.data";
import { GoldTrophyStarIcon } from "./project.icons";

interface ProjectCardProps {
  project: ProjectItem;
  isDarkMode: boolean;
  onOpenDetail: (project: ProjectItem) => void;
}

export function ProjectCard({
  project,
  isDarkMode,
  onOpenDetail,
}: ProjectCardProps) {
  const niceAdminBorder = isDarkMode ? "border-white/10" : "border-[#e0e9f7]";
  const niceAdminShadow = isDarkMode
    ? "shadow-[0px_20px_40px_rgba(0,0,0,0.45)] bg-[#111c30]"
    : "shadow-[0px_22px_30px_rgba(1,41,112,0.08)] bg-white";

  return (
    <div
      className={`w-full rounded-xl overflow-hidden border flex flex-col pb-8 transition-all duration-300 ${niceAdminBorder} ${niceAdminShadow}`}
    >
      {/* Area Gambar Full */}
      <div className="w-full overflow-hidden relative border-b border-black/5 bg-slate-50 dark:bg-slate-900/40">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-auto object-cover block"
          loading="lazy"
        />
      </div>

      {/* Bagian Konten Bawah */}
      <div className="px-5 pt-6 flex flex-col flex-1 justify-between gap-6">
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-2">
            <h3
              className={`text-base font-extrabold tracking-tight line-clamp-1 ${
                isDarkMode ? "text-white" : "text-slate-800"
              }`}
            >
              {project.title}
            </h3>

            {/* Badge Best dengan Ikon Gold Trophy */}
            {project.isBest && (
              <div
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold tracking-wide shrink-0 ${
                  isDarkMode
                    ? "bg-white/5 text-amber-400 border border-white/10"
                    : "bg-white text-[#012970] border border-[#e0e9f7] shadow-xs"
                }`}
              >
                <GoldTrophyStarIcon /> Best
              </div>
            )}
          </div>

          {/* Deskripsi Ringkas (3 baris) */}
          <p
            className={`text-xs leading-relaxed line-clamp-3 ${
              isDarkMode ? "text-slate-300" : "text-slate-500"
            }`}
          >
            {project.description}
          </p>
        </div>

        {/* Bagian Footer Bahasa & Tombol Aksi */}
        <div className="space-y-5 pt-1">
          <div className="flex flex-wrap gap-2">
            {project.techIcons.map((iconUrl, idx) => (
              <div
                key={idx}
                className={`w-9 h-9 rounded-lg border flex items-center justify-center p-1.5 shadow-xs ${
                  isDarkMode
                    ? "bg-white/5 border-white/5"
                    : "bg-[#f8fafc] border-[#e2e8f0]"
                }`}
              >
                <img
                  src={iconUrl}
                  alt="tech icon"
                  className="w-full h-full object-contain"
                />
              </div>
            ))}
          </div>

          {/* Tombol Aksi */}
          <div className="pt-1 flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpenDetail(project)}
              className="inline-flex items-center justify-center bg-white hover:bg-orange-50 text-orange-500 border border-orange-500 font-extrabold text-xs px-5 py-2 rounded shadow-sm transition-all duration-200 active:scale-95 cursor-pointer"
            >
              Detail
            </button>

            {project.previewLink && (
              <a
                href={project.previewLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs px-5 py-2 rounded shadow-md transition-all duration-200 active:scale-95"
              >
                Preview
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}