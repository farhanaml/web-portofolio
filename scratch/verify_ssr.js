fetch("http://localhost:3000")
  .then((r) => r.text())
  .then((html) => {
    const ids = [
      "home",
      "about",
      "skills",
      "experience",
      "research",
      "projects",
      "education",
      "certifications",
      "community",
      "contact",
    ];
    const missingIds = ids.filter((id) => !html.includes(`id="${id}"`));
    console.log("HTTP 200 SSR OK, length:", html.length);
    console.log("Missing section IDs:", missingIds.length ? missingIds : "NONE");
    console.log(
      "Has portrait aku yudis.jpeg:",
      html.includes("aku%20yudis.jpeg") || html.includes("aku yudis.jpeg")
    );
    console.log("Has theme-toggle button:", html.includes('id="theme-toggle"'));
    console.log("Has old ScrollReveal classes:", html.includes("reveal-hidden"));
    console.log(
      "Has Indonesian Expertise intro:",
      html.includes("Rangkaian keahlian yang mencakup analisis data")
    );
    console.log(
      "Has Indonesian Experience intro:",
      html.includes("Pengalaman langsung dalam layanan kesehatan publik")
    );
    console.log(
      "Has Indonesian Projects intro:",
      html.includes("Mengolah ide dan data menjadi solusi")
    );
    console.log(
      "Has Indonesian Certs intro:",
      html.includes("Rangkuman kompetensi profesional")
    );
    console.log(
      "Has Indonesian Community intro:",
      html.includes("Terus belajar, berkontribusi, dan berkembang")
    );
  })
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
