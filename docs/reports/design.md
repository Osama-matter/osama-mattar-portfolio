# Design & Theme Update Report — Osama Mattar

**Date:** 2026-12-26
**Scope:** Black & orange theme, `"OM"` logo/favicon, AquaCheck & Hotel Booking API integration, equal-height card alignment, official skill icons & experience initials, Hero CTA buttons, 390px verification status, and 3D computer screen texture instructions. No files were deleted; no git commits or pushes were made; the 3D model was not altered.

---

## 1. Black & Orange Palette Replacement

Replaced all purple/pink/blue template colors (`#050816`, `#151030`, `#100d25`, `#090325`, `#aaa6c3`, `#915EFF`, `#804dee`, `#00cea8`, `#bf61ff`, `#dfd9ff`, `#1d1836`, `#232631`, `#211e35`, `#f272c8`, and purple `herobg.png`) with:

- **Background:** `#0A0A0A` (`primary` in `tailwind.config.cjs`, `html, body` in `src/index.css`)
- **Surface:** `#151515` (`tertiary`, `black-100`, `black-200`, timeline cards, service/project cards, contact form, mobile menu)
- **Border:** `#2A2A2A` (`dark-border`, card borders, timeline line & arrow, navbar bottom border, input borders)
- **Text:** `#F5F5F5` (`white-100`, headings, body text, form labels/inputs)
- **Muted:** `#A3A3A3` (`secondary`, section subtitles, card descriptions, contact links)
- **Accent:** `#FF6A13` (`accent`, hero dot/line/name, timeline icon ring & company title, buttons, project tags, starfield particles, computer rim lighting, background waves)

Updated files:
- `tailwind.config.cjs`, `src/index.css`, `src/styles.js`, `src/assets/herobg-orange.svg`
- `src/components/Navbar.jsx`, `src/components/Hero.jsx`, `src/components/About.jsx`, `src/components/Experience.jsx`, `src/components/Works.jsx`, `src/components/Contact.jsx`
- `src/components/canvas/Computers.jsx`, `src/components/canvas/Stars.jsx`

*(Verification scan across active `src/` files, `index.html`, and `tailwind.config.cjs` returned 0 remaining purple theme hex references.)*

---

## 2. `"OM"` Logo, Favicon & Title

- Created `public/logo-om.svg` and `src/assets/logo-om.svg`: `"OM"` in dark `#0A0A0A` bold typography centered on an orange `#FF6A13` rounded square (`rx="28"`).
- Wired `/logo-om.svg` as the browser favicon and `<title>Osama Mattar | Backend Developer</title>` in `index.html`.
- Updated `src/components/Navbar.jsx` to render `logoOm` via `src/assets/index.js`.

---

## 3. Projects Added, Link Verification & Card Normalization

### Added Projects (from `github.com/Osama-matter`)
- **AquaCheck**
  - Description (2 sentences): `"A digital check-in and records platform for a dive center. Built with .NET 8, ASP.NET MVC, and EF Core, supporting e-signatures and PDF generation."`
  - Tags (4, `#FF6A13`): `#dotnet-8`, `#aspnet-mvc`, `#ef-core`, `#pdf-esignatures`
  - Verified Repo: `https://github.com/Osama-matter/AquaCheck-Digital-Platform`
  - Verified Live URL (from repo README, checked `HTTP 200`): `https://aquacheckdigitalplatform.runasp.net/`
- **Hotel Booking API**
  - Description (2 sentences): `"A REST API for hotel reservations. Implements JWT authentication, role-based access, the repository pattern, and EF Core."`
  - Tags (4, `#FF6A13`): `#rest-api`, `#jwt`, `#ef-core`, `#repository-pattern`
  - Verified Repo: `https://github.com/Osama-matter/Hotel-Bokking-System`
  - Live URL: **None found** in GitHub repo metadata or README (`homepage` empty) — Live Demo button is hidden. *(Live Demo button is also hidden for `Industrix Inventory Service` which has no live URL.)*

### Equal-Height Cards & Content Limits
- Updated `src/components/Works.jsx` to `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-7` with `h-full` and `flex flex-col justify-between` so all 6 project cards match height and align tags along the bottom.
- Normalized all 6 project descriptions in `src/constants/index.js` to **at most 2 sentences** and **at most 4 tags** using `accent-text` (`#FF6A13`).
- Updated `src/components/About.jsx` service cards to `grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 auto-rows-fr gap-10` with `h-full` for equal card height.

---

## 4. Skill Balls, SQL Server Service Icon & Experience Initials

- **Official technology icons (`src/assets/tech/`):**
  - `ASP.NET Core 8` (`dotnetcore.svg`), `C#` (`csharp.svg`), `SQL Server` (`microsoftsqlserver.svg`), `Swagger` (`swagger.svg`), `Angular` (`angular.svg`), `Git` (`git.png`), `React` (`reactjs.png`).
- **Clean text icons without `PLACEHOLDER` (`src/assets/tech/`):**
  - `EF Core` (`efcore.svg`), `MediatR & CQRS` (`cqrs.svg`), `Clean Architecture` (`clean-arch.svg`), `JWT & Identity` (`jwt.svg`), `Hangfire` (`hangfire.svg`), `xUnit` (`xunit.svg`).
- **SQL Server service icon fixed:** Updated `"SQL Server & EF Core"` in `services` (`src/constants/index.js`) from `creator.png` to `microsoftsqlserver.svg`.
- **Experience initials:** Updated `src/assets/placeholders/company-devora.svg` to clean `DO` initials and `src/assets/placeholders/company-freelance.svg` to clean `FB` initials (no `PLACEHOLDER` label).

---

## 5. Hero Buttons & Missing CV Check

- Added `"View projects"` (`href="#projects"`, linking to `Works` via `SectionWrapper(Works, "projects")`) and `"Download CV"` (`href="/Osama_Mattar_Resume.pdf"`, `download="Osama_Mattar_Resume.pdf"`) in `src/components/Hero.jsx`.
- **Missing CV file:** `public/Osama_Mattar_Resume.pdf` does **not** exist in the workspace (`Test-Path` returned `False`). Please add your PDF to `public/Osama_Mattar_Resume.pdf` so the `"Download CV"` button works.

---

## 6. How to Replace the 3D Computer Screen Texture (Model Unchanged)

The template author's VS Code screenshot (`3DFOLIO` / `Computers.jsx`) is stored in:
- **`public/desktop_pc/textures/Material.074_30_baseColor.png`** (`1920x1080` PNG)

Notice that the image inside `Material.074_30_baseColor.png` is **vertically flipped (upside-down)** so it maps upright onto the monitor's glTF UV coordinates. To replace it without changing `scene.gltf` or `scene.bin`:
1. Create or capture a `1920x1080` image (e.g., your ASP.NET Core / C# code in VS Code or Rider, or a dark `#0A0A0A` / `#FF6A13` dashboard graphic).
2. Flip the image **vertically** (top-to-bottom).
3. Save/overwrite it at `public/desktop_pc/textures/Material.074_30_baseColor.png` (exact same filename and PNG format).

`public/desktop_pc/` was left untouched per your instruction to wait before modifying the 3D model.

---

## 7. Production Build Output (`npm run build`)

Executed outside the restricted sandbox (`EPERM` on `realpath` inside sandbox):

```text
> 3dfolio@0.0.0 build
> vite build

vite v4.5.14 building for production...
transforming...
node_modules/three-mesh-bvh/src/utils/ExtensionUtilities.js (6:26) "BatchedMesh" is not exported by "node_modules/three/build/three.module.js", imported by "node_modules/three-mesh-bvh/src/utils/ExtensionUtilities.js".
✓ 971 modules transformed.
rendering chunks...
computing gzip size...
dist/assets/logo-om-8602e7f5.svg                    0.33 kB │ gzip:   0.25 kB
dist/assets/company-devora-b37ec64f.svg             0.36 kB │ gzip:   0.26 kB
dist/assets/company-freelance-ac4db0c8.svg          0.36 kB │ gzip:   0.26 kB
dist/index.html                                     0.49 kB │ gzip:   0.32 kB
dist/assets/efcore-da8ab2f0.svg                     0.50 kB │ gzip:   0.28 kB
dist/assets/jwt-463b6d16.svg                        0.50 kB │ gzip:   0.28 kB
dist/assets/hangfire-ffdca325.svg                   0.50 kB │ gzip:   0.28 kB
dist/assets/clean-arch-6aa30403.svg                 0.50 kB │ gzip:   0.28 kB
dist/assets/xunit-b6000f8f.svg                      0.50 kB │ gzip:   0.28 kB
dist/assets/cqrs-469385dc.svg                       0.51 kB │ gzip:   0.28 kB
dist/assets/csharp-5fea5c2a.svg                     0.88 kB │ gzip:   0.48 kB
dist/assets/project-clinic-flow-8d9e84e3.svg        1.01 kB │ gzip:   0.43 kB
dist/assets/project-aquacheck-6dad9be6.svg          1.03 kB │ gzip:   0.45 kB
dist/assets/project-hotel-booking-0e302107.svg      1.03 kB │ gzip:   0.45 kB
dist/assets/project-megamatter-aa37c496.svg         1.04 kB │ gzip:   0.46 kB
dist/assets/project-industrix-0460bb61.svg          1.04 kB │ gzip:   0.44 kB
dist/assets/project-lms-47e38667.svg                1.04 kB │ gzip:   0.46 kB
dist/assets/menu-242d80a8.svg                       1.09 kB │ gzip:   0.45 kB
dist/assets/angular-d8719815.svg                    1.14 kB │ gzip:   0.48 kB
dist/assets/close-ad0e0ca6.svg                      1.34 kB │ gzip:   0.55 kB
dist/assets/herobg-orange-cee08284.svg              1.91 kB │ gzip:   0.75 kB
dist/assets/swagger-4fe60e87.svg                    2.30 kB │ gzip:   1.15 kB
dist/assets/dotnetcore-1ab7c6d5.svg                 3.08 kB │ gzip:   1.51 kB
dist/assets/reactjs-966214a8.png                    4.10 kB
dist/assets/logo-c1063d16.svg                      10.51 kB │ gzip:   4.16 kB
dist/assets/github-3b4e1609.png                    11.07 kB
dist/assets/microsoftsqlserver-f01cf50b.svg        12.13 kB │ gzip:   5.44 kB
dist/assets/creator-dbbffaec.png                   21.77 kB
dist/assets/mobile-896ef2f5.png                    22.66 kB
dist/assets/backend-565fc01f.png                   28.78 kB
dist/assets/web-0d05165f.png                       59.04 kB
dist/assets/index-074dde3d.css                     23.72 kB │ gzip:   5.26 kB
dist/assets/index-65b0d7f8.js                   1,140.53 kB │ gzip: 333.94 kB

(!) Some chunks are larger than 500 kBs after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rollupOptions.output.manualChunks to improve chunking: https://rollupjs.org/configuration-options/#output-manualchunks
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.
✓ built in 8.65s
```

---

## 8. 390px Viewport Check Status

- **Live browser rendering:** Could not be executed (`%LOCALAPPDATA%\Google\Chrome\User Data\DevToolsActivePort` does not exist, so Chrome remote debugging is unavailable).
- **Static check on the updated layout:**
  - `Hero.jsx`: `View projects` and `Download CV` sit in a `flex-wrap gap-4 pointer-events-auto` row (`z-10`) so they wrap cleanly if needed and stay clickable above `ComputersCanvas`.
  - `About.jsx` & `Works.jsx`: `grid-cols-1` + `auto-rows-fr` + `h-full` stacks cards cleanly at full `342px` inner width on a `390px` screen with equal heights.
  - Template structural caveats documented previously remain unchanged (16 WebGL `<Canvas>` contexts across `Tech` + `Hero` + `Contact` + `Stars`, `SectionWrapper` `amount: 0.25` on tall mobile sections, and `Hero` `bottom-32` scroll indicator below `450px`).
