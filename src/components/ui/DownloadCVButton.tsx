export default function DownloadCVButton() {
  return (
    <a
      href="/documents/achmal-farhan-ashidiqy-cv.pdf"
      download="Achmal-Farhan-Ashidiqy-CV.pdf"
      className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 active:scale-[0.98] transition-all font-medium shadow-sm"
    >
      Download CV
    </a>
  );
}
