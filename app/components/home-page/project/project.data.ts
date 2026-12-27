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
  vercel: "https://cdn.simpleicons.org/vercel/000000",
};

// 1. Sumber data utama: SEMUA project taruh di sini
export const ALL_PROJECTS: ProjectItem[] = [
  {
    id: "readymixnh",
    title: "readymixnh.com",
    description:
      "Website company profile di bidang pengecoran jasa pengecoran penyedia alat dan bahan beton daerah jabodetabek by nahuldi.",
    image: "/assets/project1.png",
    previewLink: "https://readymixnh.com/",
    isBest: true,
    year: "10-01-2026",
    techIcons: [TECH.laravel, TECH.bootstrap, TECH.tailwind, TECH.php, TECH.mysql],
  },
  {
    id: "sparepart-management",
    title: "Spareparts management",
    description:
      "System untuk management penggunaan sparepart mesin, dibangun berbasis website yang berjalan pada protocol local IP server.",
    image: "/assets/project2.png",
    // Tidak ada previewLink -> tombol Preview otomatis tidak muncul
    isBest: true,
    year: "03-02-2026",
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
    title: "Inventory nozzle",
    description:
      "System untuk management stock sparepart nozzle pada mesin mounter, dibangun berbasis website yang berjalan pada protocol local IP server, system ini terhubung dengan module production dan costing memudahkan dalam operational proses dalam transaction, dan mencegah terjadinya stock habis  .",
    image: "/assets/project3.png",
    // Tidak ada previewLink -> tombol Preview otomatis tidak muncul
    isBest: true,
    year: "10-07-2026",
    techIcons: [TECH.laravel, TECH.bootstrap, TECH.tailwind, TECH.php, TECH.mysql],
  },
  {
    id: "kkn-panyindangan",
    title: "Website KKN",
    description:
      "Platform website informasi dan dokumentasi program kerja serta pelaksanaan kegiatan Kuliah Kerja Nyata (KKN) mahasiswa di Desa Panyindangan.",
    image: "/assets/project5.png",
    previewLink: "https://kkn-panyindangan.vercel.app/",
    isBest: true,
    year: "10-07-2026",
    techIcons: [TECH.nextjs, TECH.ts, TECH.bootstrap, TECH.js, TECH.vercel],
  },
  {
    id: "almahyraraturisol",
    title: "Almahyra Ratu Risol",
    description:
      "Website profil dan katalog produk untuk usaha kuliner Almahyra Ratu Risol yang menampilkan informasi menu serta memudahkan pelanggan mengenal dan memesan produk.",
    image: "/assets/project6.png",
    previewLink: "https://almahyraraturisol.vercel.app/",
    isBest: true,
    year: "26-12-2026",
    techIcons: [TECH.nextjs, TECH.ts, TECH.bootstrap, TECH.js, TECH.vercel],
  },
  {
    id: "project-development",
    title: "Project Development",
    description:
      "Sistem manajemen dan monitoring pengembangan proyek berbasis website yang berjalan pada lingkungan localhost / jaringan lokal untuk membantu pengelolaan progres dan operasional secara lebih terstruktur.",
    image: "/assets/project7.png",
    // Tidak ada previewLink -> berjalan di localhost
    isBest: true,
    year: "26-12-2026",
    techIcons: [TECH.laravel, TECH.bootstrap, TECH.tailwind, TECH.php, TECH.mysql],
  },
  {
    id: "azzakirputri",
    title: "Wedding Digital Invitation",
    description:
      "Website undangan pernikahan digital interaktif dengan fitur nama tamu dinamis, tampilan responsif, dan di-deploy menggunakan Vercel.",
    image: "/assets/project8.png",
    previewLink: "https://azzakirputri.vercel.app/?to=AJITECH",
    isBest: false,
    year: "27-12-2026",
    techIcons: [TECH.nextjs, TECH.ts, TECH.tailwind, TECH.js, TECH.vercel],
  },
];

// 2. Otomatis ambil yang isBest: true untuk ditampilkan di Home
export const BEST_PROJECTS: ProjectItem[] = ALL_PROJECTS.filter(
  (project) => project.isBest
);