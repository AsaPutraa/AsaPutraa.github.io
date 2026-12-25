export const portfolio = {
  personal: {
    name: "Asa Putra Pratama",
    greeting: "Hello, I'm",
    role: "IT & Technical Problem Solver",
    summary:
      "Informatics background with a Computer and Network Engineering foundation. I enjoy solving technical problems end-to-end — from coding and customizing scripts or web apps to troubleshooting software, hardware, and IT systems until they work reliably.",
    location: "Brebes, Central Java",
    relocation: "Open to Relocate — Anywhere",
    availability: "Available Immediately",
    email: "asaputrapratama.05@gmail.com",
    github: "https://github.com/AsaPutraa",
    whatsapp: "https://wa.me/6287787039735?text=Halo%20Asa%2C%20saya%20menghubungi%20Anda%20terkait%20peluang%20di%20bidang%20IT.",
    profileImageFile: "profile.webp",
  },
  cv: {
  file: "/Asa-Putra-Pratama-CV.pdf",
  available: true,
  },
  about:
    "Dengan latar belakang S1 Informatika dan dasar Teknik Komputer dan Jaringan (TKJ), saya terbiasa menangani berbagai kebutuhan di bidang IT secara menyeluruh — mulai dari mengulik dan memodifikasi kode, membangun solusi berbasis web atau otomasi, hingga instalasi sistem serta troubleshooting software maupun hardware. Kekuatan utama saya adalah penyelesaian masalah secara tuntas: saya tidak malas menelusuri akar kendala, bereksperimen dan menguji perbaikan secara langsung, lalu memastikan hasilnya berjalan stabil.",
  education: [
    {
      period: "2022 — 2026",
      institution: "Telkom University Purwokerto",
      degree: "S1 Informatika",
      detail: "Undergraduate Informatics",
    },
    {
      period: "2019 — 2022",
      institution: "SMK Syubbanul Wathon Tegalrejo, Magelang",
      degree: "Teknik Komputer dan Jaringan (TKJ)",
      detail: "Computer hardware, networking, and basic system administration",
    },
  ],
  experience: [
    {
      period: "2022 — Sekarang",
      company: "Freelance / Mandiri",
      role: "Technical Repair & Troubleshooting",
      points: [
        "Menangani diagnosis dan perbaikan software maupun hardware secara mandiri, terutama smartphone, serta laptop dan perangkat elektronik lainnya.",
        "Melakukan instalasi ulang, penggantian komponen dasar, dan uji kestabilan sebelum perangkat digunakan kembali.",
      ],
    },
    {
      period: "Jul 2025 — Sep 2025",
      company: "PT Cazh Teknologi Inovasi",
      role: "Kerja Praktik — UI/UX",
      imageFile: "cazh-preview.webp",
      points: [
        "Menganalisis kebutuhan dan alur penggunaan sistem penilaian sekolah berbasis web.",
        "Merancang user flow, wireframe, dan interactive prototype menggunakan Figma.",
        "Berkolaborasi dalam alur pengembangan hingga desain siap diteruskan untuk implementasi front-end.",
      ],
    },
  ],
  skills: {
    problemSolving: [
      "Software Troubleshooting",
      "Hardware Troubleshooting",
      "Android Device Troubleshooting",
      "PC Assembly & Hardware Upgrade",
      "Backup & Storage Migration",
      "BIOS / UEFI",
    ],
    codingAndTools: [
      "Code Modification & Debugging",
      "Web & Script Customization",
      "IoT & Sensor Integration",
      "Command Prompt / PowerShell",
      "Git / GitHub",
      "UI/UX Prototyping (Figma)",
    ],
    systems: [
      "Windows Installation & Reinstallation",
      "Windows Troubleshooting",
      "Software & Driver Setup",
      "Microsoft Office Support",
    ],
    networking: [
      "Router & AP Configuration",
      "Basic LAN Networking",
      "Windows File Sharing",
      "Basic Active Directory",
      "AnyDesk / TeamViewer",
    ],
  },
  certifications: [
    { title: "Cyber Awareness Challenge 2026", issuer: "DoD", date: "2026" },
    { title: "Security Awareness Training", issuer: "OC Security Audit", date: "December 17, 2026" },
    { title: "Cybersecurity Fundamentals", issuer: "NullSec", date: "December 17, 2026", credentialId: "NULLSEC-2026-FU62A3EC" },
    { title: "Risk Management Basics", issuer: "Cybrary", date: "December 17, 2026", credentialId: "CC-f087afc0-3c4b-4373-b3d6-9742f1aa7a3a" },
    { title: "Phishing Defense Essentials", issuer: "Wardably", date: "December 16, 2026", credentialId: "WDB-2026-52103A36C66B1147CF45" },
    { title: "Logs Essentials", issuer: "Elastic", date: "December 17, 2026", credentialId: "C286146" },
    { title: "Terminal Dasar", issuer: "KelasGratis", date: "December 16, 2026" },
    { title: "Claude Code 101", issuer: "Anthropic (Claude Academy)", date: "2026", verifyUrl: "https://academy.claude.com/verify/34ebe084e6a1bef49053d922639d19be" },
    { title: "Advanced SQL", issuer: "Kaggle", date: "December 15, 2026" },
  ],
  certificatesDriveUrl: "https://drive.google.com/drive/folders/14Hu8Ni3C0pxua8Z3c9m9odTtxEWZ67zr",
  projects: [
    {
      featured: true,
      title: "IoT Monitoring & Automatic Control System",
      subtitle: "Quail Cage Environmental Monitoring",
      context: "Final Project — Telkom University",
      description:
        "A working IoT prototype that monitors environmental conditions in a quail cage and automatically operates ventilation and lighting based on temperature and light readings.",
      technologies: ["ESP32", "DHT22", "BH1750", "MQ135", "Firebase", "Web Dashboard"],
      facts: [
        { label: "DHT22", value: "Temperature and humidity" },
        { label: "BH1750", value: "Light intensity in lux" },
        { label: "MQ135", value: "Relative air-condition changes via ADC" },
        { label: "Automation", value: "Fan ≥ 30°C · Lamp < 100 lux" },
      ],
      contributions: [
        "Hardware assembly & wiring",
        "Soldering and sensor integration",
        "ESP32 configuration",
        "Firebase & dashboard integration",
        "System testing & troubleshooting",
      ],
      troubleshooting:
        "Saat beberapa sensor tidak terdeteksi dengan benar, saya memeriksa sambungan solder, kondisi sensor, catu daya, dan konfigurasi program secara bertahap. Sambungan yang lemah, sensor bermasalah, gangguan daya, dan konfigurasi yang keliru diperbaiki lalu diuji ulang hingga pembacaan sensor berjalan stabil.",
      github: "https://github.com/AsaPutraa/quail-dashboard",
      gallery: [
        { file: "iot-device.webp", label: "IoT Device", type: "device" },
        { file: "iot-internal.webp", label: "Internal Wiring", type: "wiring" },
        { file: "iot-dashboard.webp", label: "Web Dashboard", type: "dashboard" },
        { file: "iot-firebase.webp", label: "Firebase Data", type: "database" },
      ],
    },
  ],
};

export const navigation = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Certificates", href: "#certifications" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
