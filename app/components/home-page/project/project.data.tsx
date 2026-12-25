export interface ProjectItem {
    id: string;
    title: string;
    description: string;
    image: string;
    previewLink?: string; // Opsional: kalau diisi -> tombol Preview muncul, kalau kosong -> tidak ada tombol Preview
    isBest?: boolean;
    techIcons: string[];
    // Opsional: field tambahan buat isi halaman Detail nanti
    role?: string;
    year?: string;
    features?: string[];
  }
  
  export const TECH = {
    laravel:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg",
    bootstrap:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
    tailwind:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    php: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
    mysql:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original-wordmark.svg",
    alpine:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/alpinejs/alpinejs-original.svg",
    vite: "https://raw.githubusercontent.com/devicons/devicon/master/icons/vitejs/vitejs-original.svg",
    nextjs:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
    ts: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    js: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  };
  
  // 1. Sumber data utama: SEMUA project taruh di sini
  export const ALL_PROJECTS: ProjectItem[] = [
    {
      id: "readymixnh",
      title: "Readymixnh.com",
      description:
        "Platform website landing page untuk jasa pengecoran beton dan penyewaan alat jasa pompa cor se jabodetabek by nahuldi.",
      image: "/assets/project1.png",
      previewLink: "https://readymixnh.com/",
      isBest: true,
      year: "10-07-2026",
      techIcons: [TECH.laravel, TECH.bootstrap, TECH.tailwind, TECH.php, TECH.mysql],
    },
    {
      id: "sparepart-management",
      title: "System Sparepart Management",
      description:
        "Website local server system sparepart management perusahaan manufacture dalam menjaga proses penyimpanan dan memonitoring proses in/out sparepart.",
      image: "/assets/project2.png",
      // Tidak ada previewLink -> tombol Preview otomatis tidak muncul
      isBest: true,
      year: "10-07-2026",
      techIcons: [
        TECH.laravel,
        TECH.bootstrap,
        TECH.tailwind,
        TECH.php,
        TECH.alpine,
        TECH.vite,
        TECH.mysql,
      ],
    },
    {
      id: "siix-inventory",
      title: "PT.SIIX Inventory Sparepart",
      description:
        "System inventory sparepart control use concept ERP 3 Module Warehouse, Production, Costing and implement MRP, FIFO, Traceability data, Analyze data for monitoring and maintain sparepart machine.",
      image: "/assets/project3.png",
      // Tidak ada previewLink -> tombol Preview otomatis tidak muncul
      isBest: true,
      year: "10-07-2026",
      techIcons: [TECH.laravel, TECH.bootstrap, TECH.tailwind, TECH.php, TECH.mysql],
    },
    {
      id: "kkn-panyindangan",
      title: "KKN DESA PANYINDANGAN",
      description:
        "Platform website informasi dan dokumentasi program kerja serta pelaksanaan kegiatan Kuliah Kerja Nyata (KKN) mahasiswa di Desa Panyindangan.",
      image: "/assets/project5.png",
      previewLink: "https://kkn-panyindangan.vercel.app/",
      isBest: true,
      year: "10-07-2026",
      techIcons: [TECH.nextjs, TECH.ts, TECH.bootstrap, TECH.js],
    },
  ];
  
  // 2. Otomatis ambil yang isBest: true untuk ditampilkan di Home
  export const BEST_PROJECTS: ProjectItem[] = ALL_PROJECTS.filter(
    (project) => project.isBest
  );