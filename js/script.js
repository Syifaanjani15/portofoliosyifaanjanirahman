/* ==========================================================================
   Syifa Anjani Rahman — Personal Digital Portfolio
   Language Toggle (ID/EN), Dark/Light Theme, Carousel, Modals, Validation
   ========================================================================== */

(function () {
  "use strict";

  const PROJECT_SLOTS = {
    "project-2": {
      slot: "MAGANG INDUSTRI · PT YOKOGAWA INDONESIA",
      title: "Magang Industri",
      category: "Category: Industrial Internship",
      year: "March 2026 – August 2026",
      description: "Pengalaman magang industri sebagai MMI Engineer Intern di PT Yokogawa Indonesia, membantu merancang dan mengembangkan antarmuka tampilan Distributed Control System (DCS) serta Human Machine Interface (HMI) pada tiga proyek berbeda.",
      tools: "Distributed Control System (DCS), Human Machine Interface (HMI)",
      images: [
        {
          src: "assets/images/magang-doc-2.jpg",
          alt: "Foto bersama tim magang di PT Yokogawa Indonesia",
          caption: "Bersama rekan magang di PT Yokogawa Indonesia"
        },
        {
          src: "assets/images/magang-doc-1.jpg",
          alt: "Foto bersama tim magang di PT Yokogawa Indonesia",
          caption: "Dokumentasi Magang industri PT Yokogawa Indonesia"
        },
        {
          src: "assets/images/magang-doc-3.jpg",
          alt: "Dokumentasi kebersamaan tim magang PT Yokogawa Indonesia",
          caption: "Kebersamaan tim magang PT Yokogawa Indonesia"
        }
      ]
    },
    "org-1": {
      slot: "ORGANISASI · HMJ TEKNIK ELEKTRO",
      title: "Organisasi",
      category: "Category: Organizational Experience",
      year: "2024 – 2026",
      description: "Pengalaman organisasi di Himpunan Mahasiswa Jurusan (HMJ) Teknik Elektro Politeknik Negeri Semarang sebagai Pengurus Inti – Sekretaris II (2024–2025) dan Anggota Penelitian dan Pengembangan / Litbang (2025–2026).",
      tools: "Dokumentasi kegiatan organisasi selama 2 periode",
      galleryOrientation: "portrait",
      images: [
        {
          src: "assets/images/org-doc-1.jpg",
          alt: "Dokumentasi Sekretaris II HMJ Teknik Elektro Syifa Anjani Rahman",
          caption: "Sekretaris II — HMJ Teknik Elektro (2024–2025)",
          objectPosition: "center center"
        },
        {
          src: "assets/images/org-doc-3.jpg",
          alt: "Foto bersama pengurus inti HMJ Teknik Elektro",
          caption: "Pengurus Inti — HMJ Teknik Elektro (2024–2025)",
          objectPosition: "center center"
        },
        {
          src: "assets/images/org-doc-2.jpg",
          alt: "Dokumentasi Staff Litbang HMJ Teknik Elektro Syifa Anjani Rahman",
          caption: "Anggota Penelitian dan Pengembangan HMJ Teknik Elektro (2025–2026)",
          objectPosition: "center center"
        },
        {
          src: "assets/images/org-doc-4.jpg",
          alt: "Dokumentasi Sertijab HME 2025/2026",
          caption: "Sekretaris Bidang & Divisi HMJ Teknik Elektro (2024-2025)",
          objectPosition: "center center"
        },
        {
          src: "assets/images/org-doc-5.jpg",
          alt: "Foto bersama pengurus HME dengan almamater",
          caption: "Kebersamaan pengurus HMJ Teknik Elektro",
          objectPosition: "center top"
        },
        {
          src: "assets/images/org-doc-6.png",
          alt: "Foto bersama seluruh fungsionaris HMJ Teknik Elektro di depan Gedung Polines",
          caption: "Fungsionaris HMJ Teknik Elektro Politeknik Negeri Semarang",
          objectPosition: "center center"
        }
      ]
    },
    "project-3": {
      slot: "PROJECT 01 · INTERNET OF THINGS",
      title: "Internet of Things (IoT)",
      category: "Category: Internet of Things (IoT)",
      year: "Academic & Engineering Project",
      description: "Perancangan dan pembuatan alat deteksi kebakaran berbasis IoT yang terintegrasi dengan antarmuka website pemantauan dan notifikasi Telegram.",
      tools: "IoT Sensors, Website Integration, Telegram Bot",
      images: [
        {
          src: "assets/images/iot-doc-1.jpg",
          alt: "Presentasi latar belakang alat deteksi kebakaran berbasis IoT di laboratorium",
          caption: "Presentasi latar belakang proyek alat deteksi kebakaran IoT"
        },
        {
          src: "assets/images/iot-doc-2.jpg",
          alt: "Pemaparan sistem deteksi kebakaran IoT bersama tim di laboratorium",
          caption: "Pemaparan sistem IoT bersama tim"
        },
        {
          src: "assets/images/iot-doc-3.jpg",
          alt: "Sesi presentasi proyek alat deteksi kebakaran berbasis IoT",
          caption: "Sesi presentasi & tanya jawab proyek IoT"
        }
      ]
    },
    "project-4": {
      slot: "PROJECT 02 · WEB DEVELOPMENT",
      title: "Web Development",
      category: "Category: Web Development",
      year: "Academic & Engineering Project",
      description: "Pembuatan website administrasi untuk mendukung pengelolaan data, arsip, dan alur administrasi secara terstruktur.",
      tools: "HTML, CSS, JavaScript, Web Administration System",
      images: [
        {
          src: "assets/images/web-dev-doc-1.jpg",
          alt: "Dokumentasi presentasi proyek Web Development di kelas",
          caption: "Presentasi proyek website administrasi di kelas"
        },
        {
          src: "assets/images/web-dev-doc-2.jpg",
          alt: "Dokumentasi pemaparan proyek Web Development di depan proyektor",
          caption: "Pemaparan hasil proyek Web Development"
        },
        {
          src: "assets/images/web-dev-doc-3.jpg",
          alt: "Dokumentasi pemaparan proyek Web Development di depan proyektor",
          caption: "Pemaparan hasil proyek Web Development"
        }
      ]
    },
    "project-5": {
      slot: "PROJECT 03 · NETWORK ENGINEERING",
      title: "Network Engineering",
      category: "Category: Network Engineering",
      year: "Academic & Engineering Project",
      description: "Perancangan topologi dan arsitektur jaringan komputer untuk Gedung FT Universitas Negeri Semarang (UNNES).",
      tools: "Computer Networking, Network Topology Design, Routing & Switching",
      galleryOrientation: "portrait",
      images: [
        {
          src: "assets/images/network-eng-doc-1.jpg",
          alt: "Dokumentasi tim proyek Network Engineering FT UNNES (1)",
          caption: "Dokumentasi hasil perancangan jaringan komputer Gedung FT UNNES"
        },
        {
          src: "assets/images/network-eng-doc-2.jpg",
          alt: "Dokumentasi tim proyek Network Engineering FT UNNES (2)",
          caption: "Presentasi topologi jaringan komputer Gedung FT UNNES"
        },
        {
          src: "assets/images/network-eng-doc-3.jpg",
          alt: "Dokumentasi tim proyek Network Engineering UNNES (3)",
          caption: "Tim perancangan jaringan komputer Gedung FT UNNES"
        }
      ]
    }
  };

  const CERTIFICATES = [
    {
      id: "cert-yokogawa-ojt",
      org: "PT Yokogawa Indonesia",
      title: "On The Job Training – Engineering Department",
      year: "2026",
      image: "assets/certificates/yokogawa-internship-2026.png"
    },
    {
      id: "cert-ccna-ensa",
      org: "Cisco Networking Academy",
      title: "CCNA: Enterprise Networking, Security, and Automation",
      year: "2026",
      image: "assets/certificates/ccna-enterprise-networking-2026.png"
    },
    {
      id: "cert-ccna",
      org: "Cisco Networking Academy",
      title: "CCNA: Dasar-Dasar Switching, Routing, dan Nirkabel",
      year: "2025",
      image: "assets/certificates/ccna-switching-routing-wireless-2025.png"
    },
    {
      id: "cert-linux",
      org: "Cisco Networking Academy",
      title: "Linux Unhatched",
      year: "2024",
      image: "assets/certificates/linux-unhatched-2024.png"
    }
  ];

  const I18N = {
    id: {
      skip: "Lewati ke konten utama",
      nav_home: "Home",
      nav_about: "About",
      nav_edu: "Education",
      nav_exp: "Experience",
      nav_proyek: "Project",
      nav_skills: "Skills",
      nav_proj: "Documentation",
      nav_cert: "Certificates",
      nav_contact: "Contact",
      eyebrow_profile: "PROFIL DIRI",
      profile_bio_1: "Saya merupakan mahasiswa <strong>Sarjana Terapan Teknik Telekomunikasi</strong> di <strong>Politeknik Negeri Semarang</strong> dengan pengetahuan akademis di bidang serat optik, penyiaran, jaringan komputer, dan Internet of Things (IoT).",
      eyebrow_about_me: "PROFIL",
      about_subtitle: "Tentang Saya",
      profile_bio_2: "Saya memiliki pengalaman dalam organisasi, proyek akademik, dan magang industri. Melalui pengalaman tersebut, saya ingin mengembangkan kemampuan teknis, komunikasi, kerja sama tim, manajemen waktu, serta pemecahan masalah.",
      profile_bio_3: "Saya adalah pribadi yang memiliki motivasi belajar tinggi, bertanggung jawab, teliti, dan mampu beradaptasi dengan lingkungan baru. Saya senantiasa terbuka terhadap tantangan dan kesempatan untuk mengembangkan pengetahuan serta keterampilan, khususnya dalam bidang teknologi dan rekayasa telekomunikasi, agar dapat memberikan kontribusi positif di dunia profesional.",
      edu_pill_school: "Politeknik Negeri Semarang",
      edu_pill_major: "Teknik Telekomunikasi",
      btn_explore: "Explore My Portfolio",
      btn_download_cv: "Download CV",
      btn_contact: "Contact Me",
      bento_exp_title: "Pengalaman",
      bento_cert_title: "Sertifikasi",
      bento_proj_title: "Praktikum",
      eyebrow_proyek: "PROYEK",
      slot_soon: "Detail proyek akan ditambahkan",
      bento_skill_title: "Keahlian & Perangkat Lunak",
      eyebrow_skills: "KEMAMPUAN",
      skill_group_tech: "Keahlian Teknis",
      skill_group_software: "Perangkat Lunak",
      skill_group_soft: "Keahlian Non-Teknis",
      eyebrow_interest: "MINAT",
      bento_interest_title: "Bidang Yang Diminati",
      eyebrow_edu: "PENDIDIKAN",
      edu_heading: "Riwayat Pendidikan",
      eyebrow_exp: "PENGALAMAN",
      exp_heading: "Magang & Organisasi",
      tag_internship: "Magang Industri",
      tag_org: "Pengalaman Organisasi",
      eyebrow_proj: "DOKUMENTASI",
      proj_heading: "Kegiatan",
      proj_note: "Klik folder utama di bawah untuk membuka beberapa dokumentasi kegiatan yang telah dilakukan.",
      eyebrow_cert: "SERTIFIKAT",
      cert_heading: "Kompetensi/Pelatihan",
      cert_ph: "Placeholder gambar sertifikat · Klik untuk pratinjau",
      cert_preview: "Pratinjau",
      eyebrow_contact: "KONTAK",
      contact_title: "Mari bekerja sama",
      contact_intro: "Terbuka untuk kesempatan belajar, kolaborasi, dan pengembangan diri di bidang telekomunikasi dan teknologi industri.",
      btn_open_form: "Kirim Pesan Langsung",
      lbl_name: "Nama",
      lbl_email: "Email",
      lbl_subject: "Subjek",
      lbl_message: "Pesan",
      btn_send_draft: "Buka Draf Email",
      btn_copy: "Salin",
      lbl_location: "LOKASI",
      social_placeholder: "Tautan terverifikasi dapat ditambahkan oleh pemilik"
    },
    en: {
      skip: "Skip to main content",
      nav_home: "Home",
      nav_about: "About",
      nav_edu: "Education",
      nav_exp: "Experience",
      nav_proyek: "Project",
      nav_skills: "Skills",
      nav_proj: "Documentation",
      nav_cert: "Certificates",
      nav_contact: "Contact",
      eyebrow_profile: "PERSONAL PROFILE",
      profile_bio_1: "I am an undergraduate student in <strong>Applied Telecommunication Engineering</strong> at <strong>Politeknik Negeri Semarang</strong> with academic foundations in optical fiber, broadcasting, computer networks, and the Internet of Things (IoT).",
      eyebrow_about_me: "PROFILE",
      about_subtitle: "About Me",
      profile_bio_2: "I have experience in student organizations, academic projects, and industrial internships. Through these experiences, I strive to strengthen my technical capabilities, communication, teamwork, time management, and problem-solving skills.",
      profile_bio_3: "I am a highly motivated learner who is responsible, detail-oriented, and adaptable to new environments. I remain open to new challenges and opportunities to grow my knowledge and skills, particularly in technology and telecommunication engineering, so I can contribute positively in a professional environment.",
      edu_pill_school: "Politeknik Negeri Semarang",
      edu_pill_major: "Telecommunication Engineering",
      btn_explore: "Explore My Portfolio",
      btn_download_cv: "Download CV",
      btn_contact: "Contact Me",
      bento_exp_title: "Experience",
      bento_cert_title: "Certificates & Training",
      bento_proj_title: "Practical Work",
      eyebrow_proyek: "PROJECTS",
      slot_soon: "Project details will be added soon",
      bento_skill_title: "Skills & Software",
      eyebrow_skills: "SKILLS",
      skill_group_tech: "Technical Skills",
      skill_group_software: "Software",
      skill_group_soft: "Soft Skills",
      eyebrow_interest: "INTERESTS",
      bento_interest_title: "Interests",
      eyebrow_edu: "EDUCATION",
      edu_heading: "Academic Background",
      eyebrow_exp: "EXPERIENCE",
      exp_heading: "Industrial & Organizational Experience",
      tag_internship: "Industrial Internship",
      tag_org: "Organizational Experience",
      eyebrow_proj: "DOCUMENTATION",
      proj_heading: "ACTIVITY",
      proj_note: "Click the main folder below to reveal industrial internship, Internet of Things (IoT), web development, and network engineering documentation.",
      eyebrow_cert: "CERTIFICATES & TRAINING",
      cert_heading: "Certificates & Training",
      cert_ph: "Certificate image placeholder · Click to preview",
      cert_preview: "Preview",
      eyebrow_contact: "CONTACT",
      contact_title: "Let's work together",
      contact_intro: "Open to learning opportunities, collaboration, and growth in telecommunications and industrial technology.",
      btn_open_form: "Compose Direct Message",
      lbl_name: "Name",
      lbl_email: "Email",
      lbl_subject: "Subject",
      lbl_message: "Message",
      btn_send_draft: "Prepare Email Draft",
      btn_copy: "Copy",
      lbl_location: "LOCATION",
      btn_download_short: "Download",
      social_placeholder: "Verified links can be added by the owner"
    }
  };

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // --------------------------------------------------------------------------
  // 1. Language Toggle [ID | EN]
  // --------------------------------------------------------------------------
  const langButtons = document.querySelectorAll(".lang-btn");

  function applyLanguage(lang) {
    const dict = I18N[lang] || I18N.id;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });
    langButtons.forEach((btn) => {
      const active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    try {
      localStorage.setItem("sar_lang", lang);
    } catch (e) {}
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang") || "id");
    });
  });

  try {
    const savedLang = localStorage.getItem("sar_lang");
    if (savedLang === "en" || savedLang === "id") {
      applyLanguage(savedLang);
    }
  } catch (e) {}

  // --------------------------------------------------------------------------
  // 2. Dark / Light Mode Toggle
  // --------------------------------------------------------------------------
  const themeToggle = document.getElementById("theme-toggle");

  function syncThemeButton() {
    if (!themeToggle) return;
    const isDark = document.documentElement.dataset.theme === "dark";
    themeToggle.setAttribute("aria-pressed", String(isDark));
  }

  if (themeToggle) {
    syncThemeButton();
    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      syncThemeButton();
      try {
        localStorage.setItem("sar_theme", next);
      } catch (e) {}
    });
  }

  // --------------------------------------------------------------------------
  // 3. Mobile Navigation Drawer
  // --------------------------------------------------------------------------
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");

  function setDrawerOpen(isOpen) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    mobileDrawer.hidden = !isOpen;
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const open = menuToggle.getAttribute("aria-expanded") === "true";
      setDrawerOpen(!open);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => setDrawerOpen(false));
    });

    document.addEventListener("click", (event) => {
      const open = menuToggle.getAttribute("aria-expanded") === "true";
      if (open && header && !header.contains(event.target)) {
        setDrawerOpen(false);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 980) {
        setDrawerOpen(false);
      }
    });
  }

  // --------------------------------------------------------------------------
  // 4. Active Navigation Indicator
  // --------------------------------------------------------------------------
  const navLinks = Array.from(document.querySelectorAll(".nav-link, .mobile-nav-link"));
  const observedIds = ["home", "about-me", "education", "skills", "experience", "proyek", "projects", "certificates", "contact"];
  const observedEls = observedIds.map((id) => document.getElementById(id)).filter(Boolean);

  function setActiveNav(sectionId) {
    navLinks.forEach((link) => {
      const match = link.dataset.section === sectionId;
      link.classList.toggle("is-active", match);
    });
  }

  if ("IntersectionObserver" in window && observedEls.length > 0) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: 0 }
    );
    observedEls.forEach((el) => spy.observe(el));
  }

  // --------------------------------------------------------------------------
  // 5. Scroll Reveal
  // --------------------------------------------------------------------------
  const reveals = Array.from(document.querySelectorAll(".reveal"));
  if (reducedMotion || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revObs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.06 }
    );
    reveals.forEach((el) => revObs.observe(el));
  }

  // --------------------------------------------------------------------------
  // 6. Institution Horizontal Carousel
  // --------------------------------------------------------------------------
  const brandTrack = document.getElementById("brand-track");
  const prevBtn = document.getElementById("carousel-prev");
  const nextBtn = document.getElementById("carousel-next");

  function updateCarouselButtons() {
    if (!brandTrack || !prevBtn || !nextBtn) return;
    const maxScroll = brandTrack.scrollWidth - brandTrack.clientWidth;
    prevBtn.disabled = brandTrack.scrollLeft <= 2;
    nextBtn.disabled = brandTrack.scrollLeft >= maxScroll - 2;
  }

  if (brandTrack && prevBtn && nextBtn) {
    updateCarouselButtons();
    brandTrack.addEventListener("scroll", updateCarouselButtons, { passive: true });
    window.addEventListener("resize", updateCarouselButtons);

    prevBtn.addEventListener("click", () => {
      brandTrack.scrollBy({ left: -Math.max(220, brandTrack.clientWidth * 0.6), behavior: reducedMotion ? "auto" : "smooth" });
    });

    nextBtn.addEventListener("click", () => {
      brandTrack.scrollBy({ left: Math.max(220, brandTrack.clientWidth * 0.6), behavior: reducedMotion ? "auto" : "smooth" });
    });
  }

  // --------------------------------------------------------------------------
  // 7. Modals (Project Folders & Certificates)
  // --------------------------------------------------------------------------
  let activeModal = null;
  let lastFocus = null;

  function openModal(modal, trigger) {
    if (!modal) return;
    lastFocus = trigger || document.activeElement;
    activeModal = modal;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = modal.querySelector(".modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    activeModal = null;
    if (lastFocus && typeof lastFocus.focus === "function") {
      lastFocus.focus();
    }
  }

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      closeModal(document.getElementById(btn.getAttribute("data-close-modal")));
    });
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (event) => {
      if (event.target === backdrop) closeModal(backdrop);
    });
  });

  const toggleArchiveBtn = document.getElementById("toggle-archive-folder");
  const archiveSubfolders = document.getElementById("archive-subfolders");
  if (toggleArchiveBtn && archiveSubfolders) {
    toggleArchiveBtn.addEventListener("click", () => {
      const willOpen = archiveSubfolders.hidden;
      archiveSubfolders.hidden = !willOpen;
      toggleArchiveBtn.setAttribute("aria-expanded", String(willOpen));
      archiveSubfolders.classList.remove("is-open");
      if (willOpen) {
        if (!reducedMotion) {
          void archiveSubfolders.offsetWidth;
          archiveSubfolders.classList.add("is-open");
        }
        archiveSubfolders.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "nearest" });
      }
    });
  }

  const projectModal = document.getElementById("project-modal");
  const projectDialog = projectModal ? projectModal.querySelector(".modal-dialog") : null;
  const pmGalleryBox = document.getElementById("pm-gallery-box");
  const pmGallery = document.getElementById("pm-gallery");

  document.querySelectorAll("[data-open-project]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const data = PROJECT_SLOTS[btn.getAttribute("data-open-project")];
      if (!data || !projectModal) return;
      document.getElementById("pm-slot").textContent = data.slot;
      document.getElementById("pm-category").textContent = data.category;
      document.getElementById("pm-year").textContent = data.year;
      document.getElementById("pm-title").textContent = data.title;
      document.getElementById("pm-desc").textContent = data.description;
      document.getElementById("pm-tools").textContent = data.tools;

      const hasImages = Array.isArray(data.images) && data.images.length > 0;
      if (projectDialog) {
        projectDialog.classList.toggle("modal-dialog--wide", hasImages);
      }
      if (pmGalleryBox && pmGallery) {
        pmGallery.innerHTML = "";
        pmGallery.classList.toggle("pm-gallery--portrait", data.galleryOrientation === "portrait");
        if (hasImages) {
          data.images.forEach((item) => {
            const figure = document.createElement("figure");
            figure.className = "pm-gallery-item";

            const img = document.createElement("img");
            img.src = item.src;
            img.alt = item.alt || data.title;
            img.loading = "lazy";
            if (item.objectPosition) {
              img.style.objectPosition = item.objectPosition;
            }
            figure.appendChild(img);

            if (item.caption) {
              const caption = document.createElement("figcaption");
              caption.textContent = item.caption;
              figure.appendChild(caption);
            }
            pmGallery.appendChild(figure);
          });
          pmGalleryBox.hidden = false;
        } else {
          pmGalleryBox.hidden = true;
        }
      }

      openModal(projectModal, btn);
    });
  });

  const certModal = document.getElementById("cert-modal");
  const cmStage = document.getElementById("cm-stage");
  const cmPrev = document.getElementById("cm-prev");
  const cmNext = document.getElementById("cm-next");
  let certIdx = 0;

  function renderCert(index) {
    const cert = CERTIFICATES[index];
    if (!cert || !certModal) return;
    certIdx = index;
    document.getElementById("cm-org").textContent = cert.org.toUpperCase();
    document.getElementById("cm-title").textContent = cert.title;
    document.getElementById("cm-meta").textContent = `${cert.org} · ${cert.year}`;

    if (cert.image) {
      cmStage.innerHTML = "";
      const img = document.createElement("img");
      img.src = cert.image;
      img.alt = `${cert.title} — ${cert.org} (${cert.year})`;
      cmStage.appendChild(img);
    } else {
      cmStage.innerHTML = `
        <div class="cert-modal-placeholder">
          <span class="cert-org-pill">${cert.org.toUpperCase()}</span>
          <strong>${cert.title}</strong>
          <span>${cert.year}</span>
          <p>Original certificate scan not attached yet. Place the verified image in <code>assets/certificates/</code> and link it in <code>js/script.js</code>.</p>
        </div>
      `;
    }
  }

  document.querySelectorAll("[data-open-cert]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = CERTIFICATES.findIndex((c) => c.id === btn.getAttribute("data-open-cert"));
      if (idx === -1) return;
      renderCert(idx);
      openModal(certModal, btn);
    });
  });

  if (cmPrev) {
    cmPrev.addEventListener("click", () => renderCert((certIdx - 1 + CERTIFICATES.length) % CERTIFICATES.length));
  }
  if (cmNext) {
    cmNext.addEventListener("click", () => renderCert((certIdx + 1) % CERTIFICATES.length));
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (activeModal) closeModal(activeModal);
      else if (menuToggle && menuToggle.getAttribute("aria-expanded") === "true") {
        setDrawerOpen(false);
        menuToggle.focus();
      }
    } else if (activeModal === certModal) {
      if (event.key === "ArrowLeft") renderCert((certIdx - 1 + CERTIFICATES.length) % CERTIFICATES.length);
      else if (event.key === "ArrowRight") renderCert((certIdx + 1) % CERTIFICATES.length);
    }
  });

  // --------------------------------------------------------------------------
  // 8. Copy to Clipboard + Toast
  // --------------------------------------------------------------------------
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_err) {}
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    if (!ok) throw new Error("Copy failed");
    return true;
  }

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const val = btn.getAttribute("data-copy");
      if (!val) return;
      try {
        await copyText(val);
        showToast("Disalin: " + val);
      } catch (_e) {
        showToast("Salin manual: " + val);
      }
    });
  });

  // --------------------------------------------------------------------------
  // 9. Cover-Only Reveal & Liquid Glass Interactive Pointer Parallax
  // --------------------------------------------------------------------------
  const revealProfileBtn = document.getElementById("reveal-profile-btn");
  const aboutSection = document.getElementById("about");

  function setPortfolioOpen(open, shouldScroll) {
    document.body.classList.toggle("is-cover-only", !open);
    if (revealProfileBtn) {
      revealProfileBtn.setAttribute("aria-expanded", String(open));
    }
    if (open) {
      updateCarouselButtons();
      if (aboutSection) {
        aboutSection.classList.remove("is-revealing");
        if (!reducedMotion) {
          void aboutSection.offsetWidth;
          aboutSection.classList.add("is-revealing");
        }
        if (shouldScroll) {
          aboutSection.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
        }
      }
    } else if (aboutSection) {
      aboutSection.classList.remove("is-revealing");
    }
  }

  if (revealProfileBtn) {
    revealProfileBtn.addEventListener("click", () => {
      const isCurrentlyClosed = document.body.classList.contains("is-cover-only");
      setPortfolioOpen(isCurrentlyClosed, isCurrentlyClosed);
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => {
      if (document.body.classList.contains("is-cover-only")) {
        setPortfolioOpen(true, false);
      }
    });
  });

  if (window.location.hash && window.location.hash !== "#home") {
    setPortfolioOpen(true, false);
  }

  const coverStage = document.querySelector(".cover-stage");
  const liquidPill = document.querySelector(".glass-pill--role");

  if (coverStage && liquidPill && !reducedMotion) {
    coverStage.addEventListener("pointermove", (event) => {
      const rect = coverStage.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      liquidPill.style.setProperty("--px", `${(nx * 18).toFixed(1)}px`);
      liquidPill.style.setProperty("--py", `${(ny * 10).toFixed(1)}px`);
    });

    coverStage.addEventListener("pointerleave", () => {
      liquidPill.style.setProperty("--px", "0px");
      liquidPill.style.setProperty("--py", "0px");
    });
  }

  // --------------------------------------------------------------------------
  // 11. Back to Top
  // --------------------------------------------------------------------------
  const backToTop = document.getElementById("back-to-top");
  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    });
  }
})();
