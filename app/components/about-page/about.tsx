"use client";

import Image from "next/image";
import { useState } from "react";

interface AboutPageProps {
  isDarkMode: boolean;
}

// ==================== CUSTOM SVG ICON: EXPERIENCE ====================
function ExperienceRobotIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-10 h-10 shrink-0"
      viewBox="0 0 1024 1024"
      aria-hidden="true"
    >
      <path d="M376.199529 757.368471h190.870589v192.466823H376.199529z" fill="#51504F" />
      <path d="M566.753882 837.722353l0.301177-80.353882H376.214588v130.439529z" fill="#3A3A3A" />
      <path d="M915.651765 259.719529v495.887059a67.764706 67.764706 0 0 1-67.764706 67.764706h-745.411765c-37.496471 0-67.764706-30.268235-67.764706-67.764706v-495.887059c0-37.496471 30.268235-67.764706 67.764706-67.764705h745.411765a67.764706 67.764706 0 0 1 67.764706 67.764705z" fill="#51504F" />
      <path d="M855.416471 274.928941v465.468235c0 12.649412-10.24 22.738824-22.738824 22.738824H117.684706c-12.649412 0-22.738824-10.089412-22.738824-22.738824v-465.468235c0-12.498824 10.089412-22.738824 22.738824-22.738823h714.992941c12.498824 0 22.738824 10.24 22.738824 22.738823z" fill="#FFFFFF" />
      <path d="M232.568471 952.395294a241.935059 39.574588 0 1 0 483.870117 0 241.935059 39.574588 0 1 0-483.870117 0Z" fill="#2D2D2D" />
      <path d="M777.411765 92.717176v532.329412c0 33.581176-27.105882 60.687059-60.687059 60.687059h-482.936471c-33.581176 0-60.837647-27.105882-60.837647-60.687059V92.717176c0-33.581176 27.256471-60.687059 60.837647-60.687058h482.936471c33.581176 0 60.687059 27.105882 60.687059 60.687058z" fill="#D1DAFE" />
      <path d="M219.813647 88.786824c17.121882-4.668235 34.243765-7.122824 51.365647-8.779295 17.121882-1.807059 34.243765-2.273882 51.365647-2.514823 17.136941 0.210824 34.258824 0.677647 51.380706 2.469647 17.121882 1.656471 34.243765 4.126118 51.365647 8.824471-17.121882 4.698353-34.243765 7.168-51.365647 8.809411-17.121882 1.807059-34.243765 2.273882-51.380706 2.469647-17.121882-0.225882-34.243765-0.692706-51.365647-2.499764-17.121882-1.656471-34.243765-4.111059-51.365647-8.779294zM219.813647 143.36c10.104471-4.668235 20.224-7.107765 30.343529-8.764235 10.119529-1.807059 20.239059-2.288941 30.358589-2.514824 10.119529 0.195765 20.239059 0.677647 30.343529 2.484706 10.119529 1.656471 20.239059 4.111059 30.358588 8.809412-10.119529 4.698353-20.239059 7.152941-30.358588 8.809412-10.104471 1.807059-20.224 2.288941-30.343529 2.469647-10.119529-0.210824-20.239059-0.707765-30.358589-2.499765-10.119529-1.656471-20.239059-4.111059-30.343529-8.779294z" fill="#8A9BEA" />
      <path d="M660.103529 466.326588c-0.451765 14.456471-1.505882 28.912941-2.409411 43.369412s-1.807059 28.912941-3.162353 43.369412c-1.505882-14.456471-2.409412-28.912941-3.312941-43.369412-0.752941-12.498824-1.656471-24.997647-2.108236-37.496471-23.943529 1.204706-48.188235 1.807059-72.131764 2.56-4.517647 0.150588-8.282353-3.463529-8.432942-7.981176v-0.451765c-0.752941-29.063529-1.204706-58.277647-1.204706-87.341176-0.301176-26.051765 0-52.103529 0.150589-78.155294-33.430588-0.752941-66.710588-1.505882-100.291765-3.162353h-1.054118c-33.430588 1.656471-67.011765 2.409412-100.442353 3.162353 0.301176 26.051765 0.602353 52.103529 0.301177 78.155294-0.150588 28.461176-0.451765 57.072941-1.204706 85.534117 23.190588-4.969412 46.682353-6.776471 69.872941-7.68 4.969412-0.150588 9.185882 3.764706 9.487059 8.734118v0.752941c0.451765 19.425882 0.301176 38.851765-1.054118 58.277647-1.505882 19.425882-3.463529 38.701176-8.432941 58.127059-4.818824-19.425882-6.927059-38.701176-8.432941-58.127059-1.204706-16.414118-1.355294-32.828235-1.204706-49.242353-20.028235-1.054118-40.357647-3.011765-60.385882-7.228235a8.131765 8.131765 0 0 1-8.282353 6.625882c-24.094118-0.752941-48.037647-1.355294-72.131765-2.56-0.602353 12.498824-1.355294 24.997647-2.258823 37.496471-0.903529 14.456471-1.807059 28.912941-3.162353 43.369412-1.355294-14.456471-2.258824-28.912941-3.162353-43.369412s-1.957647-28.912941-2.56-43.369412c0-3.011765 2.258824-5.571765 5.270588-5.722353h0.451765c23.04-1.204706 45.929412-1.807059 68.969411-2.409411-0.752941-26.352941-1.054118-52.856471-1.054117-79.209412-0.301176-29.063529 0.150588-58.277647 0.301176-87.341177v-0.150588c0-5.12 4.216471-9.185882 9.185883-9.185882h0.150588c34.785882 0.752941 69.722353 1.355294 104.508235 3.011764 0.602353-13.854118 1.355294-27.708235 2.258824-41.562353 1.054118-15.962353 1.957647-32.075294 3.463529-48.037647 1.505882 15.962353 2.56 32.075294 3.463529 48.037647 1.054118 13.854118 1.807059 27.708235 2.409412 41.562353 34.936471-1.656471 69.722353-2.258824 104.508236-3.011764 4.969412 0 9.185882 3.915294 9.33647 9.035294v0.301176c0.150588 29.063529 0.602353 58.277647 0.301177 87.341177 0 26.352941-0.301176 52.856471-1.054118 79.209412 22.889412 0.602353 45.929412 1.204706 68.818823 2.409411h0.602353c3.011765 0.150588 5.270588 2.710588 5.12 5.722353z" fill="#3A3A3A" />
      <path d="M512.195765 296.628706c0 5.677176-2.319059 10.721882-5.993412 14.396235-3.674353 3.674353-8.719059 5.993412-14.396235 5.993412h-53.368471a20.404706 20.404706 0 0 1-20.389647-20.389647 20.239059 20.239059 0 0 1 20.389647-20.269177h53.368471c11.248941 0 20.389647 9.035294 20.389647 20.269177zM402.522353 473.283765c0 5.677176-2.304 10.721882-5.978353 14.396235-3.674353 3.674353-8.734118 5.978353-14.396235 5.978353h-53.38353a20.404706 20.404706 0 0 1-20.374588-20.374588 20.239059 20.239059 0 0 1 20.374588-20.284236h53.38353c11.233882 0 20.374588 9.035294 20.374588 20.284236zM621.854118 473.283765c0 5.677176-2.304 10.721882-5.978353 14.396235-3.674353 3.674353-8.734118 5.978353-14.396236 5.978353h-53.383529a20.404706 20.404706 0 0 1-20.374588-20.374588 20.239059 20.239059 0 0 1 20.374588-20.284236h53.383529c11.233882 0 20.374588 9.035294 20.374589 20.284236z" fill="#4269C4" />
      <path d="M289.340235 374.708706a65.671529 41.035294 0 1 0 131.343059 0 65.671529 41.035294 0 1 0-131.343059 0Z" fill="#912010" />
      <path d="M484.969412 582.279529l-42.917647 30.117647c-5.421176 3.764706-12.348235 3.764706-17.769412 0l-42.767059-30.117647a8.312471 8.312471 0 0 1 0.150588-13.703529l46.98353-31.021176c2.710588-1.807059 6.324706-1.807059 9.185882 0l46.832941 31.021176c4.969412 3.312941 4.969412 10.390588 0.301177 13.703529z" fill="#FBAD3E" />
      <path d="M332.724706 573.093647c0 23.341176-23.491765 42.315294-52.555294 42.315294s-52.555294-18.974118-52.555294-42.315294c0-23.491765 23.491765-42.465882 52.555294-42.465882s52.555294 18.974118 52.555294 42.465882z" fill="#8A9BEA" />
      <path d="M641.430588 379.286588l-60.687059 33.28c-2.861176 1.505882-6.324706 1.505882-9.185882 0l-60.536471-33.28c-5.722353-3.162353-5.571765-11.595294 0.150589-14.45647l61.44-31.62353c2.108235-1.355294 5.12-1.355294 7.529411 0l61.138824 31.62353c5.872941 2.861176 5.872941 11.294118 0.150588 14.45647zM693.835294 536.952471v72.734117c0 4.668235-3.614118 8.282353-8.282353 8.282353h-143.058823c-4.517647 0-8.282353-3.614118-8.282353-8.282353v-72.734117c0-4.517647 3.764706-8.282353 8.282353-8.282353h143.058823c4.668235 0 8.282353 3.764706 8.282353 8.282353z" fill="#AEC46E" />
      <path d="M560.519529 241.799529h-183.115294c-4.517647 0-8.282353-3.764706-8.282353-8.282353v-74.089411c0-4.668235 3.764706-8.282353 8.282353-8.282353h183.115294c4.517647 0 8.282353 3.614118 8.282353 8.282353v74.089411c0 4.517647-3.764706 8.282353-8.282353 8.282353z" fill="#FBAD3E" />
      <path d="M989.289412 658.326588v300.42353c0 13.854118-11.143529 25.148235-25.148236 25.148235h-344.094117c-14.004706 0-25.298824-11.294118-25.298824-25.148235v-300.574118c0-13.703529 11.294118-25.148235 25.298824-25.148235l344.094117 0.150588c14.004706 0 25.148235 11.294118 25.148236 25.148235z" fill="#FBAD3E" />
      <path d="M989.289412 658.326588v52.10353h-394.541177v-52.254118c0-13.703529 11.294118-25.148235 25.298824-25.148235l344.094117 0.150588c14.004706 0 25.148235 11.294118 25.148236 25.148235z" fill="#B53016" />
      <path d="M687.691294 669.921882a10.872471 10.872471 0 0 1-10.917647 10.917647 10.872471 10.872471 0 0 1-10.917647-10.917647c0-6.068706 4.848941-10.917647 10.917647-10.917647 6.068706 0 10.917647 4.848941 10.917647 10.917647zM649.185882 669.921882a10.917647 10.917647 0 0 1-10.932706 10.917647 10.932706 10.932706 0 0 1-10.992941-10.917647c0-6.068706 4.924235-10.917647 10.992941-10.917647 5.993412 0 10.917647 4.848941 10.917648 10.917647zM726.287059 669.921882a10.932706 10.932706 0 0 1-10.992941 10.917647 10.917647 10.917647 0 0 1 0-21.835294c6.068706 0 10.992941 4.848941 10.992941 10.917647z" fill="#912010" />
      <path d="M793.133176 674.785882a83.516235 6.806588 0 1 0 167.032471 0 83.516235 6.806588 0 1 0-167.032471 0Z" fill="#912010" />
      <path d="M684.423529 674.785882a10.872471 10.872471 0 0 1-10.932705 10.917647 10.872471 10.872471 0 0 1-10.917648-10.917647c0-6.068706 4.848941-10.917647 10.917648-10.917647 6.068706 0 10.917647 4.848941 10.917647 10.917647zM645.888 674.785882a10.917647 10.917647 0 0 1-10.917647 10.917647 10.932706 10.932706 0 0 1-10.992941-10.917647c0-6.068706 4.924235-10.917647 10.992941-10.917647 5.993412 0 10.917647 4.848941 10.917647 10.917647zM723.004235 674.785882a10.932706 10.932706 0 0 1-10.992941 10.917647 10.917647 10.917647 0 0 1 0-21.835294c6.068706 0 10.992941 4.848941 10.992941 10.917647z" fill="#E9E9FF" />
      <path d="M646.083765 890.458353c-7.077647-1.204706-14.305882-3.162353-21.38353-6.625882 7.077647-3.614118 14.305882-5.421176 21.38353-6.776471 7.228235-1.355294 14.305882-1.807059 21.534117-1.807059 7.077647 0 14.305882 0.451765 21.38353 1.807059 7.228235 1.204706 14.305882 3.162353 21.534117 6.776471-7.228235 3.463529-14.305882 5.421176-21.534117 6.625882-7.077647 1.355294-14.305882 1.957647-21.38353 1.957647-7.228235 0-14.305882-0.602353-21.534117-1.957647zM895.156706 798.614588c-7.228235-1.355294-14.305882-3.162353-21.534118-6.77647 7.228235-3.614118 14.305882-5.421176 21.534118-6.776471 7.077647-1.355294 14.305882-1.807059 21.383529-1.807059 7.228235 0 14.305882 0.602353 21.534118 1.957647 7.077647 1.204706 14.305882 3.011765 21.383529 6.625883-7.077647 3.614118-14.305882 5.421176-21.383529 6.625882-7.228235 1.505882-14.305882 1.957647-21.534118 1.957647-7.077647 0-14.305882-0.451765-21.383529-1.807059zM833.114353 866.680471l21.383529-31.62353-21.383529-31.623529 37.647059 25.6c3.312941 2.258824 4.216471 6.776471 1.957647 10.089412-0.451765 0.903529-1.204706 1.505882-1.957647 1.957647zM943.194353 831.126588c5.421176 1.204706 10.842353 3.162353 16.263529 6.625883-5.421176 3.614118-10.842353 5.421176-16.263529 6.77647-5.421176 1.355294-10.842353 1.807059-16.263529 1.807059-5.421176 0-10.992941-0.451765-16.414118-1.807059-5.421176-1.204706-10.842353-3.162353-16.26353-6.77647a49.694118 49.694118 0 0 1 16.26353-6.625883c5.421176-1.355294 10.992941-1.957647 16.414118-1.957647 5.421176 0 10.842353 0.602353 16.263529 1.957647zM875.730824 923.151059c27.858824 1.204706 55.868235 3.011765 83.727058 6.625882-27.858824 3.614118-55.868235 5.421176-83.727058 6.625883-27.858824 1.505882-55.717647 1.807059-83.727059 1.957647-27.858824-0.150588-55.717647-0.451765-83.576471-1.807059-27.858824-1.355294-55.868235-3.162353-83.727059-6.776471 27.858824-3.614118 55.868235-5.421176 83.727059-6.77647 27.858824-1.355294 55.717647-1.656471 83.576471-1.807059 28.009412 0.150588 55.868235 0.451765 83.727059 1.957647zM646.083765 798.464c-7.077647-1.204706-14.305882-3.011765-21.38353-6.625882 7.077647-3.614118 14.305882-5.421176 21.38353-6.625883a115.952941 115.952941 0 0 1 21.534117-1.957647c7.077647 0 14.305882 0.451765 21.38353 1.807059 7.228235 1.355294 14.305882 3.162353 21.534117 6.776471-7.228235 3.614118-14.305882 5.421176-21.534117 6.77647-7.077647 1.355294-14.305882 1.807059-21.38353 1.807059-7.228235 0-14.305882-0.451765-21.534117-1.957647zM938.074353 877.071059c7.077647 1.355294 14.305882 3.162353 21.383529 6.77647-7.077647 3.463529-14.305882 5.421176-21.383529 6.625883-7.228235 1.355294-14.305882 1.957647-21.534118 1.957647-7.077647 0-14.305882-0.602353-21.383529-1.957647-7.228235-1.204706-14.305882-3.162353-21.534118-6.625883 7.228235-3.614118 14.305882-5.571765 21.534118-6.77647 7.077647-1.355294 14.305882-1.807059 21.383529-1.807059 7.228235 0 14.305882 0.451765 21.534118 1.807059zM640.963765 844.544c-5.421176-1.355294-10.842353-3.162353-16.26353-6.776471 5.421176-3.463529 10.842353-5.421176 16.26353-6.625882 5.421176-1.355294 10.842353-1.957647 16.263529-1.957647 5.421176 0 10.992941 0.602353 16.414118 1.957647 5.421176 1.204706 10.842353 3.162353 16.263529 6.625882-5.421176 3.614118-10.842353 5.571765-16.263529 6.776471-5.421176 1.355294-10.992941 1.807059-16.414118 1.807059-5.421176 0-10.842353-0.451765-16.263529-1.807059zM785.528471 876.769882c-5.421176 12.8-11.595294 25.449412-19.275295 37.496471 0.903529-14.305882 3.463529-28.16 6.475295-41.712941 3.011765-13.552941 6.927059-26.955294 11.143529-40.207059 4.367059-13.101176 9.185882-26.202353 14.757647-39.002353 5.421176-12.8 11.595294-25.449412 19.275294-37.496471-0.903529 14.305882-3.463529 28.16-6.625882 41.712942-3.011765 13.552941-6.776471 26.955294-10.992941 40.207058-4.367059 13.101176-9.185882 26.202353-14.757647 39.002353zM711.439059 830.991059c0.451765-0.903529 1.204706-1.505882 1.957647-1.957647l37.647059-25.6-21.38353 31.623529 21.38353 31.62353-37.647059-25.6a7.258353 7.258353 0 0 1-1.957647-10.089412z" fill="#FFFFFF" />
    </svg>
  );
}

export default function AboutPage({ isDarkMode }: AboutPageProps) {
  const textTitleColor = isDarkMode ? "text-white" : "text-[#012970]";
  const textBodyColor = isDarkMode ? "text-slate-300" : "text-slate-700";

  const niceAdminBorder = isDarkMode ? "border-slate-800/80" : "border-[#e0e9f7]";
  const niceAdminBgCard = isDarkMode ? "bg-[#111c30]/40" : "bg-white";

  // State untuk expand teks di Education
  const [expandEduText, setExpandEduText] = useState(false);

  // State terpisah untuk PT SIIX dan PT SAMINDO
  const [showMoreSiix, setShowMoreSiix] = useState(false);
  const [showMoreSamindo, setShowMoreSamindo] = useState(false);

  return (
    <div className="w-full flex flex-col gap-6 py-6 animate-fade-in">
      {/* ==================== 1. JUDUL UTAMA ==================== */}
      <div className={`flex flex-col items-center justify-center border-b pb-4 ${niceAdminBorder}`}>
        <h1 className={`text-3xl md:text-4xl font-black tracking-tight text-center ${textTitleColor}`}>
          About Me
        </h1>
      </div>

      {/* ==================== 2. NARASI UTAMA ==================== */}
      <div className={`flex flex-col gap-4 text-sm md:text-base leading-relaxed font-medium text-left ${textBodyColor}`}>
        <p>
          Saya adalah seorang penyedia jasa layanan pembuatan aplikasi yang saat ini bekerja sebagai Process Engineer di PT SIIX EMS KARAWANG. Memiliki pengalaman kerja di industri manufaktur sejak 2022, perjalanan karir saya fokus pada pengembangan sistem digital, otomasi, dan integrasi proses produksi.
        </p>
        <p>
          Latar belakang tersebut memotivasi saya kuliah di President University jurusan Sistem Informasi dengan konsentrasi ERP (IPK 3.77). Dari ilmu yang didapatkan, saya mulai melakukan improvisasi langsung di perusahaan tempat saya bekerja untuk mengembangkan skill.
        </p>
        <p>
          Melalui pengamatan pada sistem perusahaan yang sudah canggih, kini misi saya adalah membantu usaha UMKM maupun perusahaan lain yang ingin melakukan upgrade otomatisasi menggunakan sistem digital. Saya berharap aplikasi yang saya bangun dapat mempermudah pekerjaan operasional harian Anda.
        </p>
      </div>

      {/* ==================== PEMBATAS & JUDUL SUB-SECTION (DITENGAH) ==================== */}
      <div className={`flex flex-col items-center justify-center border-t pt-6 mt-4 ${niceAdminBorder}`}>
        <h2 className={`text-2xl md:text-3xl font-black tracking-tight text-center ${textTitleColor}`}>
          Education & Experience
        </h2>
      </div>

      {/* ==================== 3. GRID KOTAK EDUCATION & EXPERIENCE ==================== */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full text-left items-start">
        {/* ==================== KOTAK KIRI: EDUCATION ==================== */}
        <div className={`p-5 rounded-2xl border flex flex-col justify-between min-h-[260px] ${niceAdminBgCard} ${niceAdminBorder}`}>
          <div>
            <div className="flex items-center gap-3 mb-5">
              <Image
                src="/assets/education.svg"
                alt="Education Icon"
                width={40}
                height={40}
                className="w-10 h-10 shrink-0 object-contain"
                unoptimized
              />
              <h3 className={`text-base font-black tracking-tight ${textTitleColor}`}>
                Education
              </h3>
            </div>

            <div className="flex items-start gap-3">
              {/* LOGO PU */}
              <div className="flex flex-col items-center shrink-0">
                <div className={`w-12 h-12 rounded-xl border bg-white flex items-center justify-center overflow-hidden p-1 ${niceAdminBorder}`}>
                  <Image
                    src="/assets/pu.png"
                    alt="President University Logo"
                    width={40}
                    height={40}
                    className="object-contain w-full h-full"
                    unoptimized
                  />
                </div>
              </div>

              {/* DETAIL TEKS EDUCATION */}
              <div className="flex flex-col flex-1">
                <h4 className={`text-sm font-bold leading-snug ${isDarkMode ? "text-white" : "text-slate-800"}`}>
                  Universitas President (President University)
                </h4>
                <p className="text-xs text-orange-500 font-bold">
                  S1 Sistem Informasi — ERP Concentration
                </p>
                <p className="text-[11px] text-slate-400 font-semibold mb-1">
                  Ags 2022 - Jun 2026 · Nilai: 3,77
                </p>

                <div className={`text-[11px] md:text-xs font-medium leading-relaxed ${textBodyColor}`}>
                  <span className={expandEduText ? "" : "line-clamp-4 inline"}>
                    Mendalami integrasi proses bisnis dan manajemen data perusahaan (Enterprise Resource Planning) yang menjadi landasan kuat untuk improvisasi sistem manufaktur. Fokus pada arsitektur sistem SAP, pemetaan alur suplai logistik, serta analisis basis data relasional tingkat lanjut untuk merancang aplikasi modern berskala industri canggih yang efisien dan terintegrasi penuh.

                    {!expandEduText ? (
                      <button
                        type="button"
                        onClick={() => setExpandEduText(true)}
                        className="font-bold ml-1 text-slate-500 dark:text-slate-400 hover:underline inline text-[11px]"
                      >
                        ...Selengkapnya
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setExpandEduText(false)}
                        className="font-bold ml-1 text-slate-400 dark:text-slate-500 hover:underline inline text-[11px]"
                      >
                        ...Sembunyikan
                      </button>
                    )}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ==================== KOTAK KANAN: EXPERIENCE ==================== */}
        <div className={`p-5 rounded-2xl border flex flex-col justify-between min-h-[260px] ${niceAdminBgCard} ${niceAdminBorder}`}>
          <div>
            <div className="flex items-center gap-3 mb-5">
              <ExperienceRobotIcon />
              <h3 className={`text-base font-black tracking-tight ${textTitleColor}`}>
                Experience
              </h3>
            </div>

            <div className="flex flex-col gap-0 w-full">
              {/* ---------- ITEM 1: PT SIIX ---------- */}
              <div className="flex items-stretch gap-3 w-full">
                {/* KOLOM LOGO & GARIS */}
                <div className="flex flex-col items-center shrink-0 pt-[2px]">
                  <div className={`w-12 h-12 rounded-xl border bg-white flex items-center justify-center overflow-hidden p-1 z-10 ${niceAdminBorder}`}>
                    <Image
                      src="/assets/siix.png"
                      alt="PT SIIX Logo"
                      width={40}
                      height={40}
                      className="object-contain w-full h-full"
                      unoptimized
                    />
                  </div>
                  {/* Garis Penghubung menuju Samindo */}
                  <div className="flex-1 flex flex-col items-center justify-between w-full my-1 pointer-events-none">
                    <div className="w-2 h-2 rounded-full bg-slate-400 dark:bg-slate-500 shrink-0" />
                    <div className="flex-1 w-[2px] min-h-[24px] bg-slate-300 dark:bg-slate-600" />
                    <div className="w-2 h-2 rounded-full bg-slate-400 dark:bg-slate-500 shrink-0" />
                  </div>
                </div>

                {/* KONTEN PT SIIX */}
                <div className="flex flex-col flex-1 pb-5">
                  <h4 className={`text-sm font-bold leading-snug ${isDarkMode ? "text-white" : "text-slate-800"}`}>
                    PT SIIX EMS KARAWANG
                  </h4>
                  <p className="text-xs text-orange-500 font-bold">Process Engineer</p>
                  <p className="text-[11px] text-slate-400 font-semibold mb-1.5">
                    Nov 2023 - Sekarang · Sep 2024 - Sekarang · Karawang
                  </p>

                  <div className={`text-[11px] md:text-xs font-medium leading-relaxed ${textBodyColor}`}>
                    <ul className="list-disc pl-4 space-y-1.5">
                      <li className={showMoreSiix ? "" : "line-clamp-3"}>
                        Membuat system inventory management sparepart nozzle untuk mesin mounter berbasis website app menggunakan LARAVEL, XAMPP, MYSQL SERVER terintegrasi dengan scanner berbasis mobile app menggunakan FLUTTER untuk memudahkan monitoring stock sparepart dengan konsep MRP ketika stock akan habis otomatis membuat purchase order terintegrasi dengan system SAP.
                      </li>
                      {showMoreSiix && (
                        <>
                          <li>
                            Membuat system checksheet berbasis website app LARAVEL, XAMPP, MYSQL SERVER untuk mereduce penggunaan kertas dan mempermudah team NPI dalam pengambilan data serta menyimpan hasil history pre production sampai produksi masal.
                          </li>
                          <li>
                            Membuat system verification laser berbasis website app LARAVEL, XAMPP, MYSQL SERVER terhubung dengan ESP-32, untuk proses verifikasi hasil barcode agar content sudah sesuai dengan engineering drawing.
                          </li>
                          <li>
                            Membuat system untuk memonitoring penggunaan solder paste berbasis web application LARAVEL dan MYSQL SERVER untuk mengkontrol penggunaan solder pasta pada tiap line di area produksi, mencegah penggunaan solder paste expired, memudahkan penanganan sisa solder paste, dan mengkontrol stock solder paste.
                          </li>
                          <li>
                            Membuat system verification material pada proses pre production untuk mereduce penggunaan kertas, berbasis website app LARAVEL, XAMPP, MYSQL terintegrasi dengan mobile app FLUTTER untuk proses scan material pada label SAP guna mencegah kesalahan klasifikasi dan penggunaan material pada product.
                          </li>
                          <li>
                            Membuat system untuk mengkontrol pengeringan cairan coating berbasis website menggunakan LARAVEL dan XAMPP MYSQL untuk memonitoring waktu pengeringan hasil cairan coating pada product.
                          </li>
                        </>
                      )}
                    </ul>

                    <button
                      type="button"
                      onClick={() => setShowMoreSiix(!showMoreSiix)}
                      className="font-bold mt-1.5 text-slate-500 dark:text-slate-400 hover:underline inline-block text-[11px]"
                    >
                      {showMoreSiix ? "...Sembunyikan" : "...Selengkapnya"}
                    </button>
                  </div>
                </div>
              </div>

              {/* ---------- ITEM 2: PT SAMINDO ---------- */}
              <div className="flex items-start gap-3 w-full">
                {/* KOLOM LOGO */}
                <div className="flex flex-col items-center shrink-0 pt-[2px]">
                  <div className={`w-12 h-12 rounded-xl border bg-white flex items-center justify-center overflow-hidden p-1 z-10 ${niceAdminBorder}`}>
                    <Image
                      src="/assets/smd.png"
                      alt="Samindo Electronics Logo"
                      width={40}
                      height={40}
                      className="object-contain w-full h-full"
                      unoptimized
                    />
                  </div>
                </div>

                {/* KONTEN PT SAMINDO */}
                <div className="flex flex-col flex-1">
                  <h4 className={`text-sm font-bold leading-snug ${isDarkMode ? "text-white" : "text-slate-800"}`}>
                    PT SAMINDO ELECTRONICS
                  </h4>
                  <p className="text-xs text-orange-500 font-bold">IT Staff</p>
                  <p className="text-[11px] text-slate-400 font-semibold mb-1.5">
                    Sep 2022 - Agu 2024 · Cikarang
                  </p>

                  <div className={`text-[11px] md:text-xs font-medium leading-relaxed ${textBodyColor}`}>
                    <ul className="list-disc pl-4 space-y-1.5">
                      <li className={showMoreSamindo ? "" : "line-clamp-3"}>
                        Mengembangkan software ERP menggunakan Python dan MySQL Server (Production planning, Materials management, Quality management, Product Cost Controlling).
                      </li>
                      {showMoreSamindo && (
                        <>
                          <li>
                            Mengembangkan modul Dashboard Monitoring Production Planning pada area SMT dari konfigurasi statis menjadi dinamis dengan validasi otoritas akun, memungkinkan penambahan line produksi baru secara mandiri sesuai kondisi aktual pabrik untuk menjamin akurasi pencatatan output produksi.
                          </li>
                          <li>
                            Mengembangkan modul production planning pada hasil output proses after Mounter ke OEE dengan menambahkan remark proses activity jika ada downtime atau mesin berhenti, guna memudahkan tim melakukan analisa perbaikan masalah.
                          </li>
                          <li>
                            Mengembangkan modul Materials management dalam inventory control stock material menggunakan MRP, mengatur batas minimum stock dengan indikator warna untuk mencegah stop line akibat kehabisan material.
                          </li>
                          <li>
                            Mengembangkan modul Quality Management pada proses incoming material melalui sistem label barcode berstatus Hold atau Release bagi tim IQC, memastikan hanya material lolos inspeksi kualitas yang diserahkan ke proses produksi.
                          </li>
                          <li>
                            Mengembangkan modul product cost controlling untuk status barang scrap dan repair, dengan mengatur lifetime PCB yang melewati batas waktu otomatis berstatus Scrap dan terblokir saat validasi di area OQC.
                          </li>
                          <li>
                            Mengembangkan system MES untuk menghubungkan flow proses guna mendapatkan hasil traceability ke system ERP menggunakan SMEMA, Raspberry Pi, Backend Python, MySQL Server, dan Keyence.
                          </li>
                          <li>
                            Mengembangkan traceability pada proses produksi dengan menghubungkan system MES ke mesin SPI dan AOI untuk mendapatkan data history quality hasil produksi (NG, OK, PASS) menggunakan sensor KEYENCE untuk pembacaan SERIAL NUMBER PCB.
                          </li>
                          <li>
                            Mengembangkan traceability pada proses produksi dengan menghubungkan system MES ke mesin ICT dan ROUTER untuk mendapatkan data history quality hasil produksi (NG, OK, PASS) menggunakan sensor KEYENCE untuk pembacaan SERIAL NUMBER PCB.
                          </li>
                          <li>
                            Mengembangkan system MES pada proses output OQC dengan interlock pencegah pengiriman jika ada product NG atau product yang lompat proses.
                          </li>
                          <li>
                            Improvisasi mengembangkan system WI Digital berbasis web application menggunakan LARAVEL dan MYSQL SERVER untuk mereduce penggunaan kertas.
                          </li>
                          <li>
                            Improvisasi mengembangkan system Checksheet digital berbasis web application menggunakan LARAVEL dan MYSQL SERVER.
                          </li>
                          <li>
                            Improvisasi mengembangkan system berbasis web application menggunakan LARAVEL dan MYSQL SERVER untuk control penggunaan STENCIL atau METALMASK di area produksi.
                          </li>
                          <li>
                            Improvisasi mengembangkan system inspection COATING MESIN menggunakan Python, Webcam, dan MYSQL untuk inspection hasil cairan coating.
                          </li>
                          <li>
                            Improvisasi mengembangkan system inventory sparepart machine berbasis web application dengan LARAVEL dan MYSQL terintegrasi dengan android FLUTTER dalam proses request penggunaan sparepart di area produksi.
                          </li>
                          <li>
                            Improvisasi mengembangkan system control area rak master sample AOI dan SPI berbasis web application dengan LARAVEL dan MYSQL untuk mencegah master sample hilang serta memudahkan pencarian.
                          </li>
                        </>
                      )}
                    </ul>

                    <button
                      type="button"
                      onClick={() => setShowMoreSamindo(!showMoreSamindo)}
                      className="font-bold mt-1.5 text-slate-500 dark:text-slate-400 hover:underline inline-block text-[11px]"
                    >
                      {showMoreSamindo ? "...Sembunyikan" : "...Selengkapnya"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}