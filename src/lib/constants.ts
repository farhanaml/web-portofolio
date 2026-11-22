// Application-wide constants

export const SITE_NAME = "Achmal Farhan Ashidiqy";
export const SITE_URL = "https://your-domain.com";
export const CV_PATH = "/documents/achmal-farhan-ashidiqy-cv.pdf";
export const PROFILE_IMAGE = "/images/aku yudis.jpeg";

// Exact navigation items from Stitch reference
export const NAV_LINKS = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Research", href: "#research", id: "research" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Certificates", href: "#certifications", id: "certifications" },
  { label: "Contact", href: "#contact", id: "contact" },
] as const;

// Footer navigation links matching Stitch reference
export const FOOTER_NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certificates", href: "#certifications" },
  { label: "Contact", href: "#contact" },
] as const;
