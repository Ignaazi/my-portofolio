"use client";

import { Star, X } from "lucide-react";
import { useState } from "react";

interface ProjectPageProps {
  isDarkMode: boolean;
}

// Ikon Award Certificate with Ribbon (Warna asli SVG & ukuran 40x40)
function AwardCertificateIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="icon w-10 h-10 shrink-0"
      style={{
        verticalAlign: "middle",
        fill: "currentcolor",
        overflowX: "hidden",
        overflowY: "hidden",
      }}
      version="1.1"
      viewBox="0 0 1024 1024"
      width="40"
      height="40"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M512 832l-85.333333 170.666667-42.666667-85.333334-85.333333 42.666667 81.493333-183.253333a59.434667 59.434667 0 0 0 7.466667 8.96 85.333333 85.333333 0 0 0 67.626666 24.32A85.077333 85.077333 0 0 0 512 832zM643.84 776.746667L725.333333 960l-85.333333-42.666667-42.666667 85.333334-85.333333-170.666667a85.077333 85.077333 0 0 0 56.746667-21.973333 85.333333 85.333333 0 0 0 67.626666-24.32 59.434667 59.434667 0 0 0 7.466667-8.96z"
        fill="#FFAB6F"
      />
      <path
        d="M512 661.333333m-85.333333 0a85.333333 85.333333 0 1 0 170.666666 0 85.333333 85.333333 0 1 0-170.666666 0Z"
        fill="#A86BFF"
      />
      <path
        d="M670.933333 618.666667a83.434667 83.434667 0 0 1 0 85.333333 84.970667 84.970667 0 0 1-10.24 14.08 84.352 84.352 0 0 1-16.853333 58.666667 59.434667 59.434667 0 0 1-7.466667 8.96 85.333333 85.333333 0 0 1-67.626666 24.32 84.266667 84.266667 0 0 1-113.493334 0 85.333333 85.333333 0 0 1-67.626666-24.32 59.434667 59.434667 0 0 1-7.466667-8.96 84.352 84.352 0 0 1-16.853333-58.666667 84.970667 84.970667 0 0 1-10.24-14.08 83.434667 83.434667 0 0 1 0-85.333333 84.970667 84.970667 0 0 1 10.24-14.08 84.330667 84.330667 0 0 1 91.946666-91.946667 84.266667 84.266667 0 0 1 113.493334 0 84.330667 84.330667 0 0 1 91.946666 91.946667 84.970667 84.970667 0 0 1 10.24 14.08zM597.333333 661.333333a85.333333 85.333333 0 1 0-85.333333 85.333334 85.333333 85.333333 0 0 0 85.333333-85.333334z"
        fill="#FFF86A"
      />
      <path
        d="M512 298.666667m-42.666667 0a42.666667 42.666667 0 1 0 85.333334 0 42.666667 42.666667 0 1 0-85.333334 0Z"
        fill="#6D5DFF"
      />
      <path
        d="M917.333333 192v341.333333a85.333333 85.333333 0 0 0-85.333333 85.333334h-161.066667a84.970667 84.970667 0 0 0-10.24-14.08 84.330667 84.330667 0 0 0-91.946666-91.946667 84.266667 84.266667 0 0 0-113.493334 0 84.330667 84.330667 0 0 0-91.946666 91.946667 84.970667 84.970667 0 0 0-10.24 14.08H192a85.333333 85.333333 0 0 0-85.333333-85.333334V192a85.333333 85.333333 0 0 0 85.333333-85.333333h640a85.333333 85.333333 0 0 0 85.333333 85.333333z m-362.666666 106.666667a42.666667 42.666667 0 1 0-42.666667 42.666666 42.794667 42.794667 0 0 0 42.666667-42.666666z"
        fill="#FFFFFF"
      />
      <path
        d="M1002.666667 21.333333v682.666667H670.933333a83.434667 83.434667 0 0 0 0-85.333333H832a85.333333 85.333333 0 0 1 85.333333-85.333334V192a85.333333 85.333333 0 0 1-85.333333-85.333333H192a85.333333 85.333333 0 0 1-85.333333 85.333333v341.333333a85.333333 85.333333 0 0 1 85.333333 85.333334h161.066667a83.434667 83.434667 0 0 0 0 85.333333H21.333333V21.333333z"
        fill="#AF77FF"
      />
      <path
        d="M535.280045 646.475406a24.490667 17.6 45 1 0 24.890159-24.890158 24.490667 17.6 45 1 0-24.890159 24.890158Z"
        fill="#EAF6FF"
      />
      <path
        d="M472.039958 672.266657a12.245333 8.810667 45 1 0 12.460164-12.460164 12.245333 8.810667 45 1 0-12.460164 12.460164Z"
        fill="#EAF6FF"
      />
      <path
        d="M514.854886 288.240592a12.245333 8.810667 45 1 0 12.460164-12.460164 12.245333 8.810667 45 1 0-12.460164 12.460164Z"
        fill="#EAF6FF"
      />
      <path
        d="M512 704a85.098667 85.098667 0 0 1-82.325333-64 85.333333 85.333333 0 1 0 164.650666 0A85.098667 85.098667 0 0 1 512 704z"
        fill="#8F62FE"
      />
      <path
        d="M512 554.666667a106.666667 106.666667 0 1 0 106.666667 106.666666 106.666667 106.666667 0 0 0-106.666667-106.666666z m0 192a85.333333 85.333333 0 1 1 85.333333-85.333334 85.333333 85.333333 0 0 1-85.333333 85.333334z"
        fill="#FFAB6F"
      />
      <path
        d="M618.666667 213.333333h170.666666v42.666667h-170.666666zM618.666667 298.666667h170.666666v42.666666h-170.666666zM234.666667 213.333333h170.666666v42.666667h-170.666666zM234.666667 298.666667h170.666666v42.666666h-170.666666zM234.666667 384h554.666666v42.666667H234.666667z"
        fill="#656DA5"
      />
      <path
        d="M512 234.666667a64 64 0 1 0 64 64 64 64 0 0 0-64-64z m0 106.666666a42.666667 42.666667 0 1 1 42.666667-42.666666 42.794667 42.794667 0 0 1-42.666667 42.666666z"
        fill="#4CE1F9"
      />
      <path
        d="M917.333333 170.666667a64 64 0 0 1-64-64 21.333333 21.333333 0 0 0-21.333333-21.333334H192a21.333333 21.333333 0 0 0-21.333333 21.333334 64 64 0 0 1-64 64 21.333333 21.333333 0 0 0-21.333334 21.333333v341.333333a21.333333 21.333333 0 0 0 21.333334 21.333334 64 64 0 0 1 64 64 21.333333 21.333333 0 0 0 21.333333 21.333333h152.149333a83.477333 83.477333 0 0 1 8.917334-21.333333H192a85.333333 85.333333 0 0 0-85.333333-85.333334V192a85.333333 85.333333 0 0 0 85.333333-85.333333h640a85.333333 85.333333 0 0 0 85.333333 85.333333v341.333333a85.333333 85.333333 0 0 0-85.333333 85.333334h-161.066667a83.477333 83.477333 0 0 1 8.917334 21.333333H832a21.333333 21.333333 0 0 0 21.333333-21.333333 64 64 0 0 1 64-64 21.333333 21.333333 0 0 0 21.333334-21.333334V192a21.333333 21.333333 0 0 0-21.333334-21.333333z"
        fill="#8F62FE"
      />
      <path
        d="M21.333333 21.333333v682.666667h331.733334a83.477333 83.477333 0 0 1-8.917334-21.333333H42.666667V42.666667h938.666666v640H679.850667a83.477333 83.477333 0 0 1-8.917334 21.333333H1002.666667V21.333333z"
        fill="#A166F5"
      />
      <path
        d="M418.709333 847.914667L384 917.333333l42.666667 85.333334 65.365333-130.709334a86.805333 86.805333 0 0 1-36.778667-19.2 88.64 88.64 0 0 1-36.544-4.842666zM568.746667 852.693333a86.805333 86.805333 0 0 1-36.778667 19.2L597.333333 1002.666667l42.666667-85.333334-34.709333-69.418666a88.64 88.64 0 0 1-36.544 4.778666z"
        fill="#FF8F75"
      />
      <path
        d="M455.253333 810.026667a89.6 89.6 0 0 1-17.408-0.362667l-19.2 38.250667a88.64 88.64 0 0 0 36.544 4.778666 86.805333 86.805333 0 0 0 36.778667 19.2L512 832a85.077333 85.077333 0 0 1-56.746667-21.973333z"
        fill="#FF767A"
      />
      <path
        d="M387.626667 828.373333a83.008 83.008 0 0 0 31.082666 19.541334l19.2-38.250667a83.989333 83.989333 0 0 1-50.282666-23.957333 59.434667 59.434667 0 0 1-7.466667-8.96l-10.517333 23.68a81.472 81.472 0 0 0 10.517333 18.986666 59.434667 59.434667 0 0 0 7.466667 8.96z"
        fill="#FF8F75"
      />
      <path
        d="M605.290667 847.914667l-19.2-38.250667a89.6 89.6 0 0 1-17.408 0.362667A85.077333 85.077333 0 0 1 512 832l19.968 39.957333a86.805333 86.805333 0 0 0 36.778667-19.2 88.64 88.64 0 0 0 36.544-4.842666z"
        fill="#FF767A"
      />
      <path
        d="M636.373333 785.706667a83.989333 83.989333 0 0 1-50.218666 23.957333l19.2 38.250667a83.008 83.008 0 0 0 31.082666-19.541334 59.434667 59.434667 0 0 0 7.466667-8.96 81.472 81.472 0 0 0 10.517333-18.986666l-10.517333-23.68a59.434667 59.434667 0 0 1-7.530667 8.96z"
        fill="#FF8F75"
      />
      <path
        d="M670.933333 618.666667a84.970667 84.970667 0 0 0-10.24-14.08 84.330667 84.330667 0 0 0-91.946666-91.946667 84.266667 84.266667 0 0 0-113.493334 0 84.330667 84.330667 0 0 0-91.946666 91.946667 84.970667 84.970667 0 0 0-10.24 14.08 83.434667 83.434667 0 0 0 0 85.333333 84.970667 84.970667 0 0 0 10.24 14.08 84.352 84.352 0 0 0 16.853333 58.666667 59.434667 59.434667 0 0 0 7.466667 8.96 85.333333 85.333333 0 0 0 67.626666 24.32 84.266667 84.266667 0 0 0 113.493334 0 85.333333 85.333333 0 0 0 67.626666-24.32 59.434667 59.434667 0 0 0 7.466667-8.96 84.352 84.352 0 0 0 16.853333-58.666667 84.970667 84.970667 0 0 0 10.24-14.08 83.434667 83.434667 0 0 0 0-85.333333z m-19.861333 80a76.629333 76.629333 0 0 1-8.96 12.330666 73.792 73.792 0 0 1-14.762667 51.328 51.456 51.456 0 0 1-6.528 7.829334 74.666667 74.666667 0 0 1-59.157333 21.333333 73.770667 73.770667 0 0 1-99.328 0 74.666667 74.666667 0 0 1-59.157333-21.333333 51.456 51.456 0 0 1-6.528-7.829334 73.792 73.792 0 0 1-14.762667-51.328 76.629333 76.629333 0 0 1-8.96-12.330666 73.045333 73.045333 0 0 1 0-74.666667 75.690667 75.690667 0 0 1 8.96-12.330667 73.813333 73.813333 0 0 1 80.448-80.469333 73.770667 73.770667 0 0 1 99.328 0 73.813333 73.813333 0 0 1 80.469333 80.469333 75.690667 75.690667 0 0 1 8.96 12.330667 73.045333 73.045333 0 0 1 0 74.666667z"
        fill="#FFDC56"
      />
      <path
        d="M309.333333 96a10.666667 10.666667 0 0 0 10.666667 10.666667h320a10.666667 10.666667 0 0 0 0-21.333334H320a10.666667 10.666667 0 0 0-10.666667 10.666667zM672 96a10.666667 10.666667 0 0 0 10.666667 10.666667h21.333333a10.666667 10.666667 0 0 0 0-21.333334h-21.333333a10.666667 10.666667 0 0 0-10.666667 10.666667z"
        fill="#5C52FF"
      />
      <path
        d="M128 682.666667m10.666667 0l106.666666 0q10.666667 0 10.666667 10.666666l0 0q0 10.666667-10.666667 10.666667l-106.666666 0q-10.666667 0-10.666667-10.666667l0 0q0-10.666667 10.666667-10.666666Z"
        fill="#805BFF"
      />
      <path
        d="M277.333333 682.666667m10.666667 0l21.333333 0q10.666667 0 10.666667 10.666666l0 0q0 10.666667-10.666667 10.666667l-21.333333 0q-10.666667 0-10.666667-10.666667l0 0q0-10.666667 10.666667-10.666666Z"
        fill="#805BFF"
      />
      <path
        d="M896 704m-10.666667 0l-106.666666 0q-10.666667 0-10.666667-10.666667l0 0q0-10.666667 10.666667-10.666666l106.666666 0q10.666667 0 10.666667 10.666666l0 0q0 10.666667-10.666667 10.666667Z"
        fill="#805BFF"
      />
      <path
        d="M746.666667 704m-10.666667 0l-21.333333 0q-10.666667 0-10.666667-10.666667l0 0q0-10.666667 10.666667-10.666666l21.333333 0q10.666667 0 10.666667 10.666666l0 0q0 10.666667-10.666667 10.666667Z"
        fill="#805BFF"
      />
      <path
        d="M710.656 608a104.896 104.896 0 0 0-12.8-17.6 105.450667 105.450667 0 0 0-114.944-114.944 105.365333 105.365333 0 0 0-141.866667 0 105.450667 105.450667 0 0 0-114.944 114.944A109.098667 109.098667 0 0 0 307.882667 618.666667h45.184a84.970667 84.970667 0 0 1 10.24-14.08 84.330667 84.330667 0 0 1 91.946666-91.946667 84.266667 84.266667 0 0 1 113.493334 0 84.330667 84.330667 0 0 1 91.946666 91.946667 84.970667 84.970667 0 0 1 10.24 14.08h45.184a104.533333 104.533333 0 0 0-5.461333-10.666667z"
        fill="#D6E0FB"
      />
      <path
        d="M344.149333 682.666667a82.218667 82.218667 0 0 1 0-42.666667h-43.072a95.594667 95.594667 0 0 0 0 42.666667zM722.922667 640h-43.072a82.218667 82.218667 0 0 1 0 42.666667h43.072a95.594667 95.594667 0 0 0 0-42.666667z"
        fill="#A166F5"
      />
      <path
        d="M344.149333 640a83.584 83.584 0 0 1 3.712-10.944A87.808 87.808 0 0 1 353.066667 618.666667h-45.184a103.232 103.232 0 0 0-6.805334 21.333333zM670.933333 618.666667a87.808 87.808 0 0 1 5.184 10.304 83.584 83.584 0 0 1 3.712 10.944h43.072a103.232 103.232 0 0 0-6.805333-21.333334zM347.861333 693.632a83.882667 83.882667 0 0 1-3.712-10.965333H309.333333a10.666667 10.666667 0 0 1 0 21.333333h43.733334a86.464 86.464 0 0 1-5.184-10.325333z"
        fill="#5C52FF"
      />
      <path
        d="M320 693.333333a10.666667 10.666667 0 0 0-10.666667-10.666666h-8.256a103.232 103.232 0 0 0 6.805334 21.333333h1.450666a10.666667 10.666667 0 0 0 10.666667-10.666667zM714.666667 682.666667h-34.816a83.882667 83.882667 0 0 1-3.712 10.965333 86.464 86.464 0 0 1-5.205334 10.368h45.184a103.232 103.232 0 0 0 6.805334-21.333333z"
        fill="#5C52FF"
      />
    </svg>
  );
}

export default function BestProjectPage({ isDarkMode }: ProjectPageProps) {
  const niceAdminBorder = isDarkMode ? "border-white/10" : "border-[#e0e9f7]";
  const niceAdminShadow = isDarkMode
    ? "shadow-[0px_20px_40px_rgba(0,0,0,0.45)] bg-[#111c30]"
    : "shadow-[0px_22px_30px_rgba(1,41,112,0.08)] bg-white";

  // State untuk mengontrol teks ekspansi deskripsi (berdasarkan indeks proyek)
  const [expandedProjects, setExpandedProjects] = useState<{ [key: number]: boolean }>({});
  
  // State untuk mengontrol penampilan gambar pop-up/modal gambar proyek 2 & 3
  const [activePreviewImage, setActivePreviewImage] = useState<string | null>(null);

  const myRealProjects = [
    {
      title: "Readymixnh.com",
      description: "Platform website landing page untuk jasa pengecoran beton dan penyewaan alat jasa pompa cor se jabodetabek by nahuldi ",
      image: "assets/project1.png",
      previewLink: "https://readymixnh.com/",
      techIcons: [
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original-wordmark.svg"
      ]
    },
    {
      title: "System Sparepart Management",
      description: "Website local server system sparepart management perusahaan manufacture dalam menjaga proses penyimpanan dan memonitoring proses in/out sparepart",
      image: "assets/project2.png",
      techIcons: [
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/alpinejs/alpinejs-original.svg",
        "https://raw.githubusercontent.com/devicons/devicon/master/icons/vitejs/vitejs-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original-wordmark.svg"
      ]
    },
    {
      title: "PT.SIIX Inventory Sparepart",
      description: "System inventory sparepart control use consept ERP 3 Module Warehouse, Production, Costing and implement MRP, FIFO, Tracebility data, Analytz data For monitoring and maintaine sparepart machine ",
      image: "assets/project3.png",
      previewLink: "https://readymixnh.com/",
      techIcons: [
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original-wordmark.svg"
      ]
    },
    {
      title: "KKN Desa Panyindangan",
      description: "Platform website informasi dan dokumentasi program kerja serta pelaksanaan kegiatan Kuliah Kerja Nyata (KKN) mahasiswa di Desa Panyindangan.",
      image: "assets/project5.png",
      previewLink: "https://kkn-panyindangan.vercel.app/",
      techIcons: [
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
      ]
    }
  ];

  // Fungsi toggle buka tutup deskripsi proyek
  const toggleExpand = (index: number) => {
    setExpandedProjects((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <div className="w-full flex flex-col gap-6 relative">
      {/* Header Judul Section */}
      <div className="space-y-1">
        <h2 className={`text-xl font-extrabold tracking-tight flex items-center gap-2 ${
          isDarkMode ? "text-white" : "text-[#012970]"
        }`}>
          <AwardCertificateIcon /> Best Projects
        </h2>
      </div>

      {/* Grid Utama Maksimal 3 Kolom */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {myRealProjects.map((project, index) => {
          const isExpanded = !!expandedProjects[index];
          // Menentukan apakah proyek ini adalah proyek ke-2 atau ke-3 (index 1 dan index 2)
          const isPopupProject = index === 1 || index === 2;

          return (
            <div
              key={index}
              className={`w-full rounded-xl overflow-hidden border flex flex-col pb-8 transition-all duration-300 ${niceAdminBorder} ${niceAdminShadow}`}
            >
              {/* Area Gambar Full */}
              <div 
                onClick={() => isPopupProject && setActivePreviewImage(project.image)}
                className={`w-full overflow-hidden relative border-b border-black/5 bg-slate-50 dark:bg-slate-900/40 ${
                  isPopupProject ? "cursor-pointer" : ""
                }`}
              >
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
                    <h3 className={`text-base font-extrabold tracking-tight line-clamp-1 ${
                      isDarkMode ? "text-white" : "text-slate-800"
                    }`}>
                      {project.title}
                    </h3>
                    
                    {/* Badge Star */}
                    <div className={`flex items-center gap-0.5 px-1.5 py-0.5 rounded-sm text-[10px] font-bold tracking-wide shrink-0 ${
                      isDarkMode ? "bg-white/5 text-amber-400 border border-white/10" : "bg-amber-50 text-amber-600 border border-amber-200"
                    }`}>
                      <Star size={10} fill="currentColor" className="text-amber-500" /> Best
                    </div>
                  </div>

                  {/* Deskripsi Teks dengan Fitur Pembatasan 3 Baris Otomatis */}
                  <p className={`text-xs leading-relaxed transition-all duration-200 ${
                    isDarkMode ? "text-slate-300" : "text-slate-500"
                  } ${!isExpanded ? "line-clamp-3" : ""}`}>
                    {project.description}
                  </p>

                  {/* Tombol Interaktif Selengkapnya/Sembunyikan (Bukan Link Anchor) */}
                  <div className="pt-0.5">
                    <button 
                      type="button"
                      onClick={() => toggleExpand(index)}
                      className="text-xs font-bold text-orange-500 hover:text-orange-600 transition-colors duration-150 inline-block bg-transparent border-none p-0 cursor-pointer"
                    >
                      {isExpanded ? "Sembunyikan" : "Selengkapnya"}
                    </button>
                  </div>
                </div>

                {/* Bagian Footer Bahasa & Tombol Preview */}
                <div className="space-y-5 pt-1">
                  {/* Logo bahasa pemrograman */}
                  <div className="flex flex-wrap gap-2">
                    {project.techIcons.map((iconUrl, idx) => (
                      <div
                        key={idx}
                        className={`w-9 h-9 rounded-lg border flex items-center justify-center p-1.5 shadow-xs ${
                          isDarkMode ? "bg-white/5 border-white/5" : "bg-[#f8fafc] border-[#e2e8f0]"
                        }`}
                      >
                        <img src={iconUrl} alt="tech icon" className="w-full h-full object-contain" />
                      </div>
                    ))}
                  </div>

                  {/* Tombol Preview Berdasarkan Aturan Proyek */}
                  <div className="pt-1">
                    {isPopupProject ? (
                      // Project 2 & 3: Hanya memicu Pop-Up Gambar lokal di halaman tanpa membuka tab baru/tautan eksternal
                      <button
                        type="button"
                        onClick={() => setActivePreviewImage(project.image)}
                        className="inline-flex items-center justify-center bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs px-5 py-2 rounded shadow-md transition-all duration-200 active:scale-95 cursor-pointer"
                      >
                        Preview
                      </button>
                    ) : (
                      // Project 1 & Proyek Baru: Mempertahankan fungsi link tautan luar bawaan Anda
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
        })}
      </div>

      {/* ==================== LAYAR POPUP MODAL GAMBAR DIGITAL (UNTUK PROYEK 2 & 3) ==================== */}
      {activePreviewImage && (
        <div 
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/80 backdrop-blur-xs p-4 animate-fade-in"
          onClick={() => setActivePreviewImage(null)}
        >
          <div 
            className="relative max-w-4xl w-full bg-[#111c30] p-2 rounded-xl border border-white/10 shadow-2xl flex flex-col gap-2 transform scale-100 transition-transform duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Tombol Silang/Tutup */}
            <button
              type="button"
              onClick={() => setActivePreviewImage(null)}
              className="absolute -top-3 -right-3 bg-orange-500 hover:bg-orange-600 text-white p-2 rounded-full shadow-lg transition-transform duration-150 active:scale-90"
            >
              <X size={18} />
            </button>
            
            {/* Gambar Render Skala Penuh */}
            <img 
              src={activePreviewImage} 
              alt="Project Preview" 
              className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
            />
          </div>
        </div>
      )}
    </div>
  );
}