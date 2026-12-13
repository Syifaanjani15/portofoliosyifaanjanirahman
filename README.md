# Syifa Anjani Rahman — Personal Digital CV & Portfolio

A modern editorial technology portfolio and personal digital CV built for **Syifa Anjani Rahman**, a Telecommunication Engineering Student at Politeknik Negeri Semarang. Designed and engineered using vanilla HTML5, CSS3, and JavaScript as a university assignment, ready for public GitHub hosting and Vercel static deployment.

## Overview

This website presents Syifa Anjani Rahman's verified academic profile, industrial internship experience, organizational leadership, technical and soft skills, editable project slots, verified Cisco Networking Academy training certificates, and direct contact channels—without fabricated metrics, synthetic achievements, or sensitive personal identifiers (NIM and personal phone number are intentionally omitted).

### Visual Direction
- **Theme:** Modern Light Glassmorphism Portfolio (with built-in Dark Mode toggle)
- **Color Palette:**
  - Clean White (`#FFFFFF`), Soft Blue-Gray (`#F4F7FA`), Warm Cream (`#FDF8E7`)
  - Navy (`#101D42`), Dark Slate (`#4A5568`), Maroon (`#B8333A`), Gold (`#F5B82E`)
- **Typography:** `Plus Jakarta Sans` and `Space Grotesk`

## Features

- **Responsive Sticky Navbar:** Brand circle (`SAR`), smooth section navigation (`Home`, `About`, `Education`, `Experience`, `Skills`, `Projects`, `Certificates`, `Contact`), live `[ID | EN]` language switcher, Dark/Light theme toggle, and accessible mobile drawer.
- **Hero & Profil Diri:** Centered `"PORTOFOLIO"` cover typography with frosted glassmorphism pills, `"2026"` badge, circular portrait slot with 4-point sparkles, `"PROFIL DIRI"` bio, education glass pill, and primary CTAs.
- **Bento Grid Summary:** 3-column overview (`Pengalaman`, `Sertifikat & Prestasi`, `Proyek`), full-width `Technical Skills & Software` icon tiles + Soft Skills bar, and full-width `Interest` card with alternating Navy and Gold pills.
- **Education & Experience Carousel:** Dedicated Education timeline plus a horizontal institution carousel (`PT Yokogawa Indonesia`, `Politeknik Negeri Semarang`, `HMJ Teknik Elektro`, `Cisco Networking Academy`, `SMAN 1 Cibeber`) and detailed internship/organization panels.
- **3D Frosted Glass Project Folders:** Three interactive editable archive folders opening a Project Detail Modal.
- **Certificates & Contact Card:** Cisco Networking Academy certificate gallery with lightbox preview, rounded-3xl contact card (`Mari bekerja sama`) with `"Salin"` copy buttons, expandable validated message form, and public-safe CV download (`assets/documents/Syifa-CV.pdf`).

## Technologies Used

- **HTML5** (Semantic structure, Open Graph & SEO meta tags)
- **CSS3** (Custom properties / design tokens, CSS Grid, Flexbox, responsive breakpoints for `1440px`, `1024px`, `768px`, `390px`, and `320px`)
- **JavaScript (ES6+)** (`IntersectionObserver`, accessible modal management, clipboard API with fallback, form validation)

## Folder Structure

```text
personal-digital-cv/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   ├── favicon.svg
│   │   └── README-ASSETS.txt
│   ├── certificates/
│   │   └── README-CERTIFICATES.txt
│   └── documents/
│       └── Syifa-CV.pdf
├── .gitignore
└── README.md
```

## Replacing Placeholder Assets

1. **Profile Photo:** Save the portrait photo from Syifa's CV as `assets/images/profile-photo.jpg`, then uncomment the `<img class="portrait-img" ...>` tag inside `#hero-portrait-frame` in `index.html` (and remove or hide `.portrait-placeholder`).
2. **Project Details:** Edit `PROJECT_SLOTS` in `js/script.js` and the corresponding `<article class="project-slot">` blocks in `index.html`.
3. **Certificate Scans:** Save the original certificate images in `assets/certificates/` and add their file paths to `CERTIFICATES` in `js/script.js`.
4. **Editable Microsoft Office Proficiency:** Update the `.editable-level` badges inside `#skills` in `index.html`.

## Running Locally

Because this site uses clean static HTML, CSS, and JavaScript, you can run it with any static file server:

### Using Python (Built-in)
```bash
cd personal-digital-cv
python -m http.server 8080
```
Then open `http://localhost:8080` in your browser.

### Using VS Code Live Server
Open the `personal-digital-cv` folder in VS Code and click **Go Live** on `index.html`.

## Publishing to GitHub (Public Repository)

1. Initialize Git inside `personal-digital-cv`:
   ```bash
   git init
   git add .
   git commit -m "feat: build personal digital CV and portfolio for Syifa Anjani Rahman"
   ```
2. Create a new **Public** repository on GitHub (e.g., `syifa-digital-cv`).
3. Connect the remote and push:
   ```bash
   git branch -M main
   git remote add origin https://github.com/<your-username>/syifa-digital-cv.git
   git push -u origin main
   ```

## Deploying to Vercel

1. Sign in to [Vercel](https://vercel.com/) with your GitHub account.
2. Click **Add New... -> Project** and import your public GitHub repository.
3. Keep the framework preset set to **Other** (pure static site), leave the Build Command empty, and set Output Directory to `.` (default).
4. Click **Deploy**. Every subsequent `git push` to `main` will automatically trigger a fresh production deployment.
