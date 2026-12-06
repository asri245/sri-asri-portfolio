# Sri Asri Napitupulu — Personal Portfolio Website

A responsive, interactive personal portfolio website for **Sri Asri Napitupulu**, an Informatics student (Semester 5) at **Universitas Islam Negeri Sultan Maulana Hasanuddin Banten**, built with clean **HTML5**, **CSS3**, and **Vanilla JavaScript** (zero external frontend frameworks).

---

## Project Structure

```text
sri-asri-portfolio/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── images/
    │   └── profile.jpg
    ├── projects/
    │   ├── studyflow/
    │   │   ├── authentication-dashboard.png
    │   │   └── tasks-calendar-progress.png
    │   ├── kliin-laundry/
    │   │   ├── home-booking-tracking.png
    │   │   ├── splash-login-register.png      (placeholder awaiting Figma export)
    │   │   └── payment-profile.png            (placeholder awaiting Figma export)
    │   ├── falaq-terpadu/
    │   │   └── app-screens.png
    │   └── cookiesku/
    │       └── website-homepage.png
    └── certificates/
        ├── dicoding-frontend-pemula-2026.png
        ├── dicoding-dasar-pemrograman-web-2026.png
        ├── dicoding-dasar-javascript-2026.png
        ├── agentic-ai-hackathon-2026.jpg
        ├── upsi-joint-conference-2026.jpg
        ├── seminar-kepenulisan-ilmiah-2025.jpg
        ├── kiycc-opening-ceremony-2025.jpg
        ├── scdt-2024.jpg
        └── ki-ptkin-2025.png
```

---

## Asset Status & Placeholders

All supplied personal, certificate, and project visuals are authentic:
- **Profile Photo**: `assets/images/profile.jpg` (sourced from original supplied portrait photo).
- **Certificates (9/9)**: All nine original certificates (5 JPEGs + 4 PDFs rendered at high resolution from page 1 of the original certificates).
- **Projects**:
  - **StudyFlow** (`authentication-dashboard.png`, `tasks-calendar-progress.png`): Cropped cleanly from the original `StudyFlow – 9 Halaman Utama@2x.png` design board.
  - **Falaq Terpadu** (`app-screens.png`): Original screen compilation (`falak.png`).
  - **Cookiesku** (`website-homepage.png`): Original homepage screenshot (`cookies.png`).
  - **Kliin Laundry**:
    - `home-booking-tracking.png` uses the original Figma prototype screenshot (`loundry.png`).
    - `splash-login-register.png` and `payment-profile.png` are **clearly labeled placeholder images** because separate screen exports for Splash/Login/Register and Payment/Profile were not present in the source files. Replace both files once exported from Figma.

---

## How to Edit the Website in Visual Studio Code

1. Open the `sri-asri-portfolio` folder in **Visual Studio Code** (`File` → `Open Folder...`).
2. **Edit Personal Info, Bio, Education, Skills, Experience & Goals (`index.html`)**:
   - Search for the section comment blocks (e.g., `HERO SECTION`, `ABOUT SECTION`, `EDUCATION SECTION`, `SKILLS SECTION`, `EXPERIENCE SECTION`, `GOALS SECTION`, `CONTACT SECTION`).
   - **Important**: In the Education section (`#education`), update the placeholder dates `[2021] – [2024]` for **SMK Negeri 2 Kota Tebing Tinggi** to your exact entry and graduation years.
3. **Edit Colors, Fonts & Spacing (`style.css`)**:
   - All theme colors and fonts are defined inside `:root` at the top of `style.css` (`--primary`, `--lavender`, `--light-lavender`, `--bg`, `--dark-text`, `--accent`).
4. **Edit Certificates or Projects (`script.js`)**:
   - Update `CERTIFICATES` (lines ~14–117) or `PROJECTS` (lines ~122–237) to modify titles, dates, categories, tools, descriptions, features, or image paths.

---

## How to Replace Photographs, Screenshots & Certificates

1. **Profile Photo**: Save your new photo as `assets/images/profile.jpg` (overwriting the existing file), or update the `<img src="...">` path in `index.html`. If your photo has a different framing, adjust `object-position` on `.portrait-img` in `style.css` (currently `center 22%`).
2. **Project Screenshots (including Kliin Laundry Placeholders)**:
   - Export your Figma screens as PNG (`2x` recommended) and overwrite:
     - `assets/projects/kliin-laundry/splash-login-register.png`
     - `assets/projects/kliin-laundry/payment-profile.png`
   - Optionally update the corresponding `caption` text inside `PROJECTS` in `script.js`.
3. **Certificates**:
   - Save new certificate images inside `assets/certificates/` and update or add entries in `CERTIFICATES` in `script.js`.

---

## How to Update Project Links

Open `script.js` and edit the `ctaUrl` and `ctaLabel` properties inside the `PROJECTS` array:
- **StudyFlow**: Figma prototype URL
- **Kliin Laundry**: Figma prototype URL
- **Falaq Terpadu**: Figma design URL
- **Cookiesku**: Live GitHub Pages website URL (`https://asri245.github.io/cookiesu/`)

To add a LinkedIn link in the future, add an `<a>` card inside `.social-row` in `index.html` matching the Instagram and GitHub cards.

---

## Local Preview & Responsive Testing

- **Quick preview**: Open `index.html` using the **Live Server** extension in Visual Studio Code, or run any static server (e.g. `npx serve .`).
- **Recommended viewports to check**: `1440px` (Desktop), `1280px` (Laptop), `768px` (Tablet), `390px` & `375px` (Mobile).

---

## Deploying to GitHub Pages

1. Create a new repository on GitHub (for example, `portfolio` or `asri245.github.io`) under `https://github.com/asri245`.
2. Initialize Git inside `sri-asri-portfolio` and push all files:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio website for Sri Asri Napitupulu"
   git branch -M main
   git remote add origin https://github.com/asri245/<repository-name>.git
   git push -u origin main
   ```
3. On GitHub, open the repository → **Settings** → **Pages**.
4. Under **Build and deployment**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` / `/ (root)`
5. Click **Save**. After 1–2 minutes, your portfolio will be live at `https://asri245.github.io/<repository-name>/` (or `https://asri245.github.io/` if named `asri245.github.io`).
