export const portfolio = {
  personal: {
    name: "Asa Putra Pratama",
    greeting: "Hello, I'm",
    role: "IT Support & Technical Troubleshooting",
    summary:
      "Informatics background with a Computer and Network Engineering foundation, focused on practical hardware, software, and Windows troubleshooting while supporting users clearly and patiently.",
    location: "Brebes, Central Java",
    relocation: "Open to Relocate — Jakarta & Greater Jakarta",
    availability: "Available Immediately",
    email: "asaputrapratama.05@gmail.com",
    github: "https://github.com/AsaPutraa",
    whatsapp: "https://wa.me/6287787039735?text=Halo%20Asa%2C%20saya%20menghubungi%20Anda%20terkait%20peluang%20IT%20Support.",
    profileImageFile: "profile.webp",
  },
  cv: {
  file: "/Asa-Putra-Pratama-CV.pdf",
  available: true,
  },
  about:
    "Dengan latar belakang studi Informatika dan dasar Teknik Komputer dan Jaringan (TKJ), saya berfokus membangun karier di bidang IT Support. Saya terbiasa menangani instalasi Windows, software dan driver, troubleshooting perangkat keras, serta membantu pengguna menyelesaikan kendala teknis. Saya melakukan pemeriksaan secara bertahap, menguji solusi secara langsung, dan mencatat hasil penanganan agar masalah serupa dapat diselesaikan lebih cepat dan konsisten.",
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
    itSupport: [
      "Windows Troubleshooting",
      "Windows Installation & Reinstallation",
      "Software & Driver Installation",
      "Microsoft Office Support",
      "Android Device Troubleshooting",
      "Hardware Troubleshooting",
    ],
    technicalFamiliarity: [
      "PC Assembly & Hardware Upgrade",
      "Router & Access Point Configuration",
      "Basic LAN Networking",
      "Windows File Sharing",
      "Basic Active Directory",
      "BIOS / UEFI",
      "Backup & Storage Migration",
      "AnyDesk / TeamViewer",
      "Command Prompt / PowerShell",
      "Git / GitHub",
    ],
  },
  certifications: {
    allUrl: "https://drive.google.com/drive/folders/14Hu8Ni3C0pxua8Z3c9m9odTtxEWZ67zr",
    items: [
      { title: "Cyber Awareness Challenge 2026", image: "cyber-awareness-2026.webp", issuer: "DoD", date: "2026" },
      { title: "Security Awareness Training (Free Course)", image: "security-awareness-training.webp", issuer: "OC Security Audit", date: "December 17, 2026" },
      {
        title: "Cybersecurity Fundamentals", image: "cybersecurity-fundamentals.webp",
        issuer: "NullSec",
        date: "December 17, 2026",
        credential: { label: "ID", value: "NULLSEC-2026-FU62A3EC" },
      },
      {
        title: "Risk Management Basics", image: "risk-management-basics.webp",
        issuer: "Cybrary",
        date: "December 17, 2026",
        credential: { label: "Certificate No", value: "CC-f087afc0-3c4b-4373-b3d6-9742f1aa7a3a" },
      },
      {
        title: "Phishing Defense Essentials", image: "phishing-defense-essentials.webp",
        issuer: "Wardably",
        date: "December 16, 2026",
        credential: { label: "ID", value: "WDB-2026-52103A36C66B1147CF45" },
      },
      {
        title: "Logs Essentials", image: "logs-essentials.webp",
        issuer: "Elastic",
        date: "December 17, 2026",
        credential: { label: "Completion ID", value: "C286146" },
      },
      { title: "Terminal Dasar", image: "terminal-dasar.webp", issuer: "KelasGratis", date: "December 16, 2026" },
      {
        title: "Claude Code 101",
        image: "claude-code-101.webp",
        issuer: "Anthropic (Claude Academy)",
        verifyUrl: "https://academy.claude.com/verify/34ebe084e6a1bef49053d922639d19be",
      },
      { title: "Advanced SQL", image: "advanced-sql.webp", issuer: "Kaggle", date: "December 15, 2026" },
    ],
  },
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
