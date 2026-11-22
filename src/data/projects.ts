import type { ProjectItem } from "@/types/portfolio";

export const projects: ProjectItem[] = [
  {
    id: "project-1",
    projectNumber: "PROJECT 01",
    categoryBadge: "DATA SCIENCE & CREDIT RISK",
    title: "Home Credit Default Risk Prediction",
    period: "Q4 2025",
    description:
      "Pipeline pemodelan risiko kredit end-to-end yang mengintegrasikan 7 dataset relasional, rekayasa fitur perilaku finansial, dan validasi silang 5-Fold Stratified XGBoost serta Logistic Regression untuk segmentasi risiko pemohon.",
    imageUrl: "/images/projects/project-1.webp",
    imageAlt: "Home Credit Default Risk Prediction machine learning dashboard",
    repoUrl: "https://github.com/farhanaml/Prediksi-Risiko-Gagal-Bayar-Home-Credit",
    demoUrl: "https://github.com/farhanaml/Prediksi-Risiko-Gagal-Bayar-Home-Credit",
    detailsUrl: "https://github.com/farhanaml/Prediksi-Risiko-Gagal-Bayar-Home-Credit",
    tags: ["PYTHON", "PANDAS", "SQL", "XGBOOST", "SCIKIT-LEARN"],
    featured: true,
    benchmark: {
      title: "EVALUATION & SCALE",
      highlight: "0.7857 OOF ROC-AUC",
      details: "7 dataset relasional • 5-Fold Stratified Cross-Validation",
    },
  },
  {
    id: "project-2",
    projectNumber: "PROJECT 02",
    categoryBadge: "MACHINE LEARNING",
    title: "Credit Risk Prediction — LightGBM",
    period: "Q4 2025",
    description:
      "Model klasifikasi risiko kredit (Good Loan vs Bad Loan) menggunakan LightGBM pada 466.285 data pinjaman Lending Club (2007–2014) dengan Stratified 5-Fold CV dan optimasi threshold berbasis F1 untuk mendukung monitoring portofolio.",
    imageUrl: "/images/projects/project-2.webp",
    imageAlt: "Credit Risk Prediction LightGBM Performance Charts",
    repoUrl: "https://github.com/farhanaml/Pemodelan-Risiko-Kredit-dengan-LightGBM",
    demoUrl: "https://github.com/farhanaml/Pemodelan-Risiko-Kredit-dengan-LightGBM",
    detailsUrl: "https://github.com/farhanaml/Pemodelan-Risiko-Kredit-dengan-LightGBM",
    tags: ["PYTHON", "LIGHTGBM", "PANDAS", "SCIKIT-LEARN", "EDA"],
    featured: true,
    benchmark: {
      title: "TEST SET PERFORMANCE",
      highlight: "0.9949 ROC-AUC • 0.9678 F1",
      details: "466,285 Loan Records • Optimal Threshold 0.5946",
    },
  },
  {
    id: "project-3",
    projectNumber: "PROJECT 03",
    categoryBadge: "BUSINESS INTELLIGENCE & ANALYTICS",
    title: "Customer Profitability & Risk Dashboard",
    period: "Q3 2026",
    description:
      "Dashboard analitik interaktif berbasis Looker Studio untuk mengevaluasi profitabilitas dan risiko gagal bayar pada lebih dari 5.000 nasabah kartu kredit di AS, mengungkap segmen pendorong volume transaksi ($6,9M+) serta risiko akuisisi dan tunggakan.",
    imageUrl: "/images/projects/project-3.webp",
    imageAlt: "Customer Profitability & Risk Dashboard",
    repoUrl: "https://www.linkedin.com/posts/achmal-f-79b024355_customer-profitability-and-risk-assessment-ugcPost-7510992209811509248-A-Xj/",
    demoUrl: "https://www.linkedin.com/posts/achmal-f-79b024355_customer-profitability-and-risk-assessment-ugcPost-7510992209811509248-A-Xj/",
    detailsUrl: "https://www.linkedin.com/posts/achmal-f-79b024355_customer-profitability-and-risk-assessment-ugcPost-7510992209811509248-A-Xj/",
    tags: ["LOOKER STUDIO", "DATA VISUALIZATION", "BUSINESS ANALYTICS", "DATA STORYTELLING"],
    featured: true,
    benchmark: {
      title: "KEY BUSINESS INSIGHTS",
      highlight: "$6.9M+ Volume • 5,000+ Users",
      details: "Segment Profitability, CAC & Delinquency Analysis",
    },
  },
];
