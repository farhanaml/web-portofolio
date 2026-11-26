import type { ResearchItem } from "@/types/portfolio";

export const research: ResearchItem[] = [
  {
    id: "research-1",
    badge: "SINTA 2 JOURNAL • VOL. 14 ISSUE 3, NOV 2026",
    badgeColor: "primary",
    title:
      "Fine-Tuned IndoBERT for Aspect-Based Multi-Label and Multi-Class Sentiment Analysis on Indonesian Tourism Reviews",
    journal: "JUITA: Jurnal Informatika | SINTA 2 | Vol. 14 Issue 3, November 2026",
    abstract:
      "Mengembangkan model Aspect-Based Sentiment Analysis (ABSA) berbasis IndoBERT untuk deteksi multi-label pada 6 aspek pariwisata dan klasifikasi sentimen multi-class menggunakan 5.447 ulasan Google Maps dengan anotasi manual (Cohen's Kappa 0,8668), mengungguli baseline TF-IDF + Logistic Regression.",
    authors: ["Achmal Farhan Ashidiqy", "Christian Sri Kusuma Aditya"],
    year: 2026,
    url: "https://jurnalnasional.ump.ac.id/index.php/JUITA/article/view/30049",
    linkText: "Read SINTA 2 Paper",
    statusLabel: "Peer-Reviewed • SINTA 2",
    tags: ["IndoBERT", "Aspect-Based Sentiment", "Transformers", "NLP", "PyTorch"],
    benchmarks: {
      title: "VERIFIED BENCHMARKS (JUITA SINTA 2)",
      metrics: "78.99% Micro F1 & 82.88% Accuracy",
      details: "Aspect Detection: Micro F1 78.99% (Macro F1 78.43%) • Sentiment Classification: Accuracy 82.88% (Macro F1 70.16%) • Cohen's Kappa 0.8668",
    },
  },
  {
    id: "research-2",
    badge: "UNDERGRADUATE THESIS • JUN – OCT 2026",
    badgeColor: "sage",
    title:
      "Analisis Sentimen Ulasan Pariwisata Pulau Jawa Menggunakan IndoBERTweet: Studi Komparatif Strategi Fine-Tuning dan Pengaruh Emoji",
    journal: "Tugas Akhir S1 Teknik Informatika UMM — Nilai Mutu A (Istimewa)",
    abstract:
      "Mengumpulkan dan mengolah 6.206 ulasan Google Maps pariwisata Pulau Jawa (2021–2025) menggunakan Spatial Grid Scanning dan Majority Voting hingga menghasilkan 4.783 final tourism reviews (dataset akhir siap eksperimen) dengan penanganan class imbalance (IR 6,47). Mengembangkan 12 skenario eksperimen berbasis TF-IDF + Logistic Regression dan IndoBERTweet dengan variasi strategi fine-tuning, dropout, serta perlakuan representasi emoji.",
    authors: ["Achmal Farhan Ashidiqy"],
    year: 2026,
    url: "https://github.com/farhanaml/Analisis-Sentimen-Ulasan-Pariwisata-Pulau-Jawa-Menggunakan-IndoBERTweet",
    linkText: "Undergraduate Thesis",
    statusLabel: "Grade A / Skripsi",
    tags: ["IndoBERTweet", "Emoji Representation", "Transfer Learning", "Text Mining", "Python"],
    benchmarks: {
      title: "VERIFIED THESIS BENCHMARK",
      metrics: "86.01% Accuracy & 76.98% Macro F1",
      details: "Best Model: IndoBERTweet Frozen-6 Layers (Dropout 0.1, No Emoji) pada 4.783 final tourism reviews (+5.43% poin dibanding baseline)",
    },
  },
];
