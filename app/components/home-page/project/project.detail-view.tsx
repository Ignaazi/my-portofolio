"use client";

import { ExternalLink } from "lucide-react";
import { useId } from "react";
import type { ProjectItem } from "./project.data";
import { GoldTrophyStarIcon } from "./project.icons";

interface ProjectDetailViewProps {
  project: ProjectItem;
  isDarkMode: boolean;
  onBack: () => void;
}

// Ikon Custom "Clock" — Ukuran w-4 h-4
function CustomClockIcon() {
  const id = useId();
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      xmlnsXlink="http://www.w3.org/1999/xlink"
      version="1.1"
      id={`${id}-clock`}
      viewBox="0 0 392.533 392.533"
      xmlSpace="preserve"
      aria-hidden="true"
      focusable="false"
      className="w-4 h-4 shrink-0"
    >
      <path
        style={{ fill: "rgb(86, 172, 224)" }}
        d="M196.267,21.786c-96.194,0-174.481,78.287-174.481,174.481s78.287,174.481,174.481,174.481  s174.481-78.287,174.481-174.481S292.461,21.786,196.267,21.786z"
      />
      <path
        style={{ fill: "rgb(255, 255, 255)" }}
        d="M196.267,65.422c-72.145,0-130.844,58.699-130.844,130.844s58.764,130.844,130.844,130.844  s130.844-58.764,130.844-130.844S268.347,65.422,196.267,65.422z"
      />
      <path
        style={{ fill: "rgb(255, 193, 13)" }}
        d="M196.267,227.168c-17.002,0-30.901-13.834-30.901-30.901s13.834-30.901,30.901-30.901  c17.002,0,30.901,13.834,30.901,30.901S213.269,227.168,196.267,227.168z"
      />
      <g>
        <path
          style={{ fill: "rgb(25, 79, 130)" }}
          d="M196.267,0C87.984,0,0,87.984,0,196.267s87.984,196.267,196.267,196.267   s196.267-87.984,196.267-196.267S304.549,0,196.267,0z M196.267,370.747c-96.194,0-174.481-78.287-174.481-174.481   S100.073,21.786,196.267,21.786s174.481,78.287,174.481,174.481S292.461,370.747,196.267,370.747z"
        />
        <path
          style={{ fill: "rgb(25, 79, 130)" }}
          d="M196.267,43.572c-84.17,0-152.695,68.525-152.695,152.695s68.525,152.695,152.695,152.695   s152.695-68.525,152.695-152.695S280.436,43.572,196.267,43.572z M196.267,327.111c-72.145,0-130.844-58.699-130.844-130.844   S124.121,65.422,196.267,65.422s130.844,58.764,130.844,130.844S268.412,327.111,196.267,327.111z"
        />
        <path
          style={{ fill: "rgb(25, 79, 130)" }}
          d="M256.776,185.341h-49.584v-80.937c0-6.012-4.848-10.925-10.925-10.925   c-6.077,0-10.925,4.848-10.925,10.925v91.863c0,6.012,4.848,10.925,10.925,10.925h60.509c6.012,0,10.925-4.848,10.925-10.925   S262.788,185.341,256.776,185.341z"
        />
        <path
          style={{ fill: "rgb(25, 79, 130)" }}
          d="M222.061,244.493h-51.717c-6.012,0-10.925,4.848-10.925,10.925c0,6.012,4.848,10.925,10.925,10.925   h51.717c6.012,0,10.925-4.849,10.925-10.925C233.051,249.341,228.073,244.493,222.061,244.493z"
        />
      </g>
    </svg>
  );
}

// Ikon Custom "Worldwide Internet (WWW)" — Ukuran w-4 h-4
function WorldwideInternetIcon() {
  const id = useId();
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      xmlnsXlink="http://www.w3.org/1999/xlink"
      version="1.1"
      id={`${id}-1`}
      viewBox="0 0 371.911 371.911"
      xmlSpace="preserve"
      aria-hidden="true"
      focusable="false"
      className="w-4 h-4 shrink-0"
    >
      <path
        style={{ fill: "rgb(255, 255, 255)" }}
        d="M345.535,228.59c3.685-13.834,5.624-28.121,5.624-42.602c0-91.087-74.214-165.301-165.301-165.301  S20.622,94.901,20.622,185.988c0,14.481,2.004,28.768,5.624,42.602H345.535z"
      />
      <g>
        <path
          style={{ fill: "rgb(86, 172, 224)" }}
          d="M41.697,196.331c0.776,11.119,2.844,22.109,6.141,32.711h42.925   c-1.293-10.731-2.198-21.657-2.521-32.711H41.697z"
        />
        <path
          style={{ fill: "rgb(86, 172, 224)" }}
          d="M41.697,175.709h46.61c0.711-25.665,4.008-49.778,9.438-71.37   c-8.404-2.844-16.356-6.141-23.79-9.762C55.596,117.01,43.83,145.067,41.697,175.709z"
        />
        <path
          style={{ fill: "rgb(86, 172, 224)" }}
          d="M88.954,78.804c4.655,2.069,9.568,4.008,14.675,5.754c2.78-8.275,5.947-16.097,9.374-23.402   C104.339,66.198,96.323,72.081,88.954,78.804z"
        />
        <path
          style={{ fill: "rgb(86, 172, 224)" }}
          d="M175.58,117.98c-20.105-0.711-39.693-3.426-57.859-7.887c-4.978,19.911-8.016,42.214-8.727,65.552   h66.586V117.98z"
        />
        <path
          style={{ fill: "rgb(86, 172, 224)" }}
          d="M123.539,90.376c16.291,3.879,33.939,6.271,52.105,6.982V41.697   c-10.731,0.776-21.075,2.651-31.03,5.624C136.404,58.764,129.228,73.438,123.539,90.376z"
        />
        <path
          style={{ fill: "rgb(86, 172, 224)" }}
          d="M111.644,229.042h64v-32.711h-66.651C109.317,207.386,110.287,218.376,111.644,229.042z"
        />
        <path
          style={{ fill: "rgb(86, 172, 224)" }}
          d="M227.232,47.321c-9.956-2.974-20.299-4.913-30.966-5.624v55.661   c18.166-0.646,35.749-3.038,52.105-6.982C242.618,73.438,235.442,58.764,227.232,47.321z"
        />
        <path
          style={{ fill: "rgb(86, 172, 224)" }}
          d="M196.267,229.042h64c1.422-10.667,2.327-21.592,2.651-32.711h-66.651V229.042z"
        />
        <path
          style={{ fill: "rgb(86, 172, 224)" }}
          d="M196.267,117.98v57.665h66.586c-0.711-23.337-3.814-45.576-8.727-65.552   C235.96,114.554,216.372,117.269,196.267,117.98z"
        />
        <path
          style={{ fill: "rgb(86, 172, 224)" }}
          d="M258.909,61.156c3.426,7.305,6.529,15.063,9.374,23.337c5.107-1.745,9.956-3.685,14.675-5.754   C275.588,72.145,267.572,66.198,258.909,61.156z"
        />
        <path
          style={{ fill: "rgb(86, 172, 224)" }}
          d="M281.147,229.042h42.99c3.297-10.602,5.366-21.527,6.141-32.711h-46.61   C283.281,207.386,282.44,218.311,281.147,229.042z"
        />
        <path
          style={{ fill: "rgb(86, 172, 224)" }}
          d="M330.214,175.644c-2.198-30.642-13.964-58.699-32.323-81.131c-7.434,3.62-15.386,6.853-23.725,9.697   c5.43,21.721,8.727,45.77,9.438,71.37h46.61V175.644z"
        />
      </g>
      <path
        style={{ fill: "rgb(255, 193, 13)" }}
        d="M340.945,249.665H30.966c-5.689,0-10.343,4.655-10.343,10.343v80.873  c0,5.689,4.655,10.343,10.343,10.343h309.915c5.689,0,10.343-4.655,10.343-10.343v-80.873  C351.224,254.319,346.57,249.665,340.945,249.665z"
      />
      <g>
        <path
          style={{ fill: "rgb(25, 79, 130)" }}
          d="M371.911,185.988c0-102.529-83.394-185.923-185.923-185.923S0,83.459,0,185.988   c0,18.23,2.715,36.137,7.887,53.463C3.038,244.945,0,252.121,0,260.008v80.873c0,17.067,13.899,30.966,30.966,30.966h309.915   c17.067,0,30.966-13.899,30.966-30.966v-80.873c0-7.887-3.038-15.063-7.887-20.558   C369.196,222.125,371.911,204.218,371.911,185.988z M350.901,175.644h-67.297c-0.711-25.665-4.008-49.713-9.438-71.37   c15.709-5.301,29.931-12.024,41.891-20.105C336.032,109.77,348.703,141.317,350.901,175.644z M350.901,196.331   c-0.711,11.184-2.651,22.238-5.495,33.099c-1.487-0.259-2.909-0.388-4.461-0.388h-59.798c1.293-10.731,2.133-21.657,2.457-32.711   H350.901z M302.158,68.59c-9.826,6.271-21.269,11.572-33.875,15.903c-7.434-22.044-17.261-40.727-28.832-54.885   C263.24,37.754,284.638,51.2,302.158,68.59z M196.267,22.303c21.204,6.4,39.887,32,52.105,68.073   c-16.291,3.943-33.939,6.335-52.105,6.982V22.303z M196.267,117.98c20.105-0.711,39.693-3.426,57.859-7.887   c4.913,19.911,8.016,42.214,8.727,65.552h-66.586V117.98z M196.267,196.331h66.586c-0.323,11.119-1.228,22.044-2.651,32.711h-64   v-32.711H196.267z M175.644,22.303v75.055c-18.166-0.711-35.749-3.103-52.105-6.982C135.693,54.303,154.44,28.638,175.644,22.303z    M108.929,175.644c0.711-23.337,3.814-45.576,8.727-65.552c18.166,4.461,37.818,7.176,57.859,7.887v57.665H108.929z    M175.644,196.331v32.711h-64c-1.422-10.667-2.327-21.657-2.651-32.711H175.644z M132.461,29.673   c-11.572,14.158-21.398,32.84-28.832,54.885c-12.606-4.331-24.048-9.632-33.875-15.903C87.208,51.2,108.671,37.754,132.461,29.673z    M55.855,84.234c11.96,7.952,26.182,14.739,41.891,20.105c-5.43,21.657-8.727,45.77-9.438,71.37H21.01   C23.208,141.317,35.879,109.77,55.855,84.234z M90.764,229.042H30.966c-1.552,0-3.038,0.129-4.461,0.388   c-2.909-10.796-4.784-21.85-5.56-33.099h67.297C88.63,207.386,89.471,218.311,90.764,229.042z M351.224,340.945   c0,5.689-4.655,10.343-10.343,10.343H30.966c-5.689,0-10.343-4.655-10.343-10.343v-80.937c0-5.689,4.655-10.343,10.343-10.343   h309.915c5.689,0,10.343,4.655,10.343,10.343v80.873l0,0V340.945z"
        />
        <polygon
          style={{ fill: "rgb(25, 79, 130)" }}
          points="106.343,309.98 94.836,274.295 78.869,274.295 67.362,309.98 55.855,274.295    38.853,274.295 58.958,333.446 75.96,333.446 86.949,301.188 97.81,333.446 114.877,333.446 134.982,274.295 117.915,274.295"
        />
        <polygon
          style={{ fill: "rgb(25, 79, 130)" }}
          points="205.382,309.98 193.875,274.295 177.972,274.295 166.335,309.98 154.828,274.295    137.826,274.295 157.931,333.446 174.933,333.446 185.923,301.188 196.784,333.446 213.98,333.446 234.085,274.295    216.889,274.295"
        />
        <polygon
          style={{ fill: "rgb(25, 79, 130)" }}
          points="304.356,309.98 292.848,274.295 276.945,274.295 265.438,309.98 253.931,274.295    236.865,274.295 256.905,333.446 273.972,333.446 284.962,301.188 295.822,333.446 312.954,333.446 333.059,274.295    315.863,274.295"
        />
      </g>
    </svg>
  );
}

// Ikon Custom "Left Arrow" untuk Tombol Kembali — Ukuran diperbesar (w-5 h-5)
function LeftArrowIcon() {
  const id = useId();
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      xmlnsXlink="http://www.w3.org/1999/xlink"
      version="1.1"
      id={`${id}-back`}
      viewBox="0 0 504.8 504.8"
      xmlSpace="preserve"
      aria-hidden="true"
      focusable="false"
      className="w-5 h-5 shrink-0"
    >
      <polygon
        style={{ fill: "rgb(51, 165, 210)" }}
        points="272.4,384.418 500.4,384.418 500.4,124.418 272.4,124.418 272.4,39.618 4,252.418 272.4,465.218"
      />
      <polygon
        style={{ fill: "rgb(172, 217, 234)" }}
        points="41.2,252.418 252.4,86.818 252.4,144.418 480.4,144.418 480.4,364.418 252.4,364.418 252.4,418.018"
      />
      <path d="M272.4,469.218c-0.8,0-1.6-0.4-2.4-0.8L1.6,255.618c-0.8-0.8-1.6-2-1.6-3.2s0.4-2.4,1.6-3.2L270,36.418  c1.2-0.8,2.8-1.2,4.4-0.4c1.2,0.8,2.4,2,2.4,3.6v80.8h224c2.4,0,4,1.6,4,4v260c0,2.4-1.6,4-4,4h-224v76.8c0,1.6-0.8,2.8-2.4,3.6  C273.6,469.218,272.8,469.218,272.4,469.218z M10.4,252.418l258,204.4v-72.4c0-2.4,1.6-4,4-4h224v-252h-224c-2.4,0-4-1.6-4-4v-76.4  L10.4,252.418z" />
      <path d="M480.4,368.418h-228c-2.4,0-4-1.6-4-4s1.6-4,4-4h224v-212h-224c-2.4,0-4-1.6-4-4s1.6-4,4-4h228c2.4,0,4,1.6,4,4v220  C484.4,366.818,482.8,368.418,480.4,368.418z" />
      <path d="M252.4,422.018c-0.8,0-1.6-0.4-2.4-0.8l-166.4-130.4c-1.6-1.2-2-4-0.8-5.6s4-2,5.6-0.8l166.4,130.4c1.6,1.2,2,4,0.8,5.6  C254.8,421.618,253.6,422.018,252.4,422.018z" />
      <path d="M53.6,266.018c-0.8,0-1.6-0.4-2.4-0.8l-12-9.6c-0.8-0.8-1.6-2-1.6-3.2s0.4-2.4,1.6-3.2L250,83.618c1.6-1.2,4.4-1.2,5.6,0.8  s1.2,4.4-0.8,5.6L48,252.818l8,6.4c1.6,1.2,2,4,0.8,5.6C56,265.618,54.8,266.018,53.6,266.018z" />
      <path d="M252.4,148.418c-2.4,0-4-1.6-4-4v-57.6c0-2.4,1.6-4,4-4s4,1.6,4,4v57.6C256.4,146.818,254.8,148.418,252.4,148.418z" />
      <path d="M252.4,422.018c-2.4,0-4-1.6-4-4v-53.6c0-2.4,1.6-4,4-4s4,1.6,4,4v53.6C256.4,420.418,254.8,422.018,252.4,422.018z" />
    </svg>
  );
}

export function ProjectDetailView({
  project,
  isDarkMode,
  onBack,
}: ProjectDetailViewProps) {
  const cardClass = isDarkMode
    ? "bg-[#111c30] border-white/10 shadow-[0px_4px_16px_rgba(0,0,0,0.25)]"
    : "bg-white border-[#e6edf8] shadow-[0px_4px_16px_rgba(1,41,112,0.04)]";

  const textColor = isDarkMode ? "text-white" : "text-black";

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Padding dikecilkan (p-4 md:p-5) agar foto kiri-kanan lebih rapat ke tepi grid */}
      <article
        className={`w-full rounded-xl border ${cardClass} p-4 md:p-5 flex flex-col gap-4`}
      >
        {/* 1. Header Judul (Pojok Kiri, jarak dekat ke profil/tanggal) */}
        <header className="w-full text-left flex flex-col gap-2.5">
          <h1
            className={`text-2xl md:text-3xl font-extrabold tracking-tight leading-tight ${
              isDarkMode ? "text-white" : "text-[#012970]"
            }`}
          >
            {project.title}
          </h1>

          {/* 2. Baris Profil Author (Kiri) + Badge Best (Kanan) */}
          <div className="flex items-start sm:items-center justify-between gap-3">
            <div className="flex items-start sm:items-center gap-3 min-w-0">
              {/* Foto Profil dari /assets/aji.jpg */}
              <img
                src="/assets/aji.jpg"
                alt="Ajitech"
                className="w-10 h-10 rounded-full object-cover shrink-0 shadow-xs border border-black/10"
              />

              <div className="flex flex-col">
                <span className={`text-sm font-extrabold leading-tight ${textColor}`}>
                  Ajitech
                </span>

                {/* Mobile: turun ke bawah (flex-col), Desktop: sejajar (sm:flex-row) */}
                <div
                  className={`flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 text-xs mt-0.5 ${textColor}`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <CustomClockIcon />
                    {project.year || "10-07-2026"}
                  </span>
                  <span className="hidden sm:inline">•</span>
                  <span className="inline-flex items-center gap-1.5">
                    <WorldwideInternetIcon />
                    Project Website
                  </span>
                </div>
              </div>
            </div>

            {/* Badge Best di Pojok Kanan (Mobile: kecil, Desktop: gede) */}
            {project.isBest && (
              <div
                className={`flex items-center gap-1 md:gap-2 px-2.5 py-1 md:px-4 md:py-2 rounded-md md:rounded-lg text-xs md:text-sm font-extrabold tracking-wide shrink-0 ${
                  isDarkMode
                    ? "bg-white/5 text-amber-400 border border-white/10"
                    : "bg-white text-[#012970] border border-[#e0e9f7] shadow-xs md:shadow-sm"
                }`}
              >
                <span className="scale-90 md:scale-125 inline-flex">
                  <GoldTrophyStarIcon />
                </span>
                Best
              </div>
            )}
          </div>
        </header>

        {/* 3. Gambar Full Width Rapat Kiri-Kanan Kotak */}
        <div className="w-full overflow-hidden rounded-lg">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-auto object-cover block"
          />
        </div>

        {/* 4. Deskripsi Utama */}
        <section className="space-y-1.5">
          <h2 className={`text-sm font-extrabold uppercase tracking-wider ${textColor}`}>
            Tentang Project
          </h2>
          <p className={`text-sm md:text-base leading-relaxed whitespace-pre-line ${textColor}`}>
            {project.description}
          </p>
        </section>

        {/* 5. Fitur Utama (jika diisi di project.data.ts) */}
        {project.features && project.features.length > 0 && (
          <section className="space-y-1.5">
            <h2 className={`text-sm font-extrabold uppercase tracking-wider ${textColor}`}>
              Fitur Utama
            </h2>
            <ul className={`list-disc list-inside space-y-1.5 text-sm md:text-base leading-relaxed ${textColor}`}>
              {project.features.map((feat, idx) => (
                <li key={idx}>{feat}</li>
              ))}
            </ul>
          </section>
        )}

        {/* 6. Tech Stack */}
        <section className="space-y-2.5">
          <h2 className={`text-sm font-extrabold uppercase tracking-wider ${textColor}`}>
            Tech Stack
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {project.techIcons.map((iconUrl, idx) => (
              <div
                key={idx}
                className={`w-10 h-10 rounded-lg border flex items-center justify-center p-2 ${
                  isDarkMode
                    ? "bg-white/5 border-white/10"
                    : "bg-[#f8fafc] border-[#e6edf8]"
                }`}
              >
                <img
                  src={iconUrl}
                  alt="tech icon"
                  className="w-full h-full object-contain"
                />
              </div>
            ))}
          </div>
        </section>

      {/* 7. Tombol Kembali (Kiri) & Kunjungi Website (Kanan) — Tetap Sejajar di Mobile */}
      <div className="pt-2 flex items-center justify-between gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-extrabold text-xs sm:text-sm px-3 py-2 sm:px-3.5 sm:py-2 rounded-lg shadow-sm transition-all duration-200 active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
          >
            <span className="scale-90 sm:scale-100 inline-flex">
              <LeftArrowIcon />
            </span>
            Back
          </button>

          {project.previewLink && (
            <a
              href={project.previewLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs sm:text-sm px-3 py-2 sm:px-3.5 sm:py-2 rounded-lg shadow-sm transition-all duration-200 active:scale-95 whitespace-nowrap shrink-0"
            >
              Open Website
              <ExternalLink className="w-4 h-4 sm:w-[18px] sm:h-[18px] shrink-0" />
            </a>
          )}
        </div>
      </article>
    </div>
  );
}