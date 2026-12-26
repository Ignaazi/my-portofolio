"use client";

import { useRef, useState } from "react";

interface SkillsPageProps {
  isDarkMode: boolean;
}

// Ikon Award Trophy (Warna asli SVG & ukuran diperbesar ke 40x40)
function AwardTrophyIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="icon w-9 h-9 md:w-10 md:h-10 shrink-0"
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

interface SkillItem {
  name: string;
  icon: string;
  customIcon?: React.ReactNode;
}

// Ikon Midtrans Custom SVG (bersih & tajam tanpa gambar buram)
function MidtransIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      className="w-4 h-4 md:w-5 md:h-5"
      aria-hidden="true"
    >
      <rect x="6" y="11" width="4" height="10" rx="2" fill="#8CCAEF" />
      <rect x="14" y="6" width="4" height="20" rx="2" fill="#1E88C7" />
      <rect x="22" y="11" width="4" height="10" rx="2" fill="#46A6E0" />
    </svg>
  );
}

// Kartu Skill Tunggal (ukuran diperkecil & responsif mobile)
function SkillBadge({
  skill,
  isDarkMode,
}: {
  skill: SkillItem;
  isDarkMode: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-2 md:gap-2.5 pl-1 pr-2.5 md:pl-1.5 md:pr-3.5 py-1 md:py-1.5 rounded-xl border font-semibold text-xs md:text-sm transition-colors duration-300 ${
        isDarkMode
          ? "bg-[#111c30] text-slate-200 border-white/10 shadow-[0px_8px_20px_rgba(0,0,0,0.3)]"
          : "bg-white text-slate-800 border-[#e5e7eb] shadow-[0px_10px_20px_rgba(22,28,45,0.04)]"
      }`}
    >
      {/* Kotak pembungkus logo */}
      <div
        className={`w-7 h-7 md:w-8 md:h-8 flex items-center justify-center rounded-lg shrink-0 overflow-hidden pointer-events-none ${
          isDarkMode ? "bg-white/10" : "bg-slate-100"
        }`}
      >
        {skill.customIcon ? (
          skill.customIcon
        ) : (
          <img
            src={skill.icon}
            alt={skill.name}
            className="w-4 h-4 md:w-5 md:h-5 object-contain"
            loading="lazy"
            draggable={false}
          />
        )}
      </div>
      <span className="tracking-wide whitespace-nowrap">{skill.name}</span>
    </div>
  );
}

// Komponen Baris Marquee Seamless Loop (2 salinan = 50% tepat, 0 patahan) + Drag Manual
function DraggableMarqueeRow({
  items,
  direction,
  isDarkMode,
  rowKey,
}: {
  items: SkillItem[];
  direction: "left" | "right";
  isDarkMode: boolean;
  rowKey: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({
    startX: 0,
    baseOffset: 0,
    currentOffset: 0,
  });

  const duration = 42; // durasi 1 putaran penuh (detik)

  const getCurrentTranslateX = (el: HTMLElement) => {
    const style = window.getComputedStyle(el);
    const matrix = new DOMMatrixReadOnly(style.transform);
    return matrix.m41;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;

    const currentX = getCurrentTranslateX(el);
    dragState.current = {
      startX: e.clientX,
      baseOffset: currentX,
      currentOffset: currentX,
    };

    el.style.animation = "none";
    el.style.transform = `translateX(${currentX}px)`;
    el.setPointerCapture(e.pointerId);
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !trackRef.current) return;

    const el = trackRef.current;
    const deltaX = e.clientX - dragState.current.startX;
    let nextX = dragState.current.baseOffset + deltaX;

    // Wrapping tepat 1/2 lebar total (1 salinan penuh) supaya seamless
    const halfWidth = el.scrollWidth / 2;
    if (nextX <= -halfWidth) {
      nextX += halfWidth;
      dragState.current.baseOffset += halfWidth;
    } else if (nextX > 0) {
      nextX -= halfWidth;
      dragState.current.baseOffset -= halfWidth;
    }

    dragState.current.currentOffset = nextX;
    el.style.transform = `translateX(${nextX}px)`;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !trackRef.current) return;

    const el = trackRef.current;
    el.releasePointerCapture(e.pointerId);
    setIsDragging(false);

    const halfWidth = el.scrollWidth / 2;
    const x = dragState.current.currentOffset;

    let progress = 0;
    if (direction === "left") {
      progress = Math.min(Math.max(-x / halfWidth, 0), 1);
    } else {
      progress = Math.min(Math.max(1 + x / halfWidth, 0), 1);
    }

    el.style.transform = "";
    el.style.animation = `${
      direction === "left" ? "jalanKeKiri" : "jalanKeKanan"
    } ${duration}s linear infinite`;
    el.style.animationDelay = `-${progress * duration}s`;
  };

  return (
    <div
      className={`overflow-hidden touch-pan-y ${
        isDragging ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      <div
        ref={trackRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`flex w-max will-change-transform ${
          direction === "left"
            ? "animate-marquee-ke-kiri"
            : "animate-marquee-ke-kanan"
        }`}
      >
        {/* Salinan 1 (pakai pr-3 md:pr-4 agar jarak ke salinan 2 persis sama dengan gap) */}
        <div className="flex shrink-0 gap-3 md:gap-4 pr-3 md:pr-4">
          {items.map((skill, index) => (
            <SkillBadge
              key={`${rowKey}-a-${index}`}
              skill={skill}
              isDarkMode={isDarkMode}
            />
          ))}
        </div>

        {/* Salinan 2 (identik 100% dengan salinan 1 untuk looping tanpa patahan) */}
        <div className="flex shrink-0 gap-3 md:gap-4 pr-3 md:pr-4" aria-hidden="true">
          {items.map((skill, index) => (
            <SkillBadge
              key={`${rowKey}-b-${index}`}
              skill={skill}
              isDarkMode={isDarkMode}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function SkillsPage({ isDarkMode }: SkillsPageProps) {
  // Baris 1: Web Frontend, Mobile, Java & Hardware/IoT
  const skillItemsRow1: SkillItem[] = [
    { name: "typescript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
    { name: "nextJs", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
    { name: "viteJs", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/vitejs/vitejs-original.svg" },
    { name: "react", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "tailwind", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/tailwindcss/tailwindcss-original.svg" },
    { name: "python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
    { name: "java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
    { name: "flutter", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg" },
    { name: "dart", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg" },
    { name: "esp32", icon: "https://cdn.simpleicons.org/espressif/E7352C" },
    { name: "arduino", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/arduino/arduino-original.svg" },
    { name: "raspberry pi", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/raspberrypi/raspberrypi-original.svg" },
    { name: "html", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
    { name: "css", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
    { name: "bootstrap", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" },
    { name: "javascript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  ];

  // Baris 2: Backend, Laravel, Database, DevOps, Payment & Tools
  const skillItemsRow2: SkillItem[] = [
    { name: "laravel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg" },
    { name: "nodeJs", icon: "https://cdn.simpleicons.org/nodedotjs/339933" },
    { name: "npm", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg" },
    { name: "mysql", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
    { name: "postgresql", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
    { name: "redis", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg" },
    { name: "supabase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg" },
    { name: "firebase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" },
    { name: "midtrans", icon: "", customIcon: <MidtransIcon /> },
    { name: "docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
    { name: "nginx", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg" },
    { name: "vercel", icon: "https://cdn.simpleicons.org/vercel/000000" },
    { name: "git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
    { name: "github", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
    { name: "ubuntu", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ubuntu/ubuntu-plain.svg" },
    { name: "vscode", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
    { name: "laragon", icon: "https://cdn.simpleicons.org/laragon/0E83CD" },
    { name: "cpanel", icon: "https://cdn.simpleicons.org/cpanel/FF6C2C" },
  ];

  return (
    <div className="w-full flex flex-col gap-4 md:gap-6 overflow-hidden">
      {/* Header Judul */}
      <div className="space-y-1">
        <h2
          className={`text-lg md:text-xl font-extrabold tracking-tight flex items-center gap-2 ${
            isDarkMode ? "text-white" : "text-[#012970]"
          }`}
        >
          <AwardTrophyIcon /> Skills
        </h2>
      </div>

      {/* Container Slider Utama (Membungkus 2 Baris) */}
      <div className="relative w-full overflow-hidden py-2 select-none mask-gradient-marquee flex flex-col gap-3 md:gap-4">
        {/* BARIS 1: JALAN KE KIRI */}
        <DraggableMarqueeRow
          items={skillItemsRow1}
          direction="left"
          isDarkMode={isDarkMode}
          rowKey="row1"
        />

        {/* BARIS 2: JALAN KE KANAN */}
        <DraggableMarqueeRow
          items={skillItemsRow2}
          direction="right"
          isDarkMode={isDarkMode}
          rowKey="row2"
        />
      </div>

      {/* Injection CSS Custom untuk Arah Pergerakan Masing-Masing Baris */}
      <style>{`
        .mask-gradient-marquee {
          mask-image: linear-gradient(to right, transparent, white 10%, white 90%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, white 10%, white 90%, transparent);
        }

        @media (min-width: 768px) {
          .mask-gradient-marquee {
            mask-image: linear-gradient(to right, transparent, white 15%, white 85%, transparent);
            -webkit-mask-image: linear-gradient(to right, transparent, white 15%, white 85%, transparent);
          }
        }

        /* Baris Atas ke Kiri */
        .animate-marquee-ke-kiri {
          display: flex;
          width: max-content;
          animation: jalanKeKiri 42s linear infinite;
        }

        /* Baris Bawah ke Kanan */
        .animate-marquee-ke-kanan {
          display: flex;
          width: max-content;
          animation: jalanKeKanan 42s linear infinite;
        }

        /* Efek Pause Saat Hover */
        .animate-marquee-ke-kiri:hover,
        .animate-marquee-ke-kanan:hover {
          animation-play-state: paused;
        }

        /* Keyframes Gerak Kiri (tepat 1 salinan penuh = 50%) */
        @keyframes jalanKeKiri {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }

        /* Keyframes Gerak Kanan (tepat 1 salinan penuh = 50%) */
        @keyframes jalanKeKanan {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
      `}</style>
    </div>
  );
}