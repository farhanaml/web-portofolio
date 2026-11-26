import type { ActivityItem, ExpertiseCategory } from "@/types/portfolio";

export const activities: ActivityItem[] = [
  {
    id: "act-1",
    title: "Data Science Club (DSC) — Universitas Muhammadiyah Malang",
    organization: "Universitas Muhammadiyah Malang",
    category: "COMMUNITY",
    period: "2023",
    locationTag: "UMM • 2023",
    description:
      "Berpartisipasi aktif dalam komunitas Data Science, diskusi knowledge sharing seputar Machine Learning, analisis data, serta workshop studi kasus kolaboratif.",
    imageUrl: "/images/activities/activity-1.webp",
    imageAlt: "Achmal Farhan Ashidiqy leading a Python workshop for student developers in a university computer lab.",
  },
  {
    id: "act-2",
    title: "BPJS Keliling Community Outreach — Kabupaten Blitar",
    organization: "BPJS Kesehatan",
    category: "COMMUNITY OUTREACH",
    period: "2025",
    locationTag: "BLITAR • 2025",
    description:
      "Mendukung layanan administrasi jemput bola dan edukasi aplikasi digital Mobile JKN bersama tim BPJS Kesehatan di Polres Blitar, puskesmas, dan instansi masyarakat.",
    imageUrl: "/images/activities/activity-2.jpeg",
    imageAlt: "University informatics computer lab with students working on machine learning code.",
  },
  {
    id: "act-3",
    title: "Academic & Computational Lab Engagement",
    organization: "Laboratorium Informatika UMM",
    category: "ACADEMIC & LAB",
    period: "2024 – 2026",
    locationTag: "UMM • 2022 – 2026",
    description:
      "Terlibat aktif dalam pembelajaran praktikum komputasi di Laboratorium Informatika UMM, mencakup modul basis data, algoritma struktur data, dan machine learning.",
    imageUrl: "/images/activities/activity-3.jpeg",
    imageAlt: "Conference hall with keynote speaker presenting machine learning topics to attendees.",
  },
];

export const expertiseCategories: ExpertiseCategory[] = [
  {
    id: "cat-1",
    number: "01",
    title: "PROGRAMMING & DATABASES",
    icon: "terminal",
    description:
      "Bahasa pemrograman inti, skema relasional, basis data terdistribusi, dan kueri terstruktur.",
    skills: ["Python", "SQL (PostgreSQL / MySQL)", "Google BigQuery", "C++", "HTML5 & CSS3"],
  },
  {
    id: "cat-2",
    number: "02",
    title: "DATA SCIENCE & ANALYTICS",
    icon: "analytics",
    description:
      "Analisis data eksploratif, pipeline pemrosesan data (data wrangling), dasbor BI interaktif, dan rekayasa fitur (feature engineering).",
    skills: [
      "Pandas & NumPy",
      "Exploratory Data Analysis (EDA)",
      "Feature Engineering",
      "Data Cleaning & Preprocessing",
      "Matplotlib & Seaborn",
      "Looker Studio",
      "Microsoft Excel",
      "Power BI",
    ],
  },
  {
    id: "cat-3",
    number: "03",
    title: "MACHINE LEARNING & AI",
    icon: "psychology",
    description:
      "Klasifikasi supervised machine learning, fine-tuning transformer, jaringan saraf tiruan, dan pemrosesan bahasa alami (NLP) berbasis aspek.",
    skills: [
      "Scikit-learn",
      "XGBoost",
      "Deep Learning",
      "PyTorch",
      "TensorFlow",
      "NLP (IndoBERT / IndoBERTweet)",
      "Hugging Face Transformers",
      "Aspect-Based Sentiment Analysis (ABSA)",
    ],
  },
  {
    id: "cat-4",
    number: "04",
    title: "TOOLS & PROFESSIONAL SKILLS",
    icon: "build",
    description:
      "Alat pengembang (developer tools), kontrol versi, pemecahan masalah analitis, dan kolaborasi lintas fungsi.",
    skills: [
      "Git & GitHub",
      "Google Colab",
      "Google Workspace",
      "Problem-Solving",
      "Analytical Thinking",
      "Data Communication",
      "Cross-Functional Collaboration",
    ],
  },
];
