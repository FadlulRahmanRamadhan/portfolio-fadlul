"use client";

import { useEffect, useState, useRef, useCallback, useSyncExternalStore } from "react";
import Image from "next/image";
import AOS from "aos";
import "aos/dist/aos.css";

import {
  FaGithub,
  FaLaravel,
  FaPhp,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";

import {
  SiJavascript,
  SiMysql,
  SiFirebase,
  SiTailwindcss,
  SiReact,
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";

/* ============================================================
   BAHASA (ID / EN)
============================================================ */

type Lang = "en" | "id";
type L = Record<Lang, string>;

const LANG_KEY = "portfolio-lang";
const langListeners = new Set<() => void>();

function subscribeLang(cb: () => void) {
  langListeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    langListeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

function getLangSnapshot(): Lang {
  return localStorage.getItem(LANG_KEY) === "id" ? "id" : "en";
}

function getLangServerSnapshot(): Lang {
  return "en";
}

function saveLang(lang: Lang) {
  localStorage.setItem(LANG_KEY, lang);
  langListeners.forEach((cb) => cb());
}

const ui = {
  nav: {
    home: { en: "Home", id: "Beranda" },
    about: { en: "About", id: "Tentang" },
    experience: { en: "Experience", id: "Pengalaman" },
    skills: { en: "Skills", id: "Keahlian" },
    projects: { en: "Projects", id: "Proyek" },
    certificates: { en: "Certificates", id: "Sertifikat" },
    contact: { en: "Contact", id: "Kontak" },
    openMenu: { en: "Open menu", id: "Buka menu" },
    closeMenu: { en: "Close menu", id: "Tutup menu" },
    switchLang: { en: "Ganti ke Bahasa Indonesia", id: "Switch to English" },
  },
  hero: {
    quote: {
      en: "Code built with persistence, designed for performance.",
      id: "Kode dibangun dengan ketekunan, dirancang untuk performa.",
    },
    greeting: { en: "Hi, I'm", id: "Halo, saya" },
    interests: {
      en: "Interested in Web Development • Mobile Development • IT",
      id: "Fokus pada Pengembangan Web • Pengembangan Mobile • IT",
    },
    education: {
      en: "Computer Systems Graduate — STMIK Jaya Nusa",
      id: "Lulusan S1 Sistem Komputer — STMIK Jaya Nusa",
    },
    cv: { en: "Download CV", id: "Unduh CV" },
    viewProjects: { en: "View Projects", id: "Lihat Proyek" },
  },
  about: {
    title: { en: "More About Me", id: "Tentang Saya" },
    p1: {
      en: "I am a Computer Systems graduate with a strong interest in web development, mobile applications, databases, and information technology. I have experience building applications using PHP, Laravel, JavaScript, React Native, MySQL, Firebase, and modern web technologies.",
      id: "Saya lulusan S1 Sistem Komputer dengan minat besar pada pengembangan web, aplikasi mobile, basis data, dan teknologi informasi. Saya berpengalaman membangun aplikasi menggunakan PHP, Laravel, JavaScript, React Native, MySQL, Firebase, dan teknologi web modern.",
    },
    p2: {
      en: "Through academic projects and my thesis involving BLE and WhatsApp Bot integration, I developed analytical thinking, problem-solving, and teamwork skills.",
      id: "Melalui proyek akademik dan skripsi yang mengintegrasikan BLE dengan WhatsApp Bot, saya mengasah kemampuan berpikir analitis, pemecahan masalah, dan kerja sama tim.",
    },
    p3: {
      en: "I am highly motivated to continue learning and contribute to innovative digital solutions.",
      id: "Saya sangat termotivasi untuk terus belajar dan berkontribusi pada solusi digital yang inovatif.",
    },
    statSkills: { en: "Tools & Technologies", id: "Tools & Teknologi" },
    statProjects: { en: "Projects", id: "Proyek" },
  },
  experience: {
    eyebrow: { en: "Experience", id: "Pengalaman" },
    title: { en: "Work Experience", id: "Pengalaman Kerja" },
  },
  skills: {
    eyebrow: { en: "My Stack", id: "Stack Saya" },
    title: { en: "Tools & Technologies I Use", id: "Tools & Teknologi yang Saya Gunakan" },
    intro: {
      en: "The technologies I use help me build digital solutions that are scalable, modern, and focused on performance and user experience.",
      id: "Kombinasi teknologi yang saya gunakan membantu menciptakan solusi digital yang scalable, modern, dan berfokus pada performa serta pengalaman pengguna.",
    },
  },
  projects: {
    eyebrow: { en: "Portfolio", id: "Portofolio" },
    title: { en: "My Projects", id: "Proyek Saya" },
    intro: {
      en: "Some of the projects I have built, including websites, management applications, mobile apps, and systems using modern technologies.",
      id: "Berikut beberapa proyek yang telah saya kembangkan, mencakup website, aplikasi manajemen, aplikasi mobile, dan sistem berbasis teknologi modern.",
    },
    project: { en: "Project", id: "Proyek" },
    detail: { en: "🔍 View Details", id: "🔍 Lihat Detail" },
    detailEyebrow: { en: "Project Detail", id: "Detail Proyek" },
    source: { en: "Source Code", id: "Kode Sumber" },
    close: { en: "Close", id: "Tutup" },
    closeLabel: { en: "Close project details", id: "Tutup detail proyek" },
    screenshotOf: { en: "Screenshot of", id: "Tampilan" },
  },
  certs: {
    eyebrow: { en: "Certificates", id: "Sertifikat" },
    title: { en: "Licenses & Certifications", id: "Lisensi & Sertifikasi" },
    intro: {
      en: "Training and certifications I have completed. Click a card to view the full certificate.",
      id: "Pelatihan dan sertifikasi yang telah saya selesaikan. Klik kartu untuk melihat sertifikat dalam ukuran penuh.",
    },
    view: { en: "View certificate →", id: "Lihat sertifikat →" },
    altPrefix: { en: "Certificate", id: "Sertifikat" },
    altFrom: { en: "from", id: "dari" },
  },
  contact: {
    eyebrow: { en: "Contact Me", id: "Hubungi Saya" },
    title: { en: "Let's Build Something Great Together", id: "Mari Wujudkan Sesuatu yang Hebat Bersama" },
    intro: {
      en: "I am open to job opportunities, project collaborations, and discussions about technology and system development.",
      id: "Saya terbuka untuk peluang kerja, kolaborasi proyek, maupun diskusi seputar teknologi dan pengembangan sistem.",
    },
    education: { en: "Education", id: "Pendidikan" },
    educationValue: {
      en: "Bachelor of Computer Systems\nSTMIK Jaya Nusa",
      id: "S1 Sistem Komputer\nSTMIK Jaya Nusa",
    },
    name: { en: "Your Name", id: "Nama Anda" },
    email: { en: "Your Email", id: "Email Anda" },
    message: { en: "Write your message...", id: "Tulis pesan Anda..." },
    send: { en: "Send Message", id: "Kirim Pesan" },
    sending: { en: "Sending...", id: "Mengirim..." },
    sent: {
      en: "✓ Message sent. Thank you, I will reply soon!",
      id: "✓ Pesan terkirim. Terima kasih, saya akan segera membalas!",
    },
    error: {
      en: "Failed to send. Please try again or email me directly at rahmanfadlul229@gmail.com.",
      id: "Pesan gagal terkirim. Coba lagi atau email langsung ke rahmanfadlul229@gmail.com.",
    },
  },
  footer: {
    rights: { en: "All Rights Reserved", id: "Hak Cipta Dilindungi" },
    builtWith: { en: "Built with", id: "Dibuat dengan" },
    backToTop: { en: "Back to top", id: "Kembali ke atas" },
  },
};

/* ============================================================
   DATA
============================================================ */

const skills: { name: string; icon: React.ReactNode; role: L }[] = [
  { name: "Visual Studio Code", icon: <VscVscode size={38} />, role: { en: "Code Editor", id: "Code Editor" } },
  { name: "React Native", icon: <SiReact size={38} />, role: { en: "Mobile Framework", id: "Framework Mobile" } },
  { name: "React JS", icon: <SiReact size={38} />, role: { en: "Frontend Library", id: "Library Frontend" } },
  { name: "JavaScript", icon: <SiJavascript size={38} />, role: { en: "Programming Language", id: "Bahasa Pemrograman" } },
  { name: "PHP", icon: <FaPhp size={38} />, role: { en: "Programming Language", id: "Bahasa Pemrograman" } },
  { name: "Laravel", icon: <FaLaravel size={38} />, role: { en: "Framework", id: "Framework" } },
  { name: "MySQL", icon: <SiMysql size={38} />, role: { en: "Database", id: "Basis Data" } },
  { name: "Firebase", icon: <SiFirebase size={38} />, role: { en: "Backend Service", id: "Layanan Backend" } },
  { name: "Tailwind CSS", icon: <SiTailwindcss size={38} />, role: { en: "CSS Framework", id: "Framework CSS" } },
  { name: "GitHub", icon: <FaGithub size={38} />, role: { en: "Version Control", id: "Version Control" } },
];

type ProjectType = {
  title: string;
  image: string;
  description: L;
  tech: string[];
  link?: string;
  linkLabel?: L;
  repos?: { label: string; url: string }[];
  status: "Online" | "Project";
};

const liveProjects: ProjectType[] = [
  {
    title: "Jaya Home Inovasi",
    image: "/projects/jaya-home-inovasi-v2.png",
    description: {
      en: "Company website for Jaya Home Inovasi that presents the company profile, products, services, and business information professionally.",
      id: "Website perusahaan Jaya Home Inovasi yang menampilkan informasi perusahaan, produk, layanan, dan informasi bisnis secara profesional.",
    },
    tech: ["Laravel", "PHP", "MySQL"],
    link: "https://jayahomeinovasi.com",
    linkLabel: { en: "🌐 Visit Website", id: "🌐 Lihat Website" },
    repos: [{ label: "GitHub", url: "https://github.com/FadlulRahmanRamadhan/jaya-home-inovasi" }],
    status: "Online",
  },
  {
    title: "Stock Barang Jaya Home Inovasi",
    image: "/projects/stock-barang.png",
    description: {
      en: "Inventory management application to track incoming and outgoing goods, closing stock, and inventory reports in a structured way.",
      id: "Aplikasi manajemen stok barang untuk mengelola barang masuk, barang keluar, stok akhir, serta laporan persediaan secara terstruktur.",
    },
    tech: ["Laravel", "PHP", "MySQL"],
    link: "https://jayahomeinovasi.com/stock",
    linkLabel: { en: "📦 Open App", id: "📦 Buka Aplikasi" },
    status: "Online",
  },
  {
    title: "Sistem Penjualan Jaya Home Inovasi",
    image: "/projects/penjualan.png",
    description: {
      en: "Integrated sales and business management application for products, customers, sales transactions, invoices, payments, receivables, delivery notes, and reports.",
      id: "Aplikasi penjualan dan manajemen bisnis untuk mengelola data barang, pelanggan, transaksi penjualan, invoice, pembayaran, piutang, surat jalan, serta laporan secara terintegrasi.",
    },
    tech: ["React", "Laravel", "MySQL"],
    link: "https://app.jayahomeinovasi.com",
    linkLabel: { en: "🛒 Open Sales App", id: "🛒 Buka Aplikasi Penjualan" },
    repos: [
      { label: "Frontend", url: "https://github.com/FadlulRahmanRamadhan/program-penjualan-frontend" },
      { label: "Backend", url: "https://github.com/FadlulRahmanRamadhan/program-penjualan-backend" },
    ],
    status: "Online",
  },
];

const portfolioProjects: ProjectType[] = [
  {
    title: "Mini Cashflow Dashboard",
    image: "/projects/cashflow.png",
    description: {
      en: "A web-based financial management application designed to record income and expenses, generate reports, and provide transaction summaries. The system helps users monitor cash flow efficiently through an intuitive dashboard and structured data management.",
      id: "Aplikasi manajemen keuangan berbasis web untuk mencatat pemasukan dan pengeluaran, membuat laporan, dan menampilkan ringkasan transaksi. Sistem ini membantu pengguna memantau arus kas secara efisien melalui dashboard yang intuitif dan pengelolaan data yang terstruktur.",
    },
    tech: ["PHP", "MySQL", "Bootstrap"],
    repos: [{ label: "GitHub", url: "https://github.com/FadlulRahmanRamadhan/mini-cashflow-dashboard" }],
    status: "Project",
  },
  {
    title: "BLE Attendance System",
    image: "/projects/ble-attendance.png",
    description: {
      en: "A smart attendance system developed as a final project by integrating Bluetooth Low Energy (BLE) technology with a WhatsApp Bot. The application verifies student locations automatically and sends notifications in real time to improve attendance accuracy and monitoring.",
      id: "Sistem absensi pintar yang dikembangkan sebagai tugas akhir dengan mengintegrasikan teknologi Bluetooth Low Energy (BLE) dan WhatsApp Bot. Aplikasi memverifikasi lokasi siswa secara otomatis dan mengirim notifikasi secara real-time untuk meningkatkan akurasi dan pemantauan kehadiran.",
    },
    tech: ["React Native", "Firebase", "BLE"],
    status: "Project",
  },
  {
    title: "Parking Management System",
    image: "/projects/parking.png",
    description: {
      en: "A web-based parking management system built using Laravel to manage vehicle entry and exit records, parking history, and automatic fee calculations. The application improves operational efficiency through structured data processing and reporting features.",
      id: "Sistem manajemen parkir berbasis web yang dibangun dengan Laravel untuk mengelola data kendaraan masuk dan keluar, riwayat parkir, dan perhitungan tarif otomatis. Aplikasi ini meningkatkan efisiensi operasional melalui pengolahan data yang terstruktur dan fitur laporan.",
    },
    tech: ["Laravel", "MySQL", "Tailwind"],
    repos: [{ label: "GitHub", url: "https://github.com/FadlulRahmanRamadhan/sistem-manajemen-parkir" }],
    status: "Project",
  },
  {
    title: "News Portal",
    image: "/projects/news-portal.png",
    description: {
      en: "A dynamic news portal website featuring article management, category organization, and an administrative dashboard. The platform allows administrators to publish and manage content efficiently while providing users with an organized reading experience.",
      id: "Website portal berita dinamis dengan fitur pengelolaan artikel, kategori, dan dashboard admin. Platform ini memudahkan admin menerbitkan dan mengelola konten, sekaligus memberi pembaca pengalaman membaca yang tertata.",
    },
    tech: ["PHP", "MySQL", "JavaScript"],
    status: "Project",
  },
];

// Tombol "Download CV" baru muncul kalau ini diisi. Taruh file PDF di public/,
// lalu isi dengan path-nya, misalnya "/cv-fadlul.pdf".
const cvUrl: string | null = null;

const navItems: { href: string; label: L }[] = [
  { href: "#beranda", label: ui.nav.home },
  { href: "#tentang", label: ui.nav.about },
  { href: "#pengalaman", label: ui.nav.experience },
  { href: "#skill", label: ui.nav.skills },
  { href: "#proyek", label: ui.nav.projects },
  { href: "#sertifikat", label: ui.nav.certificates },
  { href: "#kontak", label: ui.nav.contact },
];

const certificates: { title: L; issuer: L; date: L; detail: L; image: string }[] = [
  {
    title: {
      en: "Basic Web Development with Node.js and React",
      id: "Pengembangan Web Dasar dengan Node.js dan React",
    },
    issuer: {
      en: "BPVP Padang — Ministry of Manpower of the Republic of Indonesia",
      id: "BPVP Padang — Kementerian Ketenagakerjaan RI",
    },
    date: { en: "July 2026", id: "Juli 2026" },
    detail: {
      en: "Competency-based training, 100 hours — 6 competency units (UI, SQL, OOP, database access)",
      id: "Pelatihan Berbasis Kompetensi, 100 jam — 6 unit kompetensi (UI, SQL, OOP, akses basis data)",
    },
    image: "/certificates/bpvp-web-nodejs-react.png",
  },
  {
    title: {
      en: "CCNAv7: Switching, Routing, and Wireless Essentials",
      id: "CCNAv7: Switching, Routing, and Wireless Essentials",
    },
    issuer: { en: "Cisco Networking Academy", id: "Cisco Networking Academy" },
    date: { en: "October 2024", id: "Oktober 2024" },
    detail: {
      en: "VLAN & inter-VLAN routing, STP, EtherChannel, WLAN, switch security, IPv4/IPv6 routing",
      id: "VLAN & inter-VLAN routing, STP, EtherChannel, WLAN, keamanan switch, routing IPv4/IPv6",
    },
    image: "/certificates/cisco-ccna-srwe.png",
  },
  {
    title: { en: "Java Programming", id: "Java Programming" },
    issuer: { en: "Oracle Academy", id: "Oracle Academy" },
    date: { en: "February 2023", id: "Februari 2023" },
    detail: {
      en: "Completed the Java Programming course final exam",
      id: "Penyelesaian ujian akhir kursus Java Programming",
    },
    image: "/certificates/oracle-java-programming.png",
  },
  {
    title: { en: "Java Fundamentals", id: "Java Fundamentals" },
    issuer: { en: "Oracle Academy", id: "Oracle Academy" },
    date: { en: "August 2022", id: "Agustus 2022" },
    detail: {
      en: "Completed the Java Fundamentals course final exam",
      id: "Penyelesaian ujian akhir kursus Java Fundamentals",
    },
    image: "/certificates/oracle-java-fundamentals.png",
  },
];

const experiences: {
  role: string;
  company: string;
  companyUrl: string;
  points: L[];
  tech: string[];
}[] = [
  {
    role: "Programmer",
    company: "Jaya Home Inovasi",
    companyUrl: "https://jayahomeinovasi.com",
    points: [
      {
        en: "Built and maintained the official company website showcasing its profile, products, and services.",
        id: "Membangun dan merawat website resmi perusahaan untuk menampilkan profil, produk, dan layanan.",
      },
      {
        en: "Developed an inventory management app: incoming goods, outgoing goods, closing stock, and inventory reports.",
        id: "Mengembangkan aplikasi manajemen stok barang: barang masuk, barang keluar, stok akhir, dan laporan persediaan.",
      },
      {
        en: "Developed an integrated sales system: products, customers, transactions, invoices, payments, receivables, delivery notes, and reports.",
        id: "Mengembangkan sistem penjualan terintegrasi: data barang, pelanggan, transaksi, invoice, pembayaran, piutang, surat jalan, dan laporan.",
      },
      {
        en: "Handled both frontend and backend, from database design to running the apps on production servers.",
        id: "Menangani frontend dan backend, mulai dari desain database hingga aplikasi berjalan di server produksi.",
      },
    ],
    tech: ["Laravel", "PHP", "React", "MySQL"],
  },
];

type Star = {
  id: number;
  left: number;
  top: number;
  size: number;
  delay: number;
};

function generateStars(): Star[] {
  let seed = 42;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  return Array.from({ length: 60 }, (_, i) => ({
    id: i,
    left: Math.round(rand() * 10000) / 100,
    top: Math.round(rand() * 10000) / 100,
    size: Math.round((rand() * 2 + 1) * 100) / 100,
    delay: Math.round(rand() * 300) / 100,
  }));
}

/* ============================================================
   HOME
============================================================ */

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<ProjectType | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [showTop, setShowTop] = useState(false);
  const [stars] = useState<Star[]>(generateStars);
  const [menuOpen, setMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const heroRef = useRef<HTMLDivElement>(null);
  const fullName = "Fadlul Rahman Ramadhan";

  /* Bahasa aktif: disimpan di localStorage, default English */
  const lang = useSyncExternalStore(subscribeLang, getLangSnapshot, getLangServerSnapshot);
  const t = (text: L) => text[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  /* AOS init (dimatikan jika pengguna memilih kurangi animasi) */
  useEffect(() => {
    AOS.init({
      duration: 900,
      once: true,
      easing: "ease-out-cubic",
      disable: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }, []);

  /* Modal proyek: tutup dengan Esc + kunci scroll halaman */
  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedProject]);

  /* Kirim form kontak tanpa meninggalkan halaman */
  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setFormStatus("sending");
    try {
      const res = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error("Gagal mengirim");
      form.reset();
      setFormStatus("sent");
    } catch {
      setFormStatus("error");
    }
  };

  /* Bintang dibuat deterministik (seeded) -> aman untuk hydration */

  /* Scroll progress + shrink nav + back to top */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(h > 0 ? (y / h) * 100 : 0);
      setScrolled(y > 40);
      setShowTop(y > 600);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Typing effect */
  useEffect(() => {
    let i = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? fullName.length
      : 0;
    const timer = setInterval(() => {
      if (i <= fullName.length) {
        setTypedText(fullName.slice(0, i));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 70);
    return () => clearInterval(timer);
  }, []);

  /* Parallax on hero */
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  /* Cursor glow (desktop only) */
  const cursorRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const el = cursorRef.current;
    if (!el) return;
    const move = (e: MouseEvent) => {
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <main className="bg-[#07070f] text-white overflow-x-hidden relative selection:bg-purple-500/40">
      {/* ============================================================
          GLOBAL STYLES + ANIMATIONS
      ============================================================ */}
      <style jsx global>{`
        html { scroll-behavior: smooth; }
        body { background: #07070f; }

        ::-webkit-scrollbar { width: 10px; }
        ::-webkit-scrollbar-track { background: #0a0a1a; }
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #a855f7, #ec4899);
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, #c084fc, #f472b6);
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes floatSlow {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(10px, -15px) rotate(8deg); }
        }
        @keyframes glowPulse {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.08); }
        }
        @keyframes shine {
          0% { transform: translateX(-120%) skewX(-20deg); }
          100% { transform: translateX(220%) skewX(-20deg); }
        }
        @keyframes ringRotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes badgePulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(74, 222, 128, 0.5); }
          50% { box-shadow: 0 0 0 8px rgba(74, 222, 128, 0); }
        }
        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 1; }
        }
        @keyframes modalSpring {
          0% { transform: scale(0.85) translateY(30px); opacity: 0; }
          60% { transform: scale(1.02) translateY(-4px); opacity: 1; }
          100% { transform: scale(1) translateY(0); opacity: 1; }
        }
        @keyframes modalFade {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }

        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-floatSlow { animation: floatSlow 8s ease-in-out infinite; }
        .animate-glowPulse { animation: glowPulse 4s ease-in-out infinite; }
        .animate-ringRotate { animation: ringRotate 8s linear infinite; }
        .animate-badgePulse { animation: badgePulse 2s ease-in-out infinite; }

        .btn-shine { position: relative; overflow: hidden; }
        .btn-shine::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(120deg, transparent 30%, rgba(255,255,255,0.35) 50%, transparent 70%);
          transform: translateX(-120%) skewX(-20deg);
        }
        .btn-shine:hover::after {
          animation: shine 1s ease-out;
        }

        .text-gradient-animated {
          background: linear-gradient(90deg, #a855f7, #ec4899, #22d3ee, #a855f7);
          background-size: 300% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: gradientShift 6s ease-in-out infinite;
        }

        .reveal {
          opacity: 0;
          transform: translateY(40px);
          filter: blur(8px);
          transition: opacity 0.9s ease, transform 0.9s ease, filter 0.9s ease;
        }
        .reveal.in {
          opacity: 1;
          transform: translateY(0);
          filter: blur(0);
        }

        .star {
          position: absolute;
          border-radius: 50%;
          background: white;
          animation: twinkle 3s ease-in-out infinite;
        }

        .modal-backdrop { animation: modalFade 0.3s ease-out; }
        .modal-content { animation: modalSpring 0.5s cubic-bezier(0.34, 1.56, 0.64, 1); }

        .tilt-card {
          transition: transform 0.4s ease, box-shadow 0.4s ease, border-color 0.4s ease;
          transform-style: preserve-3d;
        }

        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
          .reveal { opacity: 1; transform: none; filter: none; }
        }
      `}</style>

      {/* ============= SCROLL PROGRESS BAR ============= */}
      <div className="fixed top-0 left-0 right-0 z-[200] h-[3px] bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400 shadow-[0_0_12px_rgba(168,85,247,0.8)] transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* ============= CURSOR GLOW ============= */}
      <div
        ref={cursorRef}
        className="hidden md:block pointer-events-none fixed -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full z-[1] opacity-40"
        style={{
          background:
            "radial-gradient(circle, rgba(168,85,247,0.35) 0%, rgba(236,72,153,0.15) 40%, transparent 70%)",
          filter: "blur(20px)",
        }}
      />

      {/* ============= STARFIELD BACKGROUND ============= */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-purple-600/20 blur-[120px] animate-glowPulse" />
        <div
          className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-pink-500/20 blur-[150px] animate-glowPulse"
          style={{ animationDelay: "1.5s" }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-cyan-400/10 blur-[200px]" />

        {stars.map((s) => (
          <span
            key={s.id}
            className="star"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animationDelay: `${s.delay}s`,
              boxShadow: "0 0 6px rgba(255,255,255,0.8)",
            }}
          />
        ))}
      </div>

      {/* ============= NAVBAR ============= */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#07070f]/80 backdrop-blur-xl border-b border-white/10 py-2"
            : "bg-transparent py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6">
          <a href="#beranda" className="text-2xl sm:text-3xl font-bold text-gradient-animated">
            Portofolio
          </a>

          {/* Menu desktop */}
          <div className="hidden lg:flex gap-3 xl:gap-4 bg-white/5 backdrop-blur-xl px-6 py-3 rounded-2xl border border-white/10">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative text-sm xl:text-base text-gray-300 hover:text-purple-400 transition-all duration-300 px-1"
              >
                {t(item.label)}
                <span className="absolute left-0 -bottom-0.5 h-[2px] w-0 bg-gradient-to-r from-purple-400 to-pink-400 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2 xl:gap-3">
          {/* Tombol ganti bahasa */}
          <button
            type="button"
            onClick={() => saveLang(lang === "en" ? "id" : "en")}
            aria-label={t(ui.nav.switchLang)}
            title={t(ui.nav.switchLang)}
            className="h-11 px-1 rounded-xl bg-white/5 border border-white/10 flex items-center text-xs font-semibold"
          >
            <span className={`px-2 py-1.5 rounded-lg transition-colors ${lang === "id" ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white" : "text-gray-400"}`}>
              ID
            </span>
            <span className={`px-2 py-1.5 rounded-lg transition-colors ${lang === "en" ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white" : "text-gray-400"}`}>
              EN
            </span>
          </button>

          {/* Tombol hamburger (mobile) */}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? t(ui.nav.closeMenu) : t(ui.nav.openMenu)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="lg:hidden w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex flex-col items-center justify-center gap-1.5"
          >
            <span className={`block h-0.5 w-5 bg-white transition-transform duration-300 ${menuOpen ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`block h-0.5 w-5 bg-white transition-opacity duration-300 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-5 bg-white transition-transform duration-300 ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
          </div>
        </div>

        {/* Menu mobile */}
        <div
          id="mobile-menu"
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
          }`}
        >
          <div className="mx-4 mt-3 mb-2 flex flex-col bg-[#0f0f22]/95 backdrop-blur-xl rounded-2xl border border-white/10 p-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                tabIndex={menuOpen ? 0 : -1}
                className="px-4 py-3 rounded-xl text-gray-300 hover:text-purple-300 hover:bg-white/5 transition-colors"
              >
                {t(item.label)}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* ============= HERO ============= */}
      <section
        id="beranda"
        ref={heroRef}
        className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 lg:gap-24 px-4 sm:px-8 md:px-16 lg:px-24 pt-28 md:pt-24"
      >
        <div data-aos="fade-right" className="max-w-xl text-center md:text-left">
          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="flex flex-col sm:flex-row items-center gap-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 w-full sm:w-fit max-w-full mb-8 mx-auto md:mx-0 shadow-[0_0_30px_rgba(168,85,247,0.1)] hover:shadow-[0_0_50px_rgba(168,85,247,0.3)] transition-shadow duration-500"
          >
            <Image
              src="/foto-wisuda.jpg"
              alt="Foto Fadlul Rahman Ramadhan"
              width={96}
              height={96}
              className="w-12 h-12 rounded-lg object-cover transition-all duration-500 hover:scale-125 hover:rotate-6 hover:shadow-[0_0_25px_rgba(168,85,247,0.7)] cursor-pointer"
            />
            <div>
              <p className="text-purple-400 text-xl leading-none">❝</p>
              <p className="text-gray-300 italic text-sm">
                &quot;{t(ui.hero.quote)}&quot;
              </p>
            </div>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 leading-tight">
            {t(ui.hero.greeting)}{" "}
            <span className="text-gradient-animated">
              {typedText}
              <span className="inline-block w-[2px] h-[1em] bg-purple-400 align-middle ml-1 animate-pulse" />
            </span>
          </h1>

          <p
            data-aos="fade-up"
            data-aos-delay="400"
            className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-4"
          >
            {t(ui.hero.interests)}
          </p>

          <p data-aos="fade-up" data-aos-delay="500" className="text-purple-400 mb-6 sm:mb-8">
            {t(ui.hero.education)}
          </p>

          <div
            data-aos="zoom-in"
            data-aos-delay="600"
            className="flex flex-wrap justify-center md:justify-start gap-3 sm:gap-4"
          >
            {cvUrl && (
              <MagneticButton
                as="a"
                href={cvUrl}
                download
                className="btn-shine bg-gradient-to-r from-purple-600 to-pink-600 px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl text-sm sm:text-base font-medium shadow-[0_0_30px_rgba(168,85,247,0.25)] hover:shadow-[0_0_50px_rgba(168,85,247,0.5)] inline-block"
              >
                {t(ui.hero.cv)}
              </MagneticButton>
            )}

            <MagneticButton
              onClick={() =>
                document.getElementById("proyek")?.scrollIntoView({ behavior: "smooth" })
              }
              className={
                cvUrl
                  ? "bg-white/5 backdrop-blur-xl border border-white/10 px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl text-sm sm:text-base hover:bg-white/10"
                  : "btn-shine bg-gradient-to-r from-purple-600 to-pink-600 px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl text-sm sm:text-base font-medium shadow-[0_0_30px_rgba(168,85,247,0.25)] hover:shadow-[0_0_50px_rgba(168,85,247,0.5)]"
              }
            >
              {t(ui.hero.viewProjects)}
            </MagneticButton>
          </div>
        </div>

        <div className="relative" data-aos="fade-left" data-aos-delay="300">
          <div className="absolute inset-0 rounded-[140px] bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400 blur-2xl opacity-40 animate-glowPulse" />
          <div className="absolute -inset-3 rounded-[150px] border-2 border-dashed border-purple-500/40 animate-ringRotate" />

          <div className="hidden sm:flex absolute -top-4 -left-4 w-12 h-12 rounded-full bg-white/5 backdrop-blur-xl border border-purple-500/30 items-center justify-center text-purple-400 animate-float shadow-[0_0_20px_rgba(168,85,247,0.4)]">
            <SiReact size={22} />
          </div>
          <div
            className="hidden sm:flex absolute top-1/4 -right-6 w-12 h-12 rounded-full bg-white/5 backdrop-blur-xl border border-pink-500/30 items-center justify-center text-pink-400 animate-floatSlow shadow-[0_0_20px_rgba(236,72,153,0.4)]"
            style={{ animationDelay: "0.5s" }}
          >
            <FaLaravel size={22} />
          </div>
          <div
            className="hidden sm:flex absolute bottom-1/4 -left-8 w-12 h-12 rounded-full bg-white/5 backdrop-blur-xl border border-cyan-500/30 items-center justify-center text-cyan-400 animate-float shadow-[0_0_20px_rgba(34,211,238,0.4)]"
            style={{ animationDelay: "1s" }}
          >
            <SiMysql size={22} />
          </div>
          <div
            className="hidden sm:flex absolute -bottom-2 right-4 w-12 h-12 rounded-full bg-white/5 backdrop-blur-xl border border-purple-500/30 items-center justify-center text-purple-400 animate-floatSlow shadow-[0_0_20px_rgba(168,85,247,0.4)]"
            style={{ animationDelay: "1.5s" }}
          >
            <SiJavascript size={22} />
          </div>

          <Image
            src="/foto-wisuda.jpg"
            alt="Fadlul Rahman Ramadhan saat wisuda di STMIK Jaya Nusa"
            width={853}
            height={1280}
            sizes="(min-width: 1024px) 350px, (min-width: 768px) 224px, 192px"
            preload
            className="relative w-40 h-56 sm:w-48 sm:h-64 md:w-56 md:h-80 lg:w-[350px] lg:h-[500px] object-cover rounded-[120px] sm:rounded-[160px] lg:rounded-[180px] border-2 border-purple-500/50 shadow-[0_0_60px_rgba(168,85,247,0.3)] transition-transform duration-500 hover:scale-105"
            style={{ transform: "translate(var(--mx, 0), var(--my, 0))" }}
          />
        </div>
      </section>

      {/* ============= ABOUT ============= */}
      <SectionReveal id="tentang">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-8 sm:mb-12 text-gradient-animated relative inline-block mx-auto w-fit">
          {t(ui.about.title)}
          <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full shadow-[0_0_20px_rgba(168,85,247,0.6)]" />
        </h2>

        <div className="max-w-4xl mx-auto mt-4 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 px-6 sm:px-8 md:px-10 py-6 shadow-[0_0_40px_rgba(168,85,247,0.05)] hover:shadow-[0_0_60px_rgba(168,85,247,0.2)] hover:border-purple-500/40 transition-all duration-500">
          <p className="text-gray-300 text-sm sm:text-base leading-6 sm:leading-7">
            {t(ui.about.p1)}
            <br />
            <br />
            {t(ui.about.p2)}
            <br />
            <br />
            {t(ui.about.p3)}
          </p>

          <div className="flex flex-col sm:flex-row justify-between items-center sm:items-end gap-4 mt-8">
            <Image
              src="/foto-wisuda.jpg"
              alt="Foto profil Fadlul Rahman Ramadhan"
              width={112}
              height={128}
              className="w-14 h-16 rounded-md object-cover border border-purple-500/30"
            />

            <div className="flex gap-4 sm:gap-6">
              <CounterStat value={skills.length} label={t(ui.about.statSkills)} />
              <CounterStat
                value={liveProjects.length + portfolioProjects.length}
                label={t(ui.about.statProjects)}
              />
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* ============= EXPERIENCE ============= */}
      <SectionReveal id="pengalaman" compact>
        <p className="text-purple-400 uppercase mb-2 text-sm sm:text-base tracking-widest text-center">
          {t(ui.experience.eyebrow)}
        </p>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-12 text-gradient-animated text-center">
          {t(ui.experience.title)}
        </h2>

        <div className="max-w-4xl mx-auto relative pl-8 sm:pl-10">
          <div className="absolute left-2 sm:left-3 top-2 bottom-2 w-[2px] bg-gradient-to-b from-purple-500 via-pink-500 to-transparent" />

          {experiences.map((exp) => (
            <div key={exp.company} data-aos="fade-up" className="relative">
              <span className="absolute -left-[30px] sm:-left-[35px] top-7 w-4 h-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 shadow-[0_0_15px_rgba(168,85,247,0.8)]" />

              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 hover:border-purple-500/40 hover:shadow-[0_0_50px_rgba(168,85,247,0.2)] transition-all duration-500">
                <h3 className="text-xl sm:text-2xl font-bold text-white">{exp.role}</h3>
                <a
                  href={exp.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-purple-400 hover:text-pink-400 transition-colors mt-1 mb-5"
                >
                  {exp.company}
                </a>

                <ul className="space-y-3 mb-6">
                  {exp.points.map((point) => (
                    <li key={point.en} className="flex gap-3 text-gray-300 text-sm sm:text-base leading-6">
                      <span className="text-pink-400 mt-0.5">▹</span>
                      <span>{t(point)}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((tech) => (
                    <span
                      key={tech}
                      className="border border-purple-500/30 bg-purple-500/5 px-3 py-1 rounded-full text-xs sm:text-sm text-purple-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </SectionReveal>

      {/* ============= SKILLS ============= */}
      <SectionReveal id="skill">
        <p className="text-purple-400 uppercase mb-2 text-sm sm:text-base tracking-widest">
          {t(ui.skills.eyebrow)}
        </p>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-gradient-animated">
          {t(ui.skills.title)}
        </h2>

        <p className="text-gray-400 mb-8 sm:mb-10 text-sm sm:text-base max-w-2xl">
          {t(ui.skills.intro)}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {skills.map((skill, index) => (
            <TiltCard key={index} delay={index * 80}>
              <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="flex items-center gap-4">
                <div className="text-purple-400 group-hover:text-pink-400 group-hover:scale-110 group-hover:-rotate-6 transition-all duration-300">
                  {skill.icon}
                </div>
                <div>
                  <h3 className="font-bold text-sm sm:text-base text-white group-hover:text-purple-300 transition-colors">
                    {skill.name}
                  </h3>
                  <p className="text-gray-400 text-xs sm:text-sm">{t(skill.role)}</p>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </SectionReveal>

      {/* ============= PROJECTS ============= */}
      <SectionReveal id="proyek">
        <p className="text-purple-400 text-sm uppercase text-center mb-2 tracking-widest">
          {t(ui.projects.eyebrow)}
        </p>

        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center text-gradient-animated mb-4 sm:mb-6">
          {t(ui.projects.title)}
        </h2>

        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-10 sm:mb-16 text-sm sm:text-base px-4">
          {t(ui.projects.intro)}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 items-start">
          {liveProjects.map((p, i) => (
            <ProjectCard key={p.title} project={p} delay={i * 100} lang={lang} />
          ))}
          {portfolioProjects.map((p, i) => (
            <ProjectCard
              key={p.title}
              project={p}
              delay={(i + 3) * 100}
              lang={lang}
              onDetail={() => setSelectedProject(p)}
            />
          ))}
        </div>

        {selectedProject && (
          <div
            className="modal-backdrop fixed inset-0 z-[100] flex items-center justify-center px-4 py-6 bg-black/80 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label={selectedProject.title}
              className="modal-content relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#0f0f22] border border-white/10 rounded-3xl shadow-[0_0_80px_rgba(168,85,247,0.35)]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                autoFocus
                aria-label={t(ui.projects.closeLabel)}
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 border border-white/10 text-white text-xl hover:bg-red-500/80 hover:rotate-90 transition-all duration-300"
              >
                ×
              </button>

              <div className="relative w-full h-56 sm:h-72">
                <Image
                  src={selectedProject.image}
                  alt={`${t(ui.projects.screenshotOf)} ${selectedProject.title}`}
                  fill
                  sizes="(min-width: 768px) 768px, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-purple-400 text-sm uppercase mb-2 tracking-widest">
                  {t(ui.projects.detailEyebrow)}
                </p>

                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                  {selectedProject.title}
                </h3>

                <p className="text-gray-400 leading-7 mb-6">
                  {t(selectedProject.description)}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedProject.tech.map((technology) => (
                    <span
                      key={technology}
                      className="border border-purple-500/30 bg-purple-500/5 px-3 py-1.5 rounded-full text-sm text-purple-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {selectedProject.repos && (
                  <div className="flex flex-wrap gap-3 mb-4">
                    {selectedProject.repos.map((repo) => (
                      <a
                        key={repo.url}
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-3 rounded-xl text-sm font-medium"
                      >
                        <FaGithub /> {t(ui.projects.source)}
                        {selectedProject.repos!.length > 1 ? ` (${repo.label})` : ""}
                      </a>
                    ))}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="w-full border border-white/10 bg-white/5 text-gray-300 px-4 py-3 rounded-xl hover:bg-white/10 transition-all"
                >
                  {t(ui.projects.close)}
                </button>
              </div>
            </div>
          </div>
        )}
      </SectionReveal>

      {/* ============= CERTIFICATES ============= */}
      <SectionReveal id="sertifikat" compact>
        <p className="text-purple-400 uppercase mb-2 text-sm sm:text-base tracking-widest text-center">
          {t(ui.certs.eyebrow)}
        </p>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-gradient-animated text-center">
          {t(ui.certs.title)}
        </h2>

        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-10 sm:mb-14 text-sm sm:text-base px-4">
          {t(ui.certs.intro)}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6 max-w-5xl mx-auto">
          {certificates.map((cert, i) => (
            <a
              key={cert.image}
              href={cert.image}
              target="_blank"
              rel="noopener noreferrer"
              data-aos="fade-up"
              data-aos-delay={i * 100}
              className="group flex flex-col bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden hover:border-purple-500/50 hover:-translate-y-2 hover:shadow-[0_0_50px_rgba(168,85,247,0.25)] transition-all duration-500"
            >
              <div className="relative shrink-0 h-48 sm:h-52 bg-white overflow-hidden">
                <Image
                  src={cert.image}
                  alt={`${t(ui.certs.altPrefix)} ${t(cert.title)} ${t(ui.certs.altFrom)} ${t(cert.issuer)}`}
                  fill
                  sizes="(min-width: 640px) 480px, 100vw"
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-5 sm:p-6 flex flex-col flex-1">
                <p className="text-xs uppercase tracking-widest text-purple-400 mb-2">
                  {t(cert.date)}
                </p>
                <h3 className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors">
                  {t(cert.title)}
                </h3>
                <p className="text-pink-300 text-sm mt-1">{t(cert.issuer)}</p>
                <p className="text-gray-400 text-sm leading-6 mt-3 flex-1">{t(cert.detail)}</p>
                <span className="text-sm text-purple-400 mt-4 group-hover:text-pink-400 transition-colors">
                  {t(ui.certs.view)}
                </span>
              </div>
            </a>
          ))}
        </div>
      </SectionReveal>

      {/* ============= CONTACT ============= */}
      <SectionReveal id="kontak">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-purple-400 uppercase mb-2 text-sm sm:text-base tracking-widest">
            {t(ui.contact.eyebrow)}
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-gradient-animated">
            {t(ui.contact.title)}
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto mb-8 sm:mb-12 text-sm sm:text-base px-4">
            {t(ui.contact.intro)}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          <div className="space-y-6">
            {[
              {
                title: "Email",
                value: "rahmanfadlul229@gmail.com",
                href: "mailto:rahmanfadlul229@gmail.com",
              },
              {
                title: "GitHub",
                value: "github.com/FadlulRahmanRamadhan",
                href: "https://github.com/FadlulRahmanRamadhan",
                external: true,
              },
              {
                title: t(ui.contact.education),
                value: t(ui.contact.educationValue),
              },
            ].map((item, index) => {
              const Tag = item.href ? "a" : "div";
              return (
                <Tag
                  key={item.title}
                  {...(item.href ? { href: item.href } : {})}
                  {...(item.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  data-aos="fade-right"
                  data-aos-delay={(index + 1) * 100}
                  className={`group relative block bg-white/5 backdrop-blur-xl p-5 sm:p-6 rounded-2xl border border-white/10 hover:border-purple-500/50 hover:-translate-y-2 hover:shadow-[0_0_40px_rgba(168,85,247,0.2)] transition-all duration-300 overflow-hidden ${
                    item.href ? "cursor-pointer" : ""
                  }`}
                >
                  <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <h3 className="text-lg sm:text-xl font-semibold mb-2 text-white">
                    {item.title}
                  </h3>
                  <p
                    className={`text-sm sm:text-base break-words whitespace-pre-line ${
                      item.href
                        ? "text-gray-400 group-hover:text-purple-300 transition-colors"
                        : "text-gray-400"
                    }`}
                  >
                    {item.value}
                  </p>
                </Tag>
              );
            })}
          </div>

          <div
            data-aos="fade-left"
            data-aos-delay="200"
            className="bg-white/5 backdrop-blur-xl p-6 sm:p-8 rounded-2xl border border-white/10 hover:border-purple-500/50 hover:shadow-[0_0_40px_rgba(168,85,247,0.2)] transition-all duration-300"
          >
            <form
              action="https://formspree.io/f/mojgrnnv"
              method="POST"
              onSubmit={handleContactSubmit}
              className="space-y-4 sm:space-y-5"
            >
              <input
                type="text"
                name="name"
                placeholder={t(ui.contact.name)}
                required
                className="w-full p-3 sm:p-4 rounded-xl bg-white/5 outline-none border border-white/10 focus:border-purple-500/70 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 text-sm sm:text-base text-white placeholder:text-gray-500"
              />

              <input
                type="email"
                name="_replyto"
                placeholder={t(ui.contact.email)}
                required
                className="w-full p-3 sm:p-4 rounded-xl bg-white/5 outline-none border border-white/10 focus:border-purple-500/70 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 text-sm sm:text-base text-white placeholder:text-gray-500"
              />

              <textarea
                rows={6}
                name="message"
                placeholder={t(ui.contact.message)}
                required
                className="w-full p-3 sm:p-4 rounded-xl bg-white/5 outline-none border border-white/10 focus:border-purple-500/70 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 text-sm sm:text-base text-white placeholder:text-gray-500 resize-none"
              />

              <button
                type="submit"
                disabled={formStatus === "sending"}
                className="btn-shine w-full bg-gradient-to-r from-purple-600 to-pink-600 py-3 sm:py-4 rounded-xl hover:-translate-y-1 transition-all duration-300 text-sm sm:text-base font-medium shadow-[0_0_30px_rgba(168,85,247,0.25)] hover:shadow-[0_0_50px_rgba(168,85,247,0.5)] disabled:opacity-60 disabled:cursor-wait disabled:hover:translate-y-0"
              >
                {formStatus === "sending" ? t(ui.contact.sending) : t(ui.contact.send)}
              </button>

              <p aria-live="polite" className="text-sm text-center min-h-5">
                {formStatus === "sent" && (
                  <span className="text-green-400">
                    {t(ui.contact.sent)}
                  </span>
                )}
                {formStatus === "error" && (
                  <span className="text-red-400">
                    {t(ui.contact.error)}
                  </span>
                )}
              </p>
            </form>
          </div>
        </div>
      </SectionReveal>

      {/* ============= FOOTER ============= */}
      <footer className="py-8 sm:py-10 border-t border-white/5 mt-12 sm:mt-20">
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-8 mb-6 sm:mb-8 text-gray-400">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-purple-400 transition-all duration-300 text-sm sm:text-base"
            >
              {t(item.label)}
            </a>
          ))}
        </div>

        <div className="flex justify-center gap-6 sm:gap-8 text-2xl sm:text-3xl mb-6 sm:mb-8">
          {[
            {
              href: "https://github.com/FadlulRahmanRamadhan",
              icon: <FaGithub />,
              color: "hover:text-purple-400",
            },
            {
              href: "https://instagram.com/fadlulrahmannn",
              icon: <FaInstagram />,
              color: "hover:text-pink-400",
            },
            {
              href: "https://www.linkedin.com/in/fadlul-rahman-ramadhan-230716380",
              icon: <FaLinkedin />,
              color: "hover:text-cyan-400",
            },
          ].map((s) => (
            <a
              key={s.href}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`text-gray-400 ${s.color} hover:scale-125 hover:-translate-y-1 transition-all duration-300`}
            >
              {s.icon}
            </a>
          ))}
        </div>

        <p className="text-center text-gray-500 text-sm sm:text-base">
          © 2026 Fadlul Rahman Ramadhan — {t(ui.footer.rights)}
        </p>

        <p className="text-center text-gray-600 mt-3 text-xs sm:text-sm">
          {t(ui.footer.builtWith)} <span className="text-purple-400 font-semibold">Next.js</span> &{" "}
          <span className="text-pink-400 font-semibold">Tailwind CSS</span>
        </p>
      </footer>

      {/* ============= BACK TO TOP ============= */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-6 right-6 z-[150] w-12 h-12 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 shadow-[0_0_25px_rgba(168,85,247,0.6)] flex items-center justify-center text-white text-xl transition-all duration-500 hover:scale-110 hover:-translate-y-1 ${
          showTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
        }`}
        aria-label={t(ui.footer.backToTop)}
      >
        ↑
      </button>
    </main>
  );
}

/* ============================================================
   MAGNETIC BUTTON
============================================================ */
type MagneticButtonProps = React.HTMLAttributes<HTMLElement> & {
  as?: "button" | "a";
  href?: string;
  download?: boolean;
};

function MagneticButton({
  children,
  className = "",
  as = "button",
  ...props
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as as React.ElementType;

  const onMove = useCallback((e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.25;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.25;
    el.style.transform = `translate(${x}px, ${y}px) scale(1.05)`;
  }, []);

  const onLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translate(0, 0) scale(1)";
  }, []);

  return (
    <Tag
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`cursor-pointer transition-transform duration-200 ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}

/* ============================================================
   TILT CARD (3D)
============================================================ */
function TiltCard({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-8px)`;
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "perspective(800px) rotateY(0) rotateX(0) translateY(0)";
  };

  return (
    <div
      ref={ref}
      data-aos="fade-up"
      data-aos-delay={delay}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="tilt-card group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 sm:p-6 hover:border-purple-500/50 hover:shadow-[0_0_40px_rgba(168,85,247,0.25)] overflow-hidden"
    >
      {children}
    </div>
  );
}

/* ============================================================
   SECTION REVEAL WRAPPER
============================================================ */
function SectionReveal({
  id,
  children,
  compact = false,
}: {
  id: string;
  children: React.ReactNode;
  compact?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id={id}
      ref={ref}
      className={`${compact ? "" : "min-h-screen "}px-4 sm:px-8 md:px-16 lg:px-24 py-12 sm:py-16 md:py-20 reveal ${
        visible ? "in" : ""
      }`}
    >
      {children}
    </section>
  );
}

/* ============================================================
   COUNTER STAT
============================================================ */
function CounterStat({
  value,
  suffix = "",
  label,
}: {
  value: number;
  suffix?: string;
  label: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let i = 0;
          const timer = setInterval(() => {
            i++;
            setCount(i);
            if (i >= value) clearInterval(timer);
          }, 120);
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [value]);

  return (
    <div
      ref={ref}
      className="bg-white/5 backdrop-blur-xl rounded-2xl px-6 sm:px-8 md:px-10 py-4 sm:py-6 text-center border border-white/10 hover:border-purple-500/50 hover:-translate-y-1 transition-all duration-300"
    >
      <h3 className="text-3xl sm:text-4xl font-bold text-gradient-animated">
        {count}
        {suffix}
      </h3>
      <p className="text-gray-400 mt-2 text-sm sm:text-base">{label}</p>
    </div>
  );
}

/* ============================================================
   PROJECT CARD
============================================================ */
function ProjectCard({
  project,
  delay,
  lang,
  onDetail,
}: {
  project: ProjectType;
  delay: number;
  lang: Lang;
  onDetail?: () => void;
}) {
  const isOnline = project.status === "Online";
  const t = (text: L) => text[lang];

  return (
    <div
      data-aos="fade-up"
      data-aos-delay={delay}
      className="group relative flex flex-col bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden hover:border-purple-500/50 hover:-translate-y-2 hover:shadow-[0_0_50px_rgba(168,85,247,0.25)] transition-all duration-500"
    >
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />

      <div className="relative h-52 overflow-hidden bg-black/30">
        <Image
          src={project.image}
          alt={`${t(ui.projects.screenshotOf)} ${project.title}`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07070f] via-transparent to-transparent opacity-70" />

        <span
          className={`absolute top-4 right-4 text-xs px-3 py-1.5 rounded-full border backdrop-blur-md ${
            isOnline
              ? "border-green-500/50 bg-black/60 text-green-400 animate-badgePulse"
              : "border-purple-500/50 bg-black/60 text-purple-400"
          }`}
        >
          {isOnline ? "● Online" : t(ui.projects.project)}
        </span>
      </div>

      <div className="flex flex-col flex-1 p-6">
        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors duration-300">
          {project.title}
        </h3>
        <p className="text-gray-400 leading-6 mb-5 text-sm flex-1">
          {t(project.description)}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="border border-white/20 px-3 py-1 rounded-full text-xs text-gray-300 group-hover:border-purple-500/40 group-hover:text-purple-200 transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          {project.link && project.linkLabel ? (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine flex items-center justify-center w-full bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-3 rounded-xl hover:-translate-y-0.5 transition-transform duration-300 text-sm font-medium"
            >
              {t(project.linkLabel)}
            </a>
          ) : (
            <button
              type="button"
              onClick={onDetail}
              className="flex items-center justify-center w-full border border-purple-500/50 text-purple-400 px-4 py-3 rounded-xl hover:bg-purple-500/10 hover:border-purple-400 hover:-translate-y-0.5 transition-all duration-300 text-sm font-medium"
            >
              {t(ui.projects.detail)}
            </button>
          )}

          {project.repos && (
            <div className="flex gap-3">
              {project.repos.map((repo) => (
                <a
                  key={repo.url}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 border border-white/15 bg-white/5 text-gray-300 px-3 py-2.5 rounded-xl hover:border-purple-500/50 hover:text-white transition-colors text-sm"
                >
                  <FaGithub />
                  {project.repos!.length > 1 ? repo.label : t(ui.projects.source)}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
