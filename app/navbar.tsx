"use client";

import { ChevronDown, Menu, Search } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

interface NavbarProps {
  isDarkMode: boolean;
  setIsDarkMode: (value: boolean) => void;
  isSidebarCollapsed: boolean;
  setIsSidebarCollapsed: (value: boolean) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (value: boolean) => void;
  currentLang?: { code: string; name: string; flag: string };
  setCurrentLang?: (lang: { code: string; name: string; flag: string }) => void;
}

// ==================== CUSTOM SVG ICONS (TEMA COMMUNITY COMMENTS) ====================

// 1. Ikon Pesan / Komentar (SVG Asli, ukuran diperbesar ke w-6 h-6)
function CommunityMessageIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 1024 1024"
      className="w-6 h-6 shrink-0"
      aria-hidden="true"
    >
      <path d="M697.4976 158.3104h-470.528c-48.3328 0-87.552 39.168-87.552 87.552v484.7104c0 16.64 18.688 26.368 32.3584 16.8448l91.392-63.7952h434.3296c48.3328 0 87.552-39.168 87.552-87.552v-350.208c0-48.3328-39.2192-87.552-87.552-87.552z" fill="#ECD300" />
      <path d="M84.5824 393.3184c-8.4992 0-15.36-6.8608-15.36-15.36V348.672c0-8.4992 6.8608-15.36 15.36-15.36s15.36 6.8608 15.36 15.36v29.2864c0 8.4992-6.8608 15.36-15.36 15.36z" fill="#333333" />
      <path d="M720.2816 161.3824v406.6304c0 28.4672-3.7888 100.608-49.664 108.032 61.1328 0.512 114.432-16.5376 114.432-116.1728V245.8624c0-40.448-27.4944-74.3936-64.768-84.48z" fill="#E8A200" />
      <path d="M105.1648 766.4128c-5.6832 0-11.3664-1.3312-16.64-4.096a35.76832 35.76832 0 0 1-19.3024-31.8464V437.7088c0-8.4992 6.8608-15.36 15.36-15.36s15.36 6.8608 15.36 15.36v292.8128c0 2.7648 1.7408 4.0448 2.816 4.608 1.024 0.5632 3.1232 1.2288 5.376-0.3584l102.0928-71.2704c2.56-1.792 5.632-2.7648 8.8064-2.7648h470.9376c43.9808 0 79.7696-35.7888 79.7696-79.7696v-380.416c0-43.9808-35.7888-79.7696-79.7696-79.7696H179.6608c-43.9808 0-79.7696 35.7888-79.7696 79.7696V255.488c0 8.4992-6.8608 15.36-15.36 15.36s-15.36-6.8608-15.36-15.36V200.5504c0-60.928 49.5616-110.4896 110.4896-110.4896h510.2592c60.928 0 110.4896 49.5616 110.4896 110.4896v380.416c0 60.928-49.5616 110.4896-110.4896 110.4896H223.8464l-98.0992 68.5056a35.98848 35.98848 0 0 1-20.5824 6.4512z" fill="#333333" />
      <path d="M847.5648 311.0912v291.1744c0 75.8272-61.44 137.2672-137.2672 137.2672H218.5728v24.1152c0 49.7152 40.2944 90.0096 90.0096 90.0096h498.3808l99.7888 67.6352c13.6704 9.2672 32.1024-0.512 32.1024-17.0496V405.9648c0-51.2-40.5504-92.8768-91.2896-94.8736z" fill="#FFAC48" />
      <path d="M938.8544 405.9648c0-41.0112-26.0096-75.8272-62.4128-89.1392v409.856c0 50.8416 5.4784 126.9248-77.6192 126.9248h8.1408l99.7888 67.6352c13.6704 9.2672 32.1024-0.512 32.1024-17.0496V405.9648z" fill="#FC992D" />
      <path d="M918.272 940.1856c-7.0656 0-14.08-2.0992-20.1728-6.1952l-95.8464-64.9728h-147.6096c-8.4992 0-15.36-6.8608-15.36-15.36s6.8608-15.36 15.36-15.36h152.32c3.072 0 6.0928 0.9216 8.6016 2.6624l99.7888 67.6352c2.2528 1.536 4.3008 0.8192 5.376 0.3072s2.7648-1.8944 2.7648-4.608V406.016c0-37.4272-25.5488-68.8128-60.5696-77.3632v273.6128c0 84.1728-68.4544 152.6272-152.6272 152.6272H233.9328v8.7552c0 41.1648 33.4848 74.6496 74.6496 74.6496h264.96c8.4992 0 15.36 6.8608 15.36 15.36s-6.8608 15.36-15.36 15.36H308.5824c-58.112 0-105.3696-47.2576-105.3696-105.3696v-24.1152c0-8.4992 6.8608-15.36 15.36-15.36h491.7248c67.2256 0 121.9072-54.6816 121.9072-121.9072V311.0912c0-4.1984 1.6896-8.192 4.7104-11.0592 3.0208-2.9184 7.168-4.352 11.264-4.2496 59.4944 2.3552 106.0352 50.7904 106.0352 110.2848v498.2272c0 13.312-7.3216 25.4976-19.0976 31.744-5.3248 2.7648-11.0592 4.1472-16.8448 4.1472z" fill="#333333" />
      <path d="M222.7712 392.0384m-45.6704 0a45.6704 45.6704 0 1 0 91.3408 0 45.6704 45.6704 0 1 0-91.3408 0Z" fill="#76BFFF" />
      <path d="M429.4656 392.0384m-45.6704 0a45.6704 45.6704 0 1 0 91.3408 0 45.6704 45.6704 0 1 0-91.3408 0Z" fill="#76BFFF" />
      <path d="M636.1088 392.0384m-45.6704 0a45.6704 45.6704 0 1 0 91.3408 0 45.6704 45.6704 0 1 0-91.3408 0Z" fill="#76BFFF" />
      <path d="M222.7712 453.0688c-33.6384 0-61.0304-27.392-61.0304-61.0304s27.392-61.0304 61.0304-61.0304S283.8016 358.4 283.8016 392.0384s-27.3408 61.0304-61.0304 61.0304z m0-91.3408c-16.6912 0-30.3104 13.568-30.3104 30.3104 0 16.6912 13.568 30.3104 30.3104 30.3104 16.6912 0 30.3104-13.568 30.3104-30.3104 0-16.6912-13.568-30.3104-30.3104-30.3104zM429.5168 453.0688c-33.6384 0-61.0304-27.392-61.0304-61.0304s27.392-61.0304 61.0304-61.0304S490.5472 358.4 490.5472 392.0384c-0.0512 33.6384-27.392 61.0304-61.0304 61.0304z m0-91.3408c-16.6912 0-30.3104 13.568-30.3104 30.3104 0 16.6912 13.568 30.3104 30.3104 30.3104 16.6912 0 30.3104-13.568 30.3104-30.3104-0.0512-16.6912-13.6192-30.3104-30.3104-30.3104zM636.1088 453.0688c-33.6384 0-61.0304-27.392-61.0304-61.0304s27.392-61.0304 61.0304-61.0304 61.0304 27.392 61.0304 61.0304-27.392 61.0304-61.0304 61.0304z m0-91.3408c-16.6912 0-30.3104 13.568-30.3104 30.3104 0 16.6912 13.568 30.3104 30.3104 30.3104 16.6912 0 30.3104-13.568 30.3104-30.3104 0-16.6912-13.568-30.3104-30.3104-30.3104z" fill="#333333" />
      <path d="M186.8288 290.1504a12.8 12.8 0 0 1-12.8-12.8v-28.3136c0-23.808 19.3536-43.2128 43.2128-43.2128h97.6896a12.8 12.8 0 0 1 0 25.6H217.2416c-9.6768 0-17.6128 7.8848-17.6128 17.6128v28.3136a12.8 12.8 0 0 1-12.8 12.8zM383.8464 231.424h-21.1968a12.8 12.8 0 0 1 0-25.6h21.1968a12.8 12.8 0 0 1 0 25.6zM458.5984 802.7136H359.5776a12.8 12.8 0 0 1 0-25.6h99.0208a12.8 12.8 0 0 1 0 25.6zM306.0224 802.7136h-14.592a12.8 12.8 0 0 1 0-25.6h14.592a12.8 12.8 0 0 1 0 25.6z" fill="#FFFFFF" />
    </svg>
  );
}

// 2. Ikon Lonceng Notifikasi (Ukuran diperbesar ke w-6 h-6)
function BellNotificationIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 1024 1024"
      className="w-6 h-6 shrink-0"
      aria-hidden="true"
    >
      {/* Pengait Atas */}
      <circle cx="512" cy="148" r="68" fill="#FFAC48" stroke="#333333" strokeWidth="36" />
      {/* Bandul Bawah */}
      <path d="M400 816a112 112 0 0 0 224 0z" fill="#FFAC48" stroke="#333333" strokeWidth="36" strokeLinejoin="round" />
      {/* Badan Lonceng Utama */}
      <path
        d="M512 192c-168 0-296 132-296 300v168l-80 104c-16 20-2 52 24 52h704c26 0 40-32 24-52l-80-104V492c0-168-128-300-296-300z"
        fill="#ECD300"
      />
      {/* Bayangan Kanan (Shading Oranye/Kuning Tua) */}
      <path
        d="M620 212c100 50 156 154 156 280v168l80 104c12 15 4 38-12 46h20c26 0 40-32 24-52l-80-104V492c0-130-78-236-188-280z"
        fill="#E8A200"
      />
      {/* Highlight Putih */}
      <path
        d="M320 480c0-100 68-184 160-200"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="32"
        strokeLinecap="round"
      />
      <circle cx="320" cy="560" r="18" fill="#FFFFFF" />
      {/* Outline Utama #333333 */}
      <path
        d="M512 192c-168 0-296 132-296 300v168l-80 104c-16 20-2 52 24 52h704c26 0 40-32 24-52l-80-104V492c0-168-128-300-296-300z"
        fill="none"
        stroke="#333333"
        strokeWidth="36"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// 3. Ikon Matahari / Light Mode (Lebih tebal & garis jelas terlihat di Dark Mode)
function SunThemeIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 1024 1024"
      className="w-6 h-6 shrink-0"
      aria-hidden="true"
    >
      {/* Sinar Matahari Kapsul Tebal (Terlihat jelas di background gelap) */}
      <g fill="#FFAC48" stroke="#1e293b" strokeWidth="28" strokeLinejoin="round">
        <rect x="468" y="48" width="88" height="148" rx="44" />
        <rect x="468" y="828" width="88" height="148" rx="44" />
        <rect x="48" y="468" width="148" height="88" rx="44" />
        <rect x="828" y="468" width="148" height="88" rx="44" />
        <rect x="468" y="48" width="88" height="148" rx="44" transform="rotate(45 512 512)" />
        <rect x="468" y="48" width="88" height="148" rx="44" transform="rotate(135 512 512)" />
        <rect x="468" y="48" width="88" height="148" rx="44" transform="rotate(225 512 512)" />
        <rect x="468" y="48" width="88" height="148" rx="44" transform="rotate(315 512 512)" />
      </g>
      {/* Lingkaran Matahari Utama */}
      <circle cx="512" cy="512" r="248" fill="#ECD300" />
      {/* Bayangan Oranye */}
      <path d="M512 264a248 248 0 0 1 0 496 190 248 0 0 0 0-496z" fill="#E8A200" />
      {/* Highlight Putih */}
      <path d="M368 468a148 148 0 0 1 116-108" fill="none" stroke="#FFFFFF" strokeWidth="36" strokeLinecap="round" />
      <circle cx="364" cy="548" r="20" fill="#FFFFFF" />
      {/* Outline Utama */}
      <circle cx="512" cy="512" r="248" fill="none" stroke="#1e293b" strokeWidth="36" />
    </svg>
  );
}

// 4. Ikon Bulan / Dark Mode (Bentuk lebih gemuk/berisi & outline tegas)
function MoonThemeIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 1024 1024"
      className="w-6 h-6 shrink-0"
      aria-hidden="true"
    >
      {/* Bulan Sabit Gemuk & Berisi */}
      <path
        d="M520 112c-226 0-408 182-408 408s182 408 408 408c166 0 308-98 372-240-44 20-92 32-144 32-186 0-336-150-336-336 0-108 50-204 128-266-6-4-14-6-20-6z"
        fill="#76BFFF"
      />
      {/* Bayangan Biru Lebih Tua di sisi bawah */}
      <path
        d="M520 928c166 0 308-98 372-240-44 20-92 32-144 32-136 0-252-80-306-196 14 216 148 344 78 404z"
        fill="#4A9EFF"
        opacity="0.45"
      />
      {/* Highlight Putih */}
      <path
        d="M276 520c0-132 76-248 188-300"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="36"
        strokeLinecap="round"
      />
      <circle cx="288" cy="624" r="22" fill="#FFFFFF" />
      {/* Bintang Kecil Kuning */}
      <circle cx="772" cy="248" r="56" fill="#ECD300" stroke="#333333" strokeWidth="32" />
      <circle cx="644" cy="404" r="34" fill="#FFAC48" stroke="#333333" strokeWidth="28" />
      {/* Outline Utama Bulan */}
      <path
        d="M520 112c-226 0-408 182-408 408s182 408 408 408c166 0 308-98 372-240-44 20-92 32-144 32-186 0-336-150-336-336 0-108 50-204 128-266-6-4-14-6-20-6z"
        fill="none"
        stroke="#333333"
        strokeWidth="38"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Navbar({
  isDarkMode,
  setIsDarkMode,
  isSidebarCollapsed,
  setIsSidebarCollapsed,
  isMobileOpen,
  setIsMobileOpen,
  currentLang,
  setCurrentLang,
}: NavbarProps) {
  // State cadangan lokal jika di parent belum didefinisikan
  const [localLang, setLocalLang] = useState({
    code: "ID",
    name: "Indonesia",
    flag: "https://flagcdn.com/w40/id.png",
  });

  const activeLang = currentLang || localLang;
  const handleLangChange = setCurrentLang || setLocalLang;

  // State untuk mengontrol dropdown utilitas
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isMessageOpen, setIsMessageOpen] = useState(false);

  // State untuk badge merah (otomatis true saat refresh, jadi false saat diklik)
  const [hasUnreadNotif, setHasUnreadNotif] = useState(true);
  const [hasUnreadMessage, setHasUnreadMessage] = useState(true);

  // Ditambahkan properti googleCode agar klop dengan skrip Google Translate di layout
  const languages = [
    {
      code: "ID",
      name: "Indonesia",
      flag: "https://flagcdn.com/w40/id.png",
      googleCode: "id",
    },
    {
      code: "EN",
      name: "English",
      flag: "https://flagcdn.com/w40/us.png",
      googleCode: "en",
    },
    {
      code: "JP",
      name: "Japan",
      flag: "https://flagcdn.com/w40/jp.png",
      googleCode: "ja",
    },
  ];

  // Efek untuk membaca bahasa aktif dari Cookie Google saat web pertama kali dibuka
  useEffect(() => {
    const getCookie = (name: string) => {
      const value = `; ${document.cookie}`;
      const parts = value.split(`; ${name}=`);
      if (parts.length === 2) return parts.pop()?.split(";").shift();
    };

    const googTrans = getCookie("googtrans");
    if (googTrans) {
      const langTarget = googTrans.split("/").pop()?.toUpperCase();
      const matchedLang = languages.find((l) => l.code === langTarget);
      if (matchedLang) {
        handleLangChange({
          code: matchedLang.code,
          name: matchedLang.name,
          flag: matchedLang.flag,
        });
      }
    }
  }, []);

  // FUNGSI AUTO-TRANSLATE GLOBAL (Sistem Paksa Cookie + DOM Trigger)
  const triggerGoogleTranslate = (langCode: string) => {
    const domain =
      window.location.hostname === "localhost"
        ? ""
        : `; domain=.${window.location.hostname}`;
    document.cookie = `googtrans=/id/${langCode}; path=/${domain}`;
    document.cookie = `googtrans=/id/${langCode}; path=/`;

    let attempts = 0;
    const runTranslate = () => {
      const selectEl = document.querySelector(
        ".goog-te-combo"
      ) as HTMLSelectElement;
      if (selectEl) {
        selectEl.value = langCode;
        selectEl.dispatchEvent(new Event("change"));
        setTimeout(() => {
          window.location.reload();
        }, 150);
      } else if (attempts < 10) {
        attempts++;
        setTimeout(runTranslate, 200);
      } else {
        window.location.reload();
      }
    };

    runTranslate();
  };

  // Data untuk popup (masing-masing 1 item)
  const notifications = [
    { id: 1, text: "Ajitech website portofolio V1.0.0" },
  ];

  const messages = [
    { id: 1, from: "Muhammad Ignazi", text: "Happy All, Have a nice day !!!" },
  ];

  const searchPlaceholders: Record<string, string> = {
    ID: "Pencaharian...",
    EN: "Search...",
    JP: "プロジェクト、履歴、ユーザーを検索...",
  };

  const niceAdminBorder = isDarkMode ? "border-white/10" : "border-[#e0e9f7]";

  // Class reusable untuk ujung segitiga (panah ke atas) di dropdown
  const triangleArrowClass = `absolute -top-[7px] w-3 h-3 rotate-45 border-l border-t ${
    isDarkMode ? "bg-slate-900" : "bg-white"
  } ${niceAdminBorder}`;

  return (
    <nav
      className={`fixed top-0 right-0 h-16 z-40 flex items-center justify-between px-4 sm:px-6 border-b transition-all duration-300 ${
        isDarkMode ? "bg-[#111c30] shadow-lg" : "bg-white shadow-xs"
      } ${niceAdminBorder} ${
        isSidebarCollapsed ? "left-0 md:left-20" : "left-0 md:left-64"
      }`}
    >
      {/* ==================== SISI KIRI: HAMBURGER & SEARCH ==================== */}
      <div className="flex items-center gap-3 sm:gap-4 flex-1 mr-3 sm:mr-4">
        {/* Desktop Hamburger */}
        <button
          type="button"
          onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          className={`hidden md:block p-2 rounded-sm border transition-all active:scale-95 shrink-0 ${
            isDarkMode
              ? "text-slate-200 bg-slate-900 hover:border-orange-500"
              : "text-slate-800 bg-white hover:border-orange-500"
          } ${niceAdminBorder}`}
        >
          <Menu size={16} className="stroke-[2.5]" />
        </button>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className={`block md:hidden p-2 rounded-sm border transition-all active:scale-95 shrink-0 ${
            isDarkMode
              ? "text-slate-200 bg-slate-900 hover:border-orange-500"
              : "text-slate-800 bg-white hover:border-orange-500"
          } ${niceAdminBorder}`}
        >
          <Menu size={16} className="stroke-[2.5]" />
        </button>

        {/* SEARCH BAR */}
        <div className="relative max-w-xs w-full hidden sm:block">
          <input
            type="text"
            placeholder={
              searchPlaceholders[activeLang.code] || searchPlaceholders.ID
            }
            className={`w-full py-2 pl-3 pr-9 rounded-sm border text-xs font-bold outline-none transition-all ${
              isDarkMode
                ? "bg-slate-900 text-white focus:border-orange-500"
                : "bg-white text-slate-800 focus:border-orange-500"
            } ${niceAdminBorder}`}
          />
          <Search
            size={14}
            className={`absolute right-3 top-1/2 -translate-y-1/2 stroke-[2.5] ${
              isDarkMode ? "text-slate-400" : "text-slate-800"
            }`}
          />
        </div>
      </div>

      {/* ==================== SISI KANAN: UTILITIES & PROFIL ==================== */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        {/* 1. TRANSLATE BAHASA DROPDOWN (Ukuran bendera diperbesar sedikit) */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setIsLangOpen(!isLangOpen);
              setIsNotifOpen(false);
              setIsMessageOpen(false);
            }}
            className={`flex items-center gap-2 px-3 h-9 rounded-sm border text-xs font-bold uppercase tracking-wider transition-all ${
              isDarkMode
                ? "bg-slate-900 text-white hover:border-orange-500"
                : "bg-white text-slate-800 hover:border-orange-500"
            } ${niceAdminBorder}`}
          >
            <img
              src={activeLang.flag}
              alt={activeLang.name}
              className={`w-5 h-auto object-cover rounded-[1px] border ${niceAdminBorder}`}
            />
            <span>{activeLang.code}</span>
            <ChevronDown
              size={14}
              className={`transition-transform duration-200 ${
                isLangOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {isLangOpen && (
            <div
              className={`absolute right-0 mt-3 w-36 rounded-sm border shadow-xl z-50 ${
                isDarkMode
                  ? "bg-slate-900 text-slate-200"
                  : "bg-white text-slate-800"
              } ${niceAdminBorder}`}
            >
              {/* Ujung Segitiga */}
              <div className={`${triangleArrowClass} right-6`} />

              <div className="relative z-10 overflow-hidden rounded-sm">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => {
                      handleLangChange({
                        code: lang.code,
                        name: lang.name,
                        flag: lang.flag,
                      });
                      triggerGoogleTranslate(lang.googleCode);
                      setIsLangOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2 text-left text-xs font-bold transition-colors ${
                      isDarkMode
                        ? "hover:bg-white/5"
                        : "hover:bg-slate-50 hover:text-orange-500"
                    }`}
                  >
                    <img
                      src={lang.flag}
                      alt={lang.name}
                      className={`w-5 h-auto border ${niceAdminBorder}`}
                    />
                    <span>{lang.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 2. ICON LONCENG (NOTIFIKASI) */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setIsNotifOpen(!isNotifOpen);
              setIsLangOpen(false);
              setIsMessageOpen(false);
              setHasUnreadNotif(false);
            }}
            className={`p-1 h-9 w-9 flex items-center justify-center rounded-sm border transition-all active:scale-95 ${
              isDarkMode
                ? "bg-slate-900 hover:border-orange-500"
                : "bg-white hover:border-orange-500"
            } ${niceAdminBorder}`}
          >
            <BellNotificationIcon />
          </button>

          {hasUnreadNotif && notifications.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-[#ff4d6d] text-white text-[9px] font-sans font-black w-4 h-4 flex items-center justify-center rounded-full">
              {notifications.length}
            </span>
          )}

          {isNotifOpen && (
            <div
              className={`fixed left-4 right-4 top-16 mt-2 sm:mt-3 sm:absolute sm:left-auto sm:top-auto sm:right-0 sm:w-72 rounded-sm border shadow-xl z-50 text-xs font-sans ${
                isDarkMode
                  ? "bg-slate-900 text-slate-200"
                  : "bg-white text-slate-800"
              } ${niceAdminBorder}`}
            >
              {/* Ujung Segitiga (tampil di mobile & desktop) */}
              <div className={`${triangleArrowClass} right-[8.5rem] sm:right-3`} />

              <div className="relative z-10 overflow-hidden rounded-sm">
                <div
                  className={`px-4 py-2.5 flex items-center justify-between border-b ${niceAdminBorder}`}
                >
                  <span className="font-bold text-xs">Notifikasi</span>
                  {hasUnreadNotif && (
                    <span className="text-[10px] font-semibold text-orange-500">
                      {notifications.length} baru
                    </span>
                  )}
                </div>
                <div className="divide-y divide-slate-100 dark:divide-white/5">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`px-4 py-3 flex items-start gap-2.5 transition-colors cursor-pointer ${
                        isDarkMode ? "hover:bg-white/5" : "hover:bg-slate-50"
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-1.5 shrink-0" />
                      <div className="space-y-0.5">
                        <p className="font-medium leading-snug">{n.text}</p>
                        <p className="text-[10px] text-slate-400">Baru saja</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 3. ICON PESAN (MAIL) */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setIsMessageOpen(!isMessageOpen);
              setIsLangOpen(false);
              setIsNotifOpen(false);
              setHasUnreadMessage(false);
            }}
            className={`p-1 h-9 w-9 flex items-center justify-center rounded-sm border transition-all active:scale-95 ${
              isDarkMode
                ? "bg-slate-900 hover:border-orange-500"
                : "bg-white hover:border-orange-500"
            } ${niceAdminBorder}`}
          >
            <CommunityMessageIcon />
          </button>

          {hasUnreadMessage && messages.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-[#ff4d6d] text-white text-[9px] font-sans font-black w-4 h-4 flex items-center justify-center rounded-full">
              {messages.length}
            </span>
          )}

          {isMessageOpen && (
            <div
              className={`fixed left-4 right-4 top-16 mt-2 sm:mt-3 sm:absolute sm:left-auto sm:top-auto sm:right-0 sm:w-72 rounded-sm border shadow-xl z-50 text-xs font-sans ${
                isDarkMode
                  ? "bg-slate-900 text-slate-200"
                  : "bg-white text-slate-800"
              } ${niceAdminBorder}`}
            >
              {/* Ujung Segitiga (tampil di mobile & desktop) */}
              <div className={`${triangleArrowClass} right-[5.75rem] sm:right-3`} />

              <div className="relative z-10 overflow-hidden rounded-sm">
                <div
                  className={`px-4 py-2.5 flex items-center justify-between border-b ${niceAdminBorder}`}
                >
                  <span className="font-bold text-xs">Pesan</span>
                  {hasUnreadMessage && (
                    <span className="text-[10px] font-semibold text-blue-500">
                      {messages.length} baru
                    </span>
                  )}
                </div>
                <div className="divide-y divide-slate-100 dark:divide-white/5">
                  {messages.map((m) => (
                    <div
                      key={m.id}
                      className={`px-4 py-3 flex items-start gap-3 transition-colors cursor-pointer ${
                        isDarkMode ? "hover:bg-white/5" : "hover:bg-slate-50"
                      }`}
                    >
                      <div className="w-7 h-7 rounded-full overflow-hidden border border-orange-500/50 shrink-0">
                        <Image
                          src="/assets/aji.jpg"
                          alt={m.from}
                          width={28}
                          height={28}
                          className="w-full h-full object-cover"
                          unoptimized
                        />
                      </div>
                      <div className="space-y-0.5 min-w-0">
                        <div className="font-bold text-[11px] truncate">
                          {m.from}
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                          {m.text}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 4. MODE GELAP / TERANG BUTTON */}
        <button
          type="button"
          onClick={() => setIsDarkMode(!isDarkMode)}
          className={`p-1 h-9 w-9 flex items-center justify-center rounded-sm border transition-all active:scale-95 ${
            isDarkMode
              ? "bg-slate-900 hover:border-orange-500"
              : "bg-white hover:border-orange-500"
          } ${niceAdminBorder}`}
        >
          {isDarkMode ? <SunThemeIcon /> : <MoonThemeIcon />}
        </button>

        {/* 5. AVATAR FOTO PROFIL */}
        <div className="flex items-center pl-1 shrink-0">
          <div className="w-8 h-8 rounded-full bg-slate-100 border border-orange-500 overflow-hidden relative shadow-xs">
            <Image
              src="/assets/aji.jpg"
              alt="M. Ignazi"
              width={32}
              height={32}
              className="w-full h-full object-cover"
              priority
              unoptimized
            />
          </div>
        </div>
      </div>
    </nav>
  );
}