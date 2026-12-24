"use client";

interface SkillsPageProps {
  isDarkMode: boolean;
}

// Ikon Award Trophy (Warna asli SVG & ukuran diperbesar ke 40x40)
function AwardTrophyIcon() {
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
      <path d="M213.333333 768h597.333334v42.666667H213.333333z" fill="#F86B00" />
      <path
        d="M213.333333 768v85.333333H21.333333l42.666667-64-42.666667-64h128v42.666667zM1002.666667 725.333333l-42.666667 64 42.666667 64h-192v-85.333333h64v-42.666667z"
        fill="#FFA233"
      />
      <path
        d="M725.333333 48V234.666667H298.666667V48L426.666667 106.666667l85.333333-85.333334 85.333333 85.333334z"
        fill="#FFDC56"
      />
      <path
        d="M192 362.666667l39.466667 227.413333-64.64-40.533333A128 128 0 0 1 106.666667 440.96v-44.586667a127.274667 127.274667 0 0 1-42.666667-95.146666v-74.026667a127.274667 127.274667 0 0 1-42.666667-95.146667V21.333333l113.493334 42.453334a128.725333 128.725333 0 0 1 76.586666 79.573333l42.666667 128.426667zM960 227.2v74.026667a127.274667 127.274667 0 0 1-42.666667 95.146666v44.586667a128 128 0 0 1-60.16 108.586667l-64.64 40.533333L832 362.666667l-62.08-90.88 42.666667-128.426667a128.725333 128.725333 0 0 1 76.586666-79.573333L1002.666667 21.333333v110.72a127.274667 127.274667 0 0 1-42.666667 95.146667z"
        fill="#D6E0FB"
      />
      <path d="M254.08 271.786667l24.32-35.2L320 320l-42.666667 64-85.333333-21.333333z" fill="#4F4EFF" />
      <path d="M231.466667 590.08L192 362.666667l85.333333 21.333333 64 426.666667-64 42.666666z" fill="#805BFF" />
      <path d="M769.92 271.786667L832 362.666667l-85.333333 21.333333-42.666667-64 41.6-83.413333z" fill="#5C52FF" />
      <path
        d="M792.533333 590.08L746.666667 853.333333l-64-42.666666 64-426.666667 85.333333-21.333333zM745.6 236.586667L704 320H320l-41.6-83.413333 1.28-1.92h464.64z"
        fill="#805BFF"
      />
      <path
        d="M704 320l42.666667 64-64 426.666667-170.666667 106.666666-170.666667-106.666666-64-426.666667 42.666667-64z"
        fill="#AF77FF"
      />
      <path d="M704 320H321.066667a404.416 404.416 0 0 0 377.792 382.656L746.666667 384z" fill="#B988FF" />
      <path d="M874.666667 725.333333v42.666667H149.333333v-128h725.333334z" fill="#FFDC56" />
      <path d="M341.333333 810.666667l-64 42.666666 234.666667 149.333334v-85.333334z" fill="#514EF0" />
      <path d="M512 917.333333v85.333334l234.666667-149.333334-64-42.666666z" fill="#5C52FF" />
      <path
        d="M874.666667 725.333333v42.666667h-64v21.333333h149.333333l42.666667-64zM149.333333 725.333333v42.666667h64v21.333333H64l-42.666667-64z"
        fill="#FFB337"
      />
      <path
        d="M170.666667 661.333333h682.666666v85.333334H170.666667zM597.333333 106.666667l-85.333333-85.333334-85.333333 85.333334-128-58.666667v64l101.034666 46.314667a42.666667 42.666667 0 0 0 47.936-8.533334L512 85.333333l64.362667 64.362667a42.666667 42.666667 0 0 0 47.936 8.533333L725.333333 112v-64z"
        fill="#FFF86A"
      />
      <path d="M298.666667 213.333333h426.666666v21.333334H298.666667z" fill="#FFCA46" />
      <path
        d="M170.666667 440.96v-44.586667a127.274667 127.274667 0 0 1-42.666667-95.146666v-74.026667a127.274667 127.274667 0 0 1-42.666667-95.146667V45.269333L21.333333 21.333333v110.72a127.274667 127.274667 0 0 0 42.666667 95.146667v74.026667a127.274667 127.274667 0 0 0 42.666667 95.146666v44.586667a128 128 0 0 0 60.16 108.586667l64.64 40.533333-7.936-45.76A128 128 0 0 1 170.666667 440.96zM938.666667 45.269333V153.386667a127.274667 127.274667 0 0 1-42.666667 95.146666v74.026667a127.274667 127.274667 0 0 1-42.666667 95.146667v44.586666a128 128 0 0 1-57.088 106.389334l-3.712 21.333333 64.64-40.533333A128 128 0 0 0 917.333333 440.96v-44.586667a127.274667 127.274667 0 0 0 42.666667-95.146666v-74.026667a127.274667 127.274667 0 0 0 42.666667-95.146667V21.333333z"
        fill="#E9E9FF"
      />
      <path
        d="M341.333333 810.666667l-6.4-42.666667h-72.469333l7.445333 42.666667H334.933333zM689.066667 768l-6.4 42.666667h71.424l7.445333-42.666667z"
        fill="#514EF0"
      />
      <path d="M334.933333 768l6.4 42.666667h341.333334l6.4-42.666667z" fill="#805BFF" />
      <path
        d="M917.333333 725.333333v64h-64v64h-42.666666v-85.333333h64v-42.666667zM106.666667 725.333333v64h64v64h42.666666v-85.333333H149.333333v-42.666667z"
        fill="#FF8D1F"
      />
      <path
        d="M309.333333 650.666667a10.666667 10.666667 0 0 0 10.666667 10.666666h320a10.666667 10.666667 0 0 0 0-21.333333H320a10.666667 10.666667 0 0 0-10.666667 10.666667zM672 650.666667a10.666667 10.666667 0 0 0 10.666667 10.666666h21.333333a10.666667 10.666667 0 0 0 0-21.333333h-21.333333a10.666667 10.666667 0 0 0-10.666667 10.666667z"
        fill="#FFCA46"
      />
      <path
        d="M213.333333 746.666667m10.666667 0l106.666667 0q10.666667 0 10.666666 10.666666l0 0q0 10.666667-10.666666 10.666667l-106.666667 0q-10.666667 0-10.666667-10.666667l0 0q0-10.666667 10.666667-10.666666Z"
        fill="#FFCA46"
      />
      <path
        d="M362.666667 746.666667m10.666666 0l21.333334 0q10.666667 0 10.666666 10.666666l0 0q0 10.666667-10.666666 10.666667l-21.333334 0q-10.666667 0-10.666666-10.666667l0 0q0-10.666667 10.666666-10.666666Z"
        fill="#FFCA46"
      />
      <path
        d="M629.774234 423.863571a48.768 35.029333 45 1 0 49.538958-49.538959 48.768 35.029333 45 1 0-49.538958 49.538959Z"
        fill="#EAF6FF"
      />
      <path
        d="M663.356542 497.198752a24.490667 17.6 45 1 0 24.890159-24.890158 24.490667 17.6 45 1 0-24.890159 24.890158Z"
        fill="#EAF6FF"
      />
      <path
        d="M429.427382 544.226579a12.245333 8.810667 45 1 0 12.460165-12.460164 12.245333 8.810667 45 1 0-12.460165 12.460164Z"
        fill="#EAF6FF"
      />
    </svg>
  );
}

export default function SkillsPage({ isDarkMode }: SkillsPageProps) {
  // Data list skill disesuaikan dengan gambar image_fd62d5.png
  const skillItemsRow1 = [
    { name: "typescript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
    { name: "nextJs", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
    { name: "viteJs", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/vitejs/vitejs-original.svg" },
    { name: "react", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "tailwind", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/tailwindcss/tailwindcss-original.svg" },
  ];

  const skillItemsRow2 = [
    { name: "nodeJs", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
    { name: "javascript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
    { name: "bootstrap", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" },
    { name: "html", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
    // Ditambah sedikit biar baris bawah seimbang panjangnya
    { name: "css", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  ];

  // Duplikasi array agar looping jalannya mulus tanpa putus
  const doubleRow1 = [...skillItemsRow1, ...skillItemsRow1, ...skillItemsRow1];
  const doubleRow2 = [...skillItemsRow2, ...skillItemsRow2, ...skillItemsRow2];

  return (
    <div className="w-full flex flex-col gap-6 overflow-hidden">
      {/* Header Judul */}
      <div className="space-y-1">
        <h2 className={`text-xl font-extrabold tracking-tight flex items-center gap-2 ${
          isDarkMode ? "text-white" : "text-[#012970]"
        }`}>
          <AwardTrophyIcon /> Skills
        </h2>
      </div>

      {/* Container Slider Utama (Membungkus 2 Baris) */}
      <div className="relative w-full overflow-hidden py-2 select-none mask-gradient-marquee flex flex-col gap-4">
        
        {/* ================= BARIS 1: JALAN KE KIRI ================= */}
        <div className="flex w-max gap-4 animate-marquee-ke-kiri">
          {doubleRow1.map((skill, index) => (
            <div
              key={`row1-${index}`}
              className={`flex items-center gap-3 px-4 py-2 rounded-xl border font-semibold text-sm transition-colors duration-300 ${
                isDarkMode
                  ? "bg-[#111c30] text-slate-200 border-white/5 shadow-[0px_8px_20px_rgba(0,0,0,0.3)]"
                  : "bg-white text-slate-800 border-[#e5e7eb] shadow-[0px_10px_20px_rgba(22,28,45,0.04)]"
              }`}
            >
              <div className={`w-7 h-7 flex items-center justify-center rounded-md shrink-0 overflow-hidden ${
                isDarkMode ? "bg-white/5" : "bg-slate-50"
              }`}>
                <img src={skill.icon} alt={skill.name} className="w-5 h-5 object-contain" loading="lazy" />
              </div>
              <span className="tracking-wide">{skill.name}</span>
            </div>
          ))}
        </div>

        {/* ================= BARIS 2: JALAN KE KANAN ================= */}
        <div className="flex w-max gap-4 animate-marquee-ke-kanan">
          {doubleRow2.map((skill, index) => (
            <div
              key={`row2-${index}`}
              className={`flex items-center gap-3 px-4 py-2 rounded-xl border font-semibold text-sm transition-colors duration-300 ${
                isDarkMode
                  ? "bg-[#111c30] text-slate-200 border-white/5 shadow-[0px_8px_20px_rgba(0,0,0,0.3)]"
                  : "bg-white text-slate-800 border-[#e5e7eb] shadow-[0px_10px_20px_rgba(22,28,45,0.04)]"
              }`}
            >
              <div className={`w-7 h-7 flex items-center justify-center rounded-md shrink-0 overflow-hidden ${
                isDarkMode ? "bg-white/5" : "bg-slate-50"
              }`}>
                <img src={skill.icon} alt={skill.name} className="w-5 h-5 object-contain" loading="lazy" />
              </div>
              <span className="tracking-wide">{skill.name}</span>
            </div>
          ))}
        </div>

      </div>

      {/* Injection CSS Custom untuk Arah Pergerakan Masing-Masing Baris */}
      <style>{`
        .mask-gradient-marquee {
          mask-image: linear-gradient(to right, transparent, white 15%, white 85%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, white 15%, white 85%, transparent);
        }
        
        /* Baris Atas ke Kiri */
        .animate-marquee-ke-kiri {
          display: flex;
          width: max-content;
          animation: jalanKeKiri 28s linear infinite;
        }

        /* Baris Bawah ke Kanan */
        .animate-marquee-ke-kanan {
          display: flex;
          width: max-content;
          animation: jalanKeKanan 28s linear infinite;
        }

        /* Efek Pause Saat Hover */
        .animate-marquee-ke-kiri:hover,
        .animate-marquee-ke-kanan:hover {
          animation-play-state: paused;
        }

        /* Keyframes Gerak Kiri */
        @keyframes jalanKeKiri {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }

        /* Keyframes Gerak Kanan */
        @keyframes jalanKeKanan {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
      `}</style>
    </div>
  );
}