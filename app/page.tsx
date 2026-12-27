"use client";

import { useState } from "react";
import AboutPage from "./components/about-page/about";
import About2Page from "./components/about-page/about2";
import BlogPage from "./components/blog-page/blog";
import Contact from "./components/contact-page/contact";
import HomePage from "./components/home-page/page";
import AllProject from "./components/home-page/project/all_project";
import type { ProjectItem } from "./components/home-page/project/project.data";
import { ProjectDetailView } from "./components/home-page/project/project.detail-view";
import Footer from "./footer";
import Navbar from "./navbar";
import Sidebar from "./sidebar";

// Ikon SVG Bawaan untuk Tombol Kembali ke Home
function HomeButtonIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="w-4 h-4 shrink-0"
    >
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V19a1 1 0 0 0 1 1h4v-5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5h4a1 1 0 0 0 1-1V9.5" />
    </svg>
  );
}

export default function Home() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState("Home");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  // State sinkronisasi layout
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Helper ganti tab dari Sidebar (otomatis tutup detail project jika sedang terbuka)
  const handleSetActiveTab = (tab: string) => {
    setActiveTab(tab);
    setSelectedProject(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Helper buka detail project (dari Home maupun All Projects)
  const handleSelectProject = (project: ProjectItem) => {
    setSelectedProject(project);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      className={`min-h-screen flex flex-col transition-colors duration-300 ${
        isDarkMode ? "bg-[#0b1425] text-[#a6b5cc]" : "bg-[#f6f9ff] text-[#012970]"
      }`}
      style={{ fontFamily: "var(--font-nunito), sans-serif" }}
    >
      {/* 1. TOP NAVBAR */}
      <Navbar
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        isSidebarCollapsed={isSidebarCollapsed}
        setIsSidebarCollapsed={setIsSidebarCollapsed}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      {/* 2. LEFT SIDEBAR */}
      <Sidebar
        isDarkMode={isDarkMode}
        activeTab={activeTab}
        setActiveTab={handleSetActiveTab}
        isSidebarCollapsed={isSidebarCollapsed}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      {/* MAIN CONTAINER WORKSPACE */}
      <div
        className={`transition-all duration-300 pt-16 flex flex-col flex-1 ${
          isSidebarCollapsed ? "md:pl-20" : "md:pl-64"
        }`}
      >
        {/* Konten Utama Workspace */}
        <main className="w-full flex-1 flex flex-col p-6 md:p-8">
          <div className="max-w-[1600px] mx-auto w-full flex-1 flex flex-col gap-6">
            {/* ==================== KONDISIONAL RENDER UTAMA ==================== */}
            {selectedProject ? (
              <ProjectDetailView
                project={selectedProject}
                isDarkMode={isDarkMode}
                onBack={() => setSelectedProject(null)}
              />
            ) : activeTab === "Home" ? (
              <HomePage isDarkMode={isDarkMode} />
            ) : activeTab === "About" ? (
              <div className="flex flex-col gap-6">
                <AboutPage isDarkMode={isDarkMode} />
                <About2Page isDarkMode={isDarkMode} />
              </div>
            ) : activeTab === "Project" ? (
              <AllProject
                isDarkMode={isDarkMode}
                onSelectProject={handleSelectProject}
              />
            ) : activeTab === "Blog" ? (
              <BlogPage isDarkMode={isDarkMode} />
            ) : activeTab === "Contact" ? (
              <Contact
                isDarkMode={isDarkMode}
                onBack={() => handleSetActiveTab("Home")}
              />
            ) : (
              /* Menyatu langsung dengan background tanpa kotak/grid/border */
              <div className="w-full min-h-[420px] flex-1 flex flex-col justify-center items-center text-center gap-3 px-2 sm:px-4 py-8 md:py-10">
                {/* Gambar Ilustrasi Under Development - Besar & Responsif */}
                <img
                  src="/assets/under-development.png"
                  alt="Sorry, Under Development - AJITECH"
                  className={`w-[92%] max-w-[360px] sm:max-w-[460px] md:max-w-[540px] lg:max-w-[620px] h-auto object-contain select-none ${
                    isDarkMode ? "rounded-2xl" : "mix-blend-multiply"
                  }`}
                />

                {/* Judul Utama */}
                <h2
                  className={`text-2xl md:text-3xl font-extrabold tracking-tight ${
                    isDarkMode ? "text-white" : "text-[#012970]"
                  }`}
                >
                  Sorry, Under Development
                </h2>

                {/* Keterangan */}
                <p
                  className={`text-sm md:text-base max-w-md leading-relaxed ${
                    isDarkMode ? "text-slate-400" : "text-slate-600"
                  }`}
                >
                  Mohon maaf, halaman{" "}
                  <span className="font-bold text-orange-500">{activeTab}</span>{" "}
                  di <span className="font-bold">AJITECH</span> masih dalam tahap
                  pengembangan dan akan segera hadir.
                </p>

                {/* Tombol Kembali ke Home */}
                <button
                  type="button"
                  onClick={() => handleSetActiveTab("Home")}
                  className="mt-2 inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-sm px-5 py-2.5 rounded-lg shadow-sm transition-all duration-200 active:scale-95 cursor-pointer"
                >
                  <HomeButtonIcon />
                  Kembali ke Home
                </button>
              </div>
            )}
          </div>
        </main>

        {/* 3. BOTTOM FOOTER */}
        <Footer isDarkMode={isDarkMode} />
      </div>
    </div>
  );
}