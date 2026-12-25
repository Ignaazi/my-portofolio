"use client";

import { useState } from "react";
import HireMePage from "./hire-me";
import BestProjectPage from "./page.project";
import type { ProjectItem } from "./project/project.data";
import { ProjectDetailView } from "./project/project.detail-view";
import SkillsPage from "./skills";

interface HomePageProps {
  isDarkMode: boolean;
}

// Ikon Download Folder Kuning (24x24)
function FolderDownloadIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Tab Atas Folder */}
      <path
        d="M3 6C3 4.89543 3.89543 4 5 4H9.17157C9.70201 4 10.2107 4.21071 10.5858 4.58579L12 6H19C20.1046 6 21 6.89543 21 8V9H3V6Z"
        fill="#EAB308"
      />
      {/* Badan Folder */}
      <rect x="2" y="7" width="20" height="13" rx="2.5" fill="#FACC15" />
      {/* Panah Download Putih */}
      <path
        d="M12 10.5V16M12 16L9.5 13.5M12 16L14.5 13.5"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function HomePage({ isDarkMode }: HomePageProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const niceAdminBorder = isDarkMode ? "border-white/10" : "border-[#e0e9f7]";

  const niceAdminShadow = isDarkMode
    ? "shadow-[0px_20px_40px_rgba(0,0,0,0.45)]"
    : "shadow-[0px_22px_30px_rgba(1,41,112,0.08)]";

  // Jika user klik "Detail", ganti seluruh isi Home dengan halaman detail project
  if (selectedProject) {
    return (
      <ProjectDetailView
        project={selectedProject}
        isDarkMode={isDarkMode}
        onBack={() => setSelectedProject(null)}
      />
    );
  }

  return (
    <div className="w-full flex flex-col gap-10">
      {/* ==================== 1. HERO SECTION CONTAINER ==================== */}
      <section
        className={`w-full rounded-2xl px-6 py-4 md:px-8 md:py-5 relative overflow-hidden border bg-white text-slate-800 bg-cover bg-no-repeat bg-left md:bg-right transition-colors duration-300 ${niceAdminBorder} ${niceAdminShadow}`}
        style={{
          backgroundImage: "url('/assets/there.png')",
        }}
      >
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight flex items-center gap-2 flex-wrap text-[#012970]">
              <span>Let's Work Together.</span>
            </h1>
            <p className="text-xs md:text-sm font-bold flex items-center gap-1.5 text-slate-500">
              Software Engineer
            </p>
          </div>

          {/* Sosial Media Icons */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href="#"
              className="w-8 h-8 rounded-lg bg-[#0077B5] flex items-center justify-center text-white hover:scale-110 transition-transform"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
            <a
              href="#"
              className="w-8 h-8 rounded-lg bg-[#24292E] flex items-center justify-center text-white hover:scale-110 transition-transform"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </a>
            <a
              href="#"
              className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#FFB200] via-[#D52685] to-[#4F5BD5] flex items-center justify-center text-white hover:scale-110 transition-transform"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
            <a
              href="#"
              className="w-8 h-8 rounded-lg bg-black flex items-center justify-center text-white hover:scale-110 transition-transform"
            >
              <svg
                className="w-4 h-4 fill-current"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Teks Hitam & Bold Semua, kecuali Software Engineer & President University jadi Oren */}
        <p className="relative z-10 mt-2.5 text-xs md:text-sm font-bold leading-relaxed max-w-4xl text-slate-800">
          I am a{" "}
          <span className="text-orange-500 font-bold">Software Engineer</span>{" "}
          graduate from{" "}
          <span className="text-orange-500 font-bold">President University</span>{" "}
          with a GPA of 3.77
        </p>
        <p className="relative z-10 mt-0.5 text-xs md:text-sm font-bold leading-relaxed max-w-4xl text-slate-800">
          Enthusiast about technology to creating systems improvement. Pleasure to meet you all!
        </p>

        {/* Tombol Download CV Kotak Ramping (px-3 py-1.5) Ujung Tumpul + Ikon Besar 24x24 */}
        <div className="relative z-10 mt-3.5">
          <a
            href="/assets/cv_muhammad_ignazi.pdf"
            download="CV_Muhammad_Ignazi.pdf"
            className="inline-flex items-center gap-1.5 bg-orange-500 hover:bg-orange-600 active:scale-95 text-white font-extrabold text-xs px-3 py-1.5 rounded-sm shadow-xs transition-all duration-200"
          >
            <FolderDownloadIcon />
            Download CV
          </a>
        </div>
      </section>

      {/* ==================== 2. SKILLS SECTION ==================== */}
      <SkillsPage isDarkMode={isDarkMode} />

      {/* ==================== 3. HIRE ME SECTION ==================== */}
      <HireMePage isDarkMode={isDarkMode} />

      {/* ==================== 4. BEST PROJECT SECTION ==================== */}
      <BestProjectPage
        isDarkMode={isDarkMode}
        onSelectProject={(project) => {
          setSelectedProject(project);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />
    </div>
  );
}