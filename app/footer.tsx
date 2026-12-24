"use client";

import Image from "next/image";

interface FooterProps {
  isDarkMode: boolean;
}

export default function Footer({ isDarkMode }: FooterProps) {
  return (
    <footer className="relative w-full shrink-0 mt-auto bg-transparent pointer-events-none select-none">
      {/* 
        Container pembungkus tanpa overflow-hidden agar ujung gunungan tetap utuh.
        Menggunakan flex items-end agar ornamen menempel pas di dasar halaman.
      */}
      <div className="relative w-full flex items-end drop-shadow-[0_-2px_8px_rgba(249,115,22,0.12)]">
        {/* Gambar Ornamen Batik & Wayang Ultra-Wide (Rasio 8:1) */}
        <Image
          src="/assets/footer.png"
          alt="Footer Wayang Batik"
          width={1920}
          height={240}
          className="w-full h-auto block"
          priority
          unoptimized
        />

        {/* Teks Copyright: posisi agak ke atas & warna hitam */}
        <div className="absolute inset-x-0 bottom-5 sm:bottom-7 md:bottom-9 z-10 flex justify-center pointer-events-auto">
          <p
            className={`text-[9px] sm:text-[11px] md:text-xs font-semibold tracking-wider uppercase ${
              isDarkMode ? "text-white" : "text-black"
            }`}
          >
            © 2026 Copyright By <span className="font-black">Ajitech</span>
          </p>
        </div>
      </div>
    </footer>
  );
}