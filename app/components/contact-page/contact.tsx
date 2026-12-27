"use client";

import { AlertCircle, CheckCircle2, ChevronDown, Send } from "lucide-react";
import { useId, useState } from "react";

interface ContactProps {
  isDarkMode: boolean;
  onBack?: () => void;
}

// Ikon Custom "Left Arrow" untuk Tombol Kembali (sama dengan BlogDetail)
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

function ContactHeaderIcon() {
  return (
    <svg
      version="1.1"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      xmlSpace="preserve"
      aria-hidden="true"
      className="w-11 h-11 sm:w-14 sm:h-14 shrink-0"
    >
      <g strokeWidth="0" />
      <g strokeLinecap="round" strokeLinejoin="round" />
      <g>
        <path
          style={{ fill: "#9c5cc7" }}
          d="M362.042,245.93H145.794c-21.92,0-39.752,17.832-39.752,39.752v202.468 c0,13.152,10.699,23.851,23.851,23.851h248.05c13.152,0,23.851-10.699,23.851-23.851V285.681 C401.794,263.762,383.961,245.93,362.042,245.93z"
        />
        <path
          style={{ fill: "#e27af0" }}
          d="M362.042,245.93h-40.282l-55.524,79.977c-6.38,7.716-18.219,7.685-24.56-0.064l-55.601-79.913 h-40.282c-21.955,0-39.752,17.797-39.752,39.752v202.468c0,13.172,10.679,23.851,23.851,23.851h248.05 c13.172,0,23.851-10.679,23.851-23.851V285.681C401.794,263.727,383.996,245.93,362.042,245.93z"
        />
        <path
          style={{ fill: "#F2F2F2" }}
          d="M260.41,312.991l49.866-67.061H199.502l48.07,66.954C250.711,317.257,257.198,317.311,260.41,312.991 z"
        />
        <path
          style={{ fill: "#9c5cc7" }}
          d="M141.554,488.149V285.681c0-21.92,17.832-39.752,39.752-39.752h-35.511 c-21.92,0-39.752,17.832-39.752,39.752v202.468c0,13.152,10.699,23.851,23.851,23.851h35.511 C152.253,512,141.554,501.301,141.554,488.149z"
        />
        <path
          style={{ fill: "#F7EDBC" }}
          d="M311.16,0H196.676c-21.92,0-39.752,17.832-39.752,39.752v107.006 c0,53.704,43.182,97.716,96.26,98.109c0.248,0.001,0.493,0.002,0.741,0.002c25.775,0,50.015-9.982,68.322-28.154 c18.485-18.348,28.666-42.796,28.666-68.84V39.75C350.912,17.832,333.079,0,311.16,0z"
        />
        <path
          style={{ fill: "#FFD652" }}
          d="M190.316,146.757V39.752C190.316,17.832,208.148,0,230.067,0h-33.391 c-21.92,0-39.752,17.832-39.752,39.752v107.006c0,53.704,43.182,97.716,96.26,98.109c0.248,0.001,0.493,0.002,0.741,0.002 c5.671,0,11.262-0.511,16.737-1.459C225.131,235.377,190.316,194.978,190.316,146.757z"
        />
        <path
          style={{ fill: "#B2B2B2" }}
          d="M311.16,0H196.676c-21.92,0-39.752,17.832-39.752,39.752v78.443c0,2.719,1.391,5.25,3.686,6.71 c1.295,0.824,2.777,1.24,4.266,1.24c1.148,0,2.301-0.249,3.374-0.752l130.282-61.07l38.46,43.704 c2.185,2.484,5.679,3.354,8.775,2.187c3.094-1.168,5.143-4.13,5.143-7.438V39.752C350.912,17.832,333.079,0,311.16,0z"
        />
        <path
          style={{ fill: "#808080" }}
          d="M190.316,39.752C190.316,17.832,208.148,0,230.067,0h-33.391c-21.92,0-39.752,17.832-39.752,39.752 v78.443c0,2.719,1.391,5.25,3.686,6.71c1.295,0.824,2.777,1.24,4.266,1.24c1.148,0,2.301-0.249,3.374-0.752l22.067-10.344V39.752 H190.316z"
        />
        <path
          style={{ fill: "#FFD652" }}
          d="M423.525,203.528c-16.024,0-31.742,5.149-44.653,14.564l-38.942-5.99 c-2.988-0.463-5.979,0.815-7.716,3.29c-1.737,2.474-1.921,5.72-0.472,8.374l18.921,34.688c-1.946,6.789-2.931,13.792-2.931,20.868 c0,41.792,34.001,75.793,75.793,75.793s75.793-34.001,75.793-75.793S465.317,203.528,423.525,203.528z"
        />
        <path
          style={{ fill: "#FB9D46" }}
          d="M423.525,324.903c-36.609,0-67.236-26.09-74.271-60.652c-1.006,4.951-1.522,9.992-1.522,15.071 c0,41.792,34.001,75.793,75.793,75.793s75.793-34.001,75.793-75.793c0-5.172-0.524-10.222-1.516-15.106 C490.78,298.795,460.145,324.903,423.525,324.903z"
        />
        <path
          style={{ fill: "#458FDE" }}
          d="M166.101,233.757c-3.768-0.626-7.451,1.523-8.765,5.1c-0.461,1.024-3.889,7.586-28.728,45.234H20.633 c-4.391,0-7.95,3.56-7.95,7.95v118.725c0,4.391,3.56,7.95,7.95,7.95h144.166c4.391,0,7.95-3.56,7.95-7.95V241.6 C172.749,237.712,169.937,234.394,166.101,233.757z"
        />
        <path
          style={{ fill: "#4F5AA8" }}
          d="M40.85,410.766V292.041c0-4.391,3.56-7.95,7.95-7.95H20.633c-4.391,0-7.95,3.56-7.95,7.95v118.725 c0,4.391,3.56,7.95,7.95,7.95h28.166C44.409,418.716,40.85,415.157,40.85,410.766z"
        />
        <g>
          <path
            style={{ fill: "#4C4C4C" }}
            d="M368.403,117.665c-4.391,0-7.95-3.56-7.95-7.95V39.752c0-13.152-10.699-23.851-23.851-23.851 H171.235c-13.152,0-23.851,10.699-23.851,23.851v69.963c0,4.391-3.56,7.95-7.95,7.95c-4.391,0-7.95-3.56-7.95-7.95V39.752 C131.483,17.832,149.315,0,171.235,0h165.366c21.92,0,39.752,17.832,39.752,39.752v69.963 C376.353,114.105,372.793,117.665,368.403,117.665z"
          />
          <path
            style={{ fill: "#4C4C4C" }}
            d="M253.918,223.669h-82.683c-21.92,0-39.752-17.832-39.752-39.752v-23.321 c0-4.391,3.56-7.95,7.95-7.95c4.391,0,7.95,3.56,7.95,7.95v23.321c0,13.152,10.699,23.851,23.851,23.851h82.683 c4.391,0,7.95,3.56,7.95,7.95S258.309,223.669,253.918,223.669z"
          />
        </g>
        <g>
          <path
            style={{ fill: "#FF7452" }}
            d="M365.222,101.764h-22.261c-4.391,0-7.95,3.56-7.95,7.95v50.882c0,4.391,3.56,7.95,7.95,7.95h22.261 c13.152,0,23.851-10.699,23.851-23.851v-19.081C389.073,112.463,378.373,101.764,365.222,101.764z"
          />
          <path
            style={{ fill: "#FF7452" }}
            d="M164.875,101.764h-22.261c-13.152,0-23.851,10.699-23.851,23.851v19.081 c0,13.152,10.699,23.851,23.851,23.851h22.261c4.391,0,7.95-3.56,7.95-7.95v-50.882 C172.825,105.324,169.265,101.764,164.875,101.764z"
          />
        </g>
        <g>
          <path
            style={{ fill: "#4C4C4C" }}
            d="M309.04,138.865H292.08c-4.391,0-7.95-3.56-7.95-7.95s3.56-7.95,7.95-7.95h16.961 c4.391,0,7.95,3.56,7.95,7.95S313.431,138.865,309.04,138.865z"
          />
          <path
            style={{ fill: "#4C4C4C" }}
            d="M215.757,138.865h-16.961c-4.391,0-7.95-3.56-7.95-7.95s3.56-7.95,7.95-7.95h16.961 c4.391,0,7.95,3.56,7.95,7.95S220.147,138.865,215.757,138.865z"
          />
          <path
            style={{ fill: "#4C4C4C" }}
            d="M253.918,193.988c-18.917,0-29.81-13.245-31.801-15.901c-2.634-3.512-1.922-8.496,1.59-11.13 c3.513-2.634,8.496-1.923,11.13,1.59c0.732,0.976,7.49,9.54,19.081,9.54c1.22,0,12.126-0.267,19.081-9.54 c2.634-3.512,7.619-4.223,11.13-1.59c3.512,2.634,4.224,7.619,1.59,11.13C274.368,193.221,257.237,193.988,253.918,193.988z"
          />
        </g>
        <g>
          <path
            style={{ fill: "#fff700" }}
            d="M245.438,343.453h-50.882c-4.391,0-7.95,3.56-7.95,7.95c0,4.391,3.56,7.95,7.95,7.95h42.932v34.981 h-42.932c-4.391,0-7.95,3.56-7.95,7.95v50.882c0,4.391,3.56,7.95,7.95,7.95h50.882c4.391,0,7.95-3.56,7.95-7.95 c0-4.391-3.56-7.95-7.95-7.95h-42.932v-34.981h42.932c4.391,0,7.95-3.56,7.95-7.95v-50.882 C253.388,347.013,249.828,343.453,245.438,343.453z"
          />
          <path
            style={{ fill: "#fff700" }}
            d="M338.721,411.296h-13.251v-38.692c0-4.391-3.56-7.95-7.95-7.95s-7.95,3.56-7.95,7.95v38.692h-26.501 v-59.892c0-4.391-3.56-7.95-7.95-7.95s-7.95,3.56-7.95,7.95v67.843c0,4.391,3.56,7.95,7.95,7.95h34.451v25.971 c0,4.391,3.56,7.95,7.95,7.95s7.95-3.56,7.95-7.95v-25.971h13.251c4.391,0,7.95-3.56,7.95-7.95 C346.672,414.856,343.112,411.296,338.721,411.296z"
          />
        </g>
        <g>
          <path
            style={{ fill: "#E24642" }}
            d="M423.525,321.193c-4.391,0-7.95-3.56-7.95-7.95v-38.161c0-4.391,3.56-7.95,7.95-7.95 s7.95,3.56,7.95,7.95v38.161C431.475,317.633,427.915,321.193,423.525,321.193z"
          />
          <path
            style={{ fill: "#E24642" }}
            d="M423.525,261.83c-4.391,0-7.95-3.56-7.95-7.95v-4.24c0-4.391,3.56-7.95,7.95-7.95 s7.95,3.56,7.95,7.95v4.24C431.475,258.271,427.915,261.83,423.525,261.83z"
          />
        </g>
        <g>
          <path
            style={{ fill: "#89DCFC" }}
            d="M88.552,372.075c-4.391,0-7.95-3.56-7.95-7.95v-8.48c0-4.391,3.56-7.95,7.95-7.95 c7.307,0,13.251-5.944,13.251-13.251c0-7.307-5.944-13.251-13.251-13.251c-7.307,0-13.251,5.944-13.251,13.251 c0,4.391-3.56,7.95-7.95,7.95c-4.391,0-7.95-3.56-7.95-7.95c0-16.074,13.077-29.151,29.151-29.151s29.151,13.077,29.151,29.151 c0,13.319-8.979,24.58-21.201,28.049v1.632C96.502,368.515,92.942,372.075,88.552,372.075z"
          />
          <path
            style={{ fill: "#89DCFC" }}
            d="M88.552,397.516c-4.391,0-7.95-3.56-7.95-7.95v-4.24c0-4.391,3.56-7.95,7.95-7.95 c4.391,0,7.95,3.56,7.95,7.95v4.24C96.502,393.956,92.942,397.516,88.552,397.516z"
          />
        </g>
      </g>
    </svg>
  );
}

export default function Contact({ isDarkMode, onBack }: ContactProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [budget, setBudget] = useState("-");
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !name.trim() ||
      !email.trim() ||
      !whatsapp.trim() ||
      budget === "-" ||
      !message.trim()
    ) {
      setIsSubmitted(false);
      setErrorMessage("Please input the data");
      return;
    }

    setErrorMessage("");
    setIsSubmitted(true);
    setName("");
    setEmail("");
    setWhatsapp("");
    setBudget("-");
    setMessage("");

    setTimeout(() => setIsSubmitted(false), 4000);
  };

  const textPrimary = isDarkMode ? "text-white" : "text-[#012970]";
  const textSecondary = isDarkMode ? "text-slate-400" : "text-slate-500";
  const borderClass = isDarkMode ? "border-white/10" : "border-[#e0e9f7]";

  // Card/grid putih (berbeda dari background halaman #f6f9ff)
  const cardBg = isDarkMode
    ? "bg-slate-900/60 shadow-[0px_20px_40px_rgba(0,0,0,0.35)]"
    : "bg-white shadow-[0px_22px_30px_rgba(1,41,112,0.06)]";

  // Warna sama dengan background halaman (#f6f9ff / #0b1425) untuk input & kotak icon
  const pageBgMatch = isDarkMode ? "bg-[#0b1425]" : "bg-[#f6f9ff]";

  const inputBg = isDarkMode
    ? "bg-[#0b1425] border-white/10 text-white placeholder:text-slate-500 focus:border-orange-500"
    : "bg-[#f6f9ff] border-slate-200 text-slate-800 placeholder:text-slate-400 focus:border-orange-500";

  const contactInfo = [
    {
      iconSrc: "/assets/gmail.svg",
      title: "Email",
      value: "mhmmdignazi@gmail.com",
      href: "mailto:mhmmdignazi@gmail.com",
    },
    {
      iconSrc: "/assets/wa.svg",
      title: "WhatsApp",
      value: "082124256797",
      href: "https://wa.me/6282124256797",
    },
  ];

  return (
    <section className="w-full flex flex-col gap-5 sm:gap-7">
      {/* Header (Pojok Kiri + Icon SVG) */}
      <div className="flex items-start sm:items-center gap-3 sm:gap-4 text-left">
        <ContactHeaderIcon />
        <div className="flex flex-col gap-0.5 min-w-0">
          <h2 className={`text-xl sm:text-2xl md:text-3xl font-extrabold ${textPrimary}`}>
            Contact
          </h2>
          <p className={`text-xs sm:text-sm leading-relaxed ${textSecondary}`}>
            Let&apos;s work together! Punya pertanyaan, saran, atau proyek menarik? Jangan ragu untuk menghubungi.
          </p>
        </div>
      </div>

      {/* Content Grid: Form di Kiri, Info Kontak di Kanan */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-start">
        {/* Form Pesan (Kiri) */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className={`lg:col-span-7 p-4 sm:p-6 rounded-2xl border ${borderClass} ${cardBg} flex flex-col gap-3.5 sm:gap-4`}
        >
          {errorMessage && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-500 text-xs sm:text-sm font-semibold">
              <AlertCircle size={17} className="shrink-0" />
              {errorMessage}
            </div>
          )}

          {isSubmitted && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-500 text-xs sm:text-sm font-semibold">
              <CheckCircle2 size={17} className="shrink-0" />
              Pesan berhasil dikirim! Terima kasih sudah menghubungi.
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-name" className={`text-xs font-bold ${textPrimary}`}>
                Nama <span className="text-orange-500">*</span>
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errorMessage) setErrorMessage("");
                }}
                placeholder="Masukkan nama lengkap"
                className={`w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none transition-colors ${inputBg}`}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-email" className={`text-xs font-bold ${textPrimary}`}>
                Email <span className="text-orange-500">*</span>
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errorMessage) setErrorMessage("");
                }}
                placeholder="nama@email.com"
                className={`w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none transition-colors ${inputBg}`}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-wa" className={`text-xs font-bold ${textPrimary}`}>
                No Whatsapp <span className="text-orange-500">*</span>
              </label>
              <input
                id="contact-wa"
                type="tel"
                value={whatsapp}
                onChange={(e) => {
                  setWhatsapp(e.target.value);
                  if (errorMessage) setErrorMessage("");
                }}
                placeholder="08xxxxxxxxxx"
                className={`w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none transition-colors ${inputBg}`}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-budget" className={`text-xs font-bold ${textPrimary}`}>
                Budget <span className="text-orange-500">*</span>
              </label>
              <div className="relative">
                <select
                  id="contact-budget"
                  value={budget}
                  onChange={(e) => {
                    setBudget(e.target.value);
                    if (errorMessage) setErrorMessage("");
                  }}
                  className={`w-full appearance-none rounded-lg border pl-3.5 pr-10 py-2.5 text-sm outline-none transition-colors cursor-pointer ${inputBg}`}
                >
                  <option value="-">-</option>
                  <option value="Rp.250.000 -> Rp.1.000.000">
                    Rp.250.000 -&gt; Rp.1.000.000
                  </option>
                  <option value="Rp.1.000.000 -> Rp.10.000.000">
                    Rp.1.000.000 -&gt; Rp.10.000.000
                  </option>
                  <option value="Other">Other</option>
                </select>
                <ChevronDown
                  size={16}
                  className={`pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 ${textSecondary}`}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-message" className={`text-xs font-bold ${textPrimary}`}>
              Pesan <span className="text-orange-500">*</span>
            </label>
            <textarea
              id="contact-message"
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (errorMessage) setErrorMessage("");
              }}
              placeholder="Ceritakan kebutuhan atau proyekmu di sini..."
              rows={4}
              className={`w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none transition-colors resize-none ${inputBg}`}
            />
          </div>

          {/* Tombol Back (Kiri) & Kirim Pesan (Kanan) di dalam Grid Form */}
          <div className="pt-1 flex items-center justify-between gap-3">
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

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 active:scale-95 text-white font-bold text-xs sm:text-sm px-4 py-2 sm:px-5 sm:py-2.5 rounded-lg shadow-sm transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Send size={15} />
              Kirim Pesan
            </button>
          </div>
        </form>

        {/* Info Kontak (Kanan: Email & WhatsApp) */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5 sm:gap-4">
          {contactInfo.map((item) => (
            <div
              key={item.title}
              className={`p-4 sm:p-5 rounded-2xl border ${borderClass} ${cardBg} flex items-center gap-3.5 sm:gap-4 transition-colors`}
            >
              {/* Kotak Icon dengan warna sama seperti background halaman */}
              <div
                className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl border ${borderClass} ${pageBgMatch} flex items-center justify-center shrink-0`}
              >
                <img
                  src={item.iconSrc}
                  alt={item.title}
                  className="w-7 h-7 sm:w-8 sm:h-8 object-contain"
                />
              </div>
              <div className="min-w-0">
                <p className={`text-[11px] sm:text-xs font-bold uppercase tracking-wider ${textSecondary}`}>
                  {item.title}
                </p>
                <a
                  href={item.href}
                  target={item.title === "WhatsApp" ? "_blank" : undefined}
                  rel={item.title === "WhatsApp" ? "noopener noreferrer" : undefined}
                  className={`text-sm sm:text-base font-extrabold hover:text-orange-500 transition-colors break-all ${textPrimary}`}
                >
                  {item.value}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}