export interface BlogItem {
    id: string;
    author: string;
    authorAvatar: string;
    title: string;
    excerpt: string; // Deskripsi singkat yang muncul di kartu luar
    image: string;
    date: string; // Contoh: "26 Des 2026" atau "8 days ago"
    category: string; // Contoh: "Aktivitas", "Backend Developer", "KKN", dll.
    content: string[]; // Paragraf isi blog saat dibuka
    points?: string[]; // Opsional: poin-poin highlight aktivitas
  }
  
  export const ALL_BLOGS: BlogItem[] = [
    {
      id: "membangun-system-inventory-nozzle",
      author: "M. Ignazi",
      authorAvatar: "/assets/aji.jpg",
      title: "Membangun Sistem Inventory Nozzle untuk Operasional Produksi",
      excerpt:
        "Cerita di balik pengembangan sistem manajemen stok sparepart nozzle pada mesin mounter yang berjalan di jaringan lokal untuk mempermudah transaksi dan mencegah stok habis...",
      image: "/assets/project3.png",
      date: "10 Jul 2026",
      category: "Web Development",
      content: [
        "Salah satu project yang cukup menantang adalah membuat sistem manajemen stok sparepart nozzle pada mesin mounter yang berjalan di protokol local IP server.",
        "Sistem ini dibangun supaya tim produksi dan costing bisa memantau transaksi pemakaian barang secara real-time tanpa perlu pencatatan manual yang rawan selisih.",
      ],
      points: [
        "Integrasi modul production dan costing.",
        "Pencatatan riwayat transaksi keluar-masuk sparepart.",
        "Peringatan stok menipis untuk mencegah downtime mesin.",
      ],
    },
    {
      id: "dokumentasi-kkn-panyindangan",
      author: "M. Ignazi",
      authorAvatar: "/assets/aji.jpg",
      title: "Pembuatan Website Dokumentasi & Program Kerja KKN Desa Panyindangan",
      excerpt:
        "Selama kegiatan Kuliah Kerja Nyata (KKN), saya membangun platform website berbasis Next.js untuk mendokumentasikan seluruh program kerja dan aktivitas bersama masyarakat...",
      image: "/assets/project5.png",
      date: "10 Jul 2026",
      category: "Aktivitas KKN",
      content: [
        "Pada masa pelaksanaan KKN di Desa Panyindangan, kebutuhan untuk mengarsipkan dokumentasi kegiatan dan informasi program kerja menjadi hal yang penting.",
        "Saya memanfaatkan Next.js, TypeScript, dan Bootstrap untuk membuat tampilan yang ringan, rapi, dan mudah diakses lewat HP maupun laptop.",
      ],
      points: [
        "Menampilkan daftar program kerja dan jadwal kegiatan.",
        "Galeri dokumentasi aktivitas mahasiswa bersama warga.",
        "Di-deploy menggunakan Vercel agar mudah dibagikan.",
      ],
    },
  ];