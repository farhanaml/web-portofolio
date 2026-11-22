import type { EducationItem } from "@/types/portfolio";

export const education: EducationItem = {
  id: "edu-1",
  institution: "Universitas Muhammadiyah Malang",
  degree: "Bachelor of Informatics (S1 Teknik Informatika)",
  field: "Informatics / Computer Science",
  period: "Sep 2022 – Nov 2026",
  startYear: 2022,
  endYear: 2026,
  gpa: "3.84 / 4.00",
  credits: "144 SKS Completed",
  honors: "Very Satisfactory (IPK 3.84 / 4.00)",
  description:
    "Fokus studi mendalam pada Data Analytics, Data Science, dan Machine Learning. Menyelesaikan 144 SKS dengan IPK 3,84/4,00, aktif dalam riset pemodelan NLP bahasa Indonesia (IndoBERT/IndoBERTweet), serta meraih nilai A pada seluruh praktikum laboratorium komputasi.",
  coursework: [
    "Analis Data (Data Analytics)",
    "Sistem Basis Data (Database Systems)",
    "Data Mining",
    "Machine Learning",
    "Deep Learning",
    "Algoritma dan Struktur Data",
    "Rekayasa Perangkat Lunak",
    "Pemrograman Web",
    "Pemrograman Mobile",
    "Jaringan Komputer",
  ],
  honorsList: [
    {
      id: "honor-1",
      title: "Academic Distinction (GPA 3.84 / 4.00)",
      category: "ACADEMIC EXCELLENCE",
      date: "2022 – 2026",
      description:
        "Menyelesaikan 144 SKS jenjang S1 Teknik Informatika UMM dengan Indeks Prestasi Kumulatif 3,84 dari skala 4,00.",
    },
    {
      id: "honor-2",
      title: "Grade A (Skripsi) — IndoBERTweet",
      category: "UNDERGRADUATE THESIS",
      date: "Okt 2026",
      description:
        "Grade A (Nilai Mutu A) — Analisis Sentimen Ulasan Pariwisata Pulau Jawa Menggunakan IndoBERTweet: Studi Komparatif Strategi Fine-Tuning dan Pengaruh Emoji.",
    },
    {
      id: "honor-3",
      title: "Grade A — Machine Learning & Database Practice",
      category: "INFORMATICS LABORATORY UMM",
      date: "2025 – 2026",
      description:
        "Meraih nilai akhir A pada Praktikum Machine Learning (Feb 2026) dan Praktikum Basis Data (Des 2025) di Laboratorium Informatika UMM.",
    },
    {
      id: "honor-4",
      title: "Cumlaude (GPA 3.92) — FLSP",
      category: "LANGUAGE CENTER UMM",
      date: "May 2024",
      description:
        "Lulus dengan predikat Cumlaude (GPA 3,92) pada program Foreign Languages for Specific Purposes (FLSP) di Language Center UMM.",
    },
  ],
};
