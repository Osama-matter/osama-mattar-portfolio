# Template Audit Report — `project_3D_developer_portfolio`

**Repository:** `https://github.com/adrianhajdin/project_3D_developer_portfolio.git` (cloned at commit `9985e4b` into `E:\Study\Projects\Osama portfilo`)
**Audit Date:** 2026-12-26
**Scope:** Read-only audit of build/dev execution, license status, original author content, and 390px mobile layout issues. No application code or design files were modified.

---

## 1. Command Execution (`npm install`, `npm run dev`, `npm run build`)

### Environment
- **Node.js:** `v24.18.0`
- **npm:** `11.16.0`
- **Git:** `2.49.0.windows.1`

### `npm install`

Plain `npm install` **fails** with an `ERESOLVE` peer dependency conflict because `react-tilt@0.1.4` only accepts React 15/16 while `package.json` specifies `react@^18.2.0` (additionally, running inside the restricted sandbox first hit `E403 Forbidden` due to blocked network access):

```text
npm error code ERESOLVE
npm error ERESOLVE could not resolve
npm error
npm error While resolving: react-tilt@0.1.4
npm error Found: react@18.2.0
npm error node_modules/react
npm error   react@"^18.2.0" from the root project
...
npm error Could not resolve dependency:
npm error peer react@"^15.0.0 || ^16.0.0-beta || ^16.0.0" from react-tilt@0.1.4
npm error node_modules/react-tilt
npm error   react-tilt@"^0.1.4" from the root project
npm error
npm error Conflicting peer dependency: react@16.14.0
npm error node_modules/react
npm error   peer react@"^15.0.0 || ^16.0.0-beta || ^16.0.0" from react-tilt@0.1.4
npm error   node_modules/react-tilt
npm error     react-tilt@"^0.1.4" from the root project
npm error
npm error Fix the upstream dependency conflict, or retry this command with --force or --legacy-peer-deps to accept an incorrect (and potentially broken) dependency resolution.
```

To test `npm run dev` and `npm run build` without altering `package.json` or `package-lock.json`, dependencies were installed via `npm install --legacy-peer-deps --no-package-lock` (outside the sandbox):

```text
npm warn deprecated three-mesh-bvh@0.7.8: Deprecated due to three.js version incompatibility. Please use v0.8.0, instead.

added 212 packages, and audited 213 packages in 33s

29 packages are looking for funding
  run `npm fund` for details

4 vulnerabilities (2 moderate, 1 high, 1 critical)

To address all issues (including breaking changes), run:
  npm audit fix --force

Run `npm audit` for details.
npm warn allow-scripts 2 packages have install scripts not yet covered by allowScripts:
npm warn allow-scripts   react-vertical-timeline-component@3.6.0 (postinstall: node lib/post_install.js)
npm warn allow-scripts   esbuild@0.18.20 (postinstall: node install.js)
npm warn allow-scripts
npm warn allow-scripts Run `npm approve-scripts --allow-scripts-pending` to review, or `npm approve-scripts <pkg>` to allow.
```

- **Exit code:** `1` for `npm install`; `0` for `npm install --legacy-peer-deps --no-package-lock`

### `npm run dev`

Started Vite dev server (stopped after capturing startup output):

```text
> 3dfolio@0.0.0 dev
> vite


  VITE v4.5.14  ready in 553 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### `npm run build`

First attempt inside the restricted sandbox failed with `Error: EPERM: operation not permitted, realpath 'E:\Study\Projects\Osama portfilo\src\main.jsx'`. Running outside the sandbox succeeded:

```text
> 3dfolio@0.0.0 build
> vite build

vite v4.5.14 building for production...
transforming...
node_modules/three-mesh-bvh/src/utils/ExtensionUtilities.js (6:26) "BatchedMesh" is not exported by "node_modules/three/build/three.module.js", imported by "node_modules/three-mesh-bvh/src/utils/ExtensionUtilities.js".
✓ 970 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                         0.49 kB │ gzip:   0.32 kB
dist/assets/threejs-1d0654a8.svg        0.69 kB │ gzip:   0.38 kB
dist/assets/menu-242d80a8.svg           1.09 kB │ gzip:   0.45 kB
dist/assets/close-ad0e0ca6.svg          1.34 kB │ gzip:   0.55 kB
dist/assets/reactjs-966214a8.png        4.10 kB
dist/assets/figma-184a11e6.png          4.75 kB
dist/assets/tesla-4c857950.png          4.95 kB
dist/assets/tailwind-6ece120d.png       5.24 kB
dist/assets/html-92b76a73.png           5.32 kB
dist/assets/css-79a7f026.png            5.48 kB
dist/assets/docker-602a695a.png         5.49 kB
dist/assets/nodejs-d83eb6dd.png         6.60 kB
dist/assets/meta-e386841a.png           7.75 kB
dist/assets/redux-171787ca.png          7.77 kB
dist/assets/shopify-c0fdbc80.png        8.00 kB
dist/assets/mongodb-54000b2b.png        8.05 kB
dist/assets/logo-c1063d16.svg          10.51 kB │ gzip:   4.16 kB
dist/assets/github-3b4e1609.png        11.07 kB
dist/assets/starbucks-af2a76fc.png     16.75 kB
dist/assets/creator-dbbffaec.png       21.77 kB
dist/assets/mobile-896ef2f5.png        22.66 kB
dist/assets/backend-565fc01f.png       28.78 kB
dist/assets/web-0d05165f.png           59.04 kB
dist/assets/jobit-ecb9d39c.png        755.05 kB
dist/assets/carrent-aba013d1.png      758.93 kB
dist/assets/herobg-ecbfddc8.png       930.53 kB
dist/assets/tripguide-892dd3b1.png  3,417.51 kB
dist/assets/index-fdf87ed3.css         23.01 kB │ gzip:   5.20 kB
dist/assets/index-ce08efe7.js       1,148.83 kB │ gzip: 340.25 kB

(!) Some chunks are larger than 500 kBs after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rollupOptions.output.manualChunks to improve chunking: https://rollupjs.org/configuration-options/#output-manualchunks
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.
✓ built in 8.72s
```

- **Exit code:** `0`

---

## 2. License Check

- **Codebase license:** **No root `LICENSE` file exists** in the repository (`LICENSE`, `LICENSE.md`, `LICENSE.txt` are absent). `package.json` (`"name": "3dfolio"`, `"private": true`, `"version": "0.0.0"`) has **no `"license"` field**, and `README.md` has **no license section**.
- **3D model license files present in `public/`:**
  1. `public/desktop_pc/license.txt` — `"Gaming Desktop PC"` by **Yolala1232** (`https://sketchfab.com/3d-models/gaming-desktop-pc-d1d8282c9916438091f11aeb28787b66`), licensed under **CC-BY-4.0** (`http://creativecommons.org/licenses/by/4.0/`). Requires crediting the author; commercial use is allowed.
  2. `public/planet/license.txt` — `"Stylized planet"` by **cmzw** (`https://sketchfab.com/3d-models/stylized-planet-789725db86f547fc9163b00f302c3e70`), licensed under **CC-BY-4.0** (`http://creativecommons.org/licenses/by/4.0/`). Requires crediting the author; commercial use is allowed.

---

## 3. Original Author Content Inventory

### Text, Branding, Links & Metadata

| Category | File Path | Details |
| :--- | :--- | :--- |
| Page title & favicon | `index.html` | `<title>Adrian | JavaScript Mastery Portfolio</title>`; favicon `/logo.svg` (`public/logo.svg`) |
| Package identifier | `package.json` | `"name": "3dfolio"` |
| Navbar branding | `src/components/Navbar.jsx` | Text `"Adrian | JavaScript Mastery"` and logo `src/assets/logo.svg` |
| Hero copy | `src/components/Hero.jsx` | `"Hi, I'm Adrian"`, `"I develop 3D visuals, user interfaces and web applications"` |
| About intro & services | `src/components/About.jsx`, `src/constants/index.js` | Template bio (`"I'm a skilled software developer with experience in TypeScript and JavaScript..."`) and `services` (`Web Developer`, `React Native Developer`, `Backend Developer`, `Content Creator`) |
| Projects section intro | `src/components/Works.jsx` | Template paragraph (`"Following projects showcases my skills and experience..."`) |
| Contact recipient & EmailJS config | `src/components/Contact.jsx` | Hardcoded EmailJS recipient: `to_name: "JavaScript Mastery"`, `to_email: "sujata@jsmastery.pro"` |
| External Google Font | `src/index.css` | `@import url("https://fonts.googleapis.com/css2?family=Poppins:...");` |
| README branding & links | `README.md` | JSM YouTube (`https://youtu.be/0fYi8SGA20k?feature=shared`, `https://www.youtube.com/@javascriptmastery/videos`), Discord (`https://discord.com/invite/n6EdbFJ`), clone URL (`git@github.com:adrianhajdin/project_3D_developer_portfolio.git`), Google Drive assets (`https://drive.google.com/drive/folders/1KVU8iaH0E_JFtShNiR3BgCSA3pawXY4Z`), Next.js Pro course (`https://www.jsmastery.pro/ultimate-next-course`), external banner images (`github.com/...`, `i.ibb.co/...`) |

### Projects

| File Path | Details |
| :--- | :--- |
| `src/constants/index.js` (`projects`), `src/components/Works.jsx` | 3 template projects, all with placeholder `source_code_link: "https://github.com/"`:<br>1. **Car Rent** (`carrent` image, tags: `react`, `mongodb`, `tailwind`)<br>2. **Job IT** (`jobit` image, tags: `react`, `restapi`, `scss`)<br>3. **Trip Guide** (`tripguide` image, tags: `nextjs`, `supabase`, `css`) |

### Experience

| File Path | Details |
| :--- | :--- |
| `src/constants/index.js` (`experiences`), `src/components/Experience.jsx` | 4 template roles with generic bullet points:<br>1. `React.js Developer` — `Starbucks` (`March 2020 - April 2021`, `starbucks.png`)<br>2. `React Native Developer` — `Tesla` (`Jan 2021 - Feb 2022`, `tesla.png`)<br>3. `Web Developer` — `Shopify` (`Jan 2022 - Jan 2023`, `shopify.png`)<br>4. `Full stack Developer` — `Meta` (`Jan 2023 - Present`, `meta.png`) |

### Testimonials

| File Path | Details |
| :--- | :--- |
| `src/constants/index.js` (`testimonials`), `src/components/Feedbacks.jsx` | 3 placeholder testimonials praising `"Rick"` and fetching external avatar URLs from `randomuser.me`:<br>1. `Sara Lee` (`CFO` of `Acme Co`, `https://randomuser.me/api/portraits/women/4.jpg`)<br>2. `Chris Brown` (`COO` of `DEF Corp`, `https://randomuser.me/api/portraits/men/5.jpg`)<br>3. `Lisa Wang` (`CTO` of `456 Enterprises`, `https://randomuser.me/api/portraits/women/6.jpg`) |

### Skills / Tech Stack & 3D Models

| File Path | Details |
| :--- | :--- |
| `src/constants/index.js` (`technologies`), `src/components/Tech.jsx`, `src/components/canvas/Ball.jsx` | 13 template tech icons (`HTML 5`, `CSS 3`, `JavaScript`, `TypeScript`, `React JS`, `Redux Toolkit`, `Tailwind CSS`, `Node JS`, `MongoDB`, `Three JS`, `git`, `figma`, `docker`) |
| `src/components/canvas/Computers.jsx`, `src/components/canvas/Earth.jsx`, `src/components/canvas/Stars.jsx` | 3D scenes loading `./desktop_pc/scene.gltf` and `./planet/scene.gltf` |

### Environment Keys

| File Path | Details |
| :--- | :--- |
| `src/components/Contact.jsx` | Reads EmailJS credentials from Vite env vars:<br>- `import.meta.env.VITE_APP_EMAILJS_SERVICE_ID`<br>- `import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID`<br>- `import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY`<br>(No `.env` file or hardcoded API keys are committed. Note: `README.md` inconsistently documents `REACT_APP_EMAILJS_USERID`, `REACT_APP_EMAILJS_TEMPLATEID`, and `REACT_APP_EMAILJS_RECEIVERID`, which do not match `Contact.jsx`.) |

### Images & Assets

- `public/logo.svg`, `src/assets/logo.svg` — Template brand logo SVG
- `src/assets/carrent.png` — Car rental UI mockup (`MORENT`)
- `src/assets/jobit.png` — Job board UI mockup (`JOBIT`)
- `src/assets/tripguide.png` — Travel booking UI mockup (`TripGuide`, user `"Delowar"`, `3,417.51 kB`)
- `src/assets/company/starbucks.png`, `tesla.png`, `shopify.png`, `meta.png`
- `src/assets/tech/*.png|svg` — 13 technology icons
- `src/assets/backend.png`, `creator.png`, `mobile.png`, `web.png`, `github.png`, `menu.svg`, `close.svg`, `herobg.png`
- `public/desktop_pc/` (`.gltf`, `.bin`, `license.txt`, and 40+ textures in `textures/`)
- `public/planet/` (`.gltf`, `.bin`, `license.txt`, and `textures/`)
- *(Note: an untracked `public/Assets/` directory appeared in the workspace at 8:25 PM; left untouched.)*

---

## 4. 390px Wide Screen Audit

### Verification Status
- **Live Chrome rendering check:** **Blocked / Not executed.** `DevToolsActivePort` (`%LOCALAPPDATA%\Google\Chrome\User Data\DevToolsActivePort`) does not exist (`False`), so Chrome remote debugging was unavailable.
- The findings below are from **static inspection of the source files** (`tailwind.config.cjs`, `src/styles.js`, `src/index.css`, `src/hoc/SectionWrapper.jsx`, and `src/components/*`).

### Observed 390px Layout, Runtime & Mobile UX Issues (Static Code Inspection)

1. **`SectionWrapper` `amount: 0.25` Can Hide Tall Mobile Sections (`src/hoc/SectionWrapper.jsx`, `src/components/Works.jsx`, `src/components/Experience.jsx`, `src/components/About.jsx`)**
   - `SectionWrapper` wraps every section in `<motion.section initial='hidden' whileInView='show' viewport={{ once: true, amount: 0.25 }}>`.
   - At `390px` width, multi-card sections (`Works`, `Experience`, `About`, `Feedbacks`) stack vertically into single columns that exceed viewport height by several multiples. Requiring `25%` of the entire `<section>` height to be simultaneously visible in a mobile viewport can prevent `whileInView='show'` from firing, leaving sections stuck at `opacity: 0` (invisible), especially `Works` and `Experience`.

2. **16 Simultaneous WebGL `<Canvas>` Contexts (`src/components/Tech.jsx`, `src/components/canvas/*.jsx`)**
   - The page mounts **13 `<BallCanvas>` instances** in `Tech.jsx` plus `ComputersCanvas`, `EarthCanvas`, and `StarsCanvas` (**16 total WebGL `<Canvas>` elements**).
   - Mobile browsers typically cap active WebGL contexts around `8–16` and evict older contexts, causing lost WebGL contexts and blank/missing 3D canvases on phones.

3. **Broken `"Work"` Nav Anchor & Missing Section IDs (`src/components/Navbar.jsx`, `src/components/Experience.jsx`, `src/components/Works.jsx`)**
   - `navLinks` in `src/constants/index.js` maps `"Work"` to `#work`, but `Experience.jsx` exports `SectionWrapper(Experience, "work")` while `Works.jsx` exports `SectionWrapper(Works, "")` (empty ID). Clicking **Work** in the mobile menu scrolls to **Work Experience** instead of **Projects**, and `About`, `Tech`, `Works`, and `Feedbacks` have no unique `#projects`/`#tech`/`#testimonials` anchors.

4. **Hero 3D Canvas Touch Capture & Scroll Indicator Offset (`src/components/Hero.jsx`, `src/components/canvas/Computers.jsx`)**
   - `ComputersCanvas` spans the full `h-screen` hero section with `<OrbitControls enableZoom={false} />`, which intercepts touch-drag gestures on mobile and can impede vertical scrolling past the hero.
   - `tailwind.config.cjs` defines `xs: "450px"`, so at `390px` the scroll indicator uses `bottom-32` (`128px` from bottom) rather than `xs:bottom-10`, pushing it higher over the 3D model area.

5. **Double Horizontal Padding Cramping Testimonial Cards (`src/components/Feedbacks.jsx`, `src/hoc/SectionWrapper.jsx`)**
   - `SectionWrapper` applies `px-6` (`24px` each side) and `Feedbacks.jsx` applies `${styles.paddingX}` (`px-6`) again on the cards row, while `FeedbackCard` uses `p-10` (`40px` padding on each side) and `w-full` below `450px` (`xs`). On a `390px` screen, inner quote width shrinks to `390 - 48 - 48 - 80 = 214px`.

6. **React 18 Dependency Conflict & Misplaced `Tilt` Props (`package.json`, `src/components/About.jsx`, `src/components/Works.jsx`)**
   - `react-tilt@0.1.4` blocks default `npm install` under React 18 (`ERESOLVE`) and relies on legacy React 15/16 patterns.
   - In `About.jsx`, `options={{ max: 45, scale: 1, speed: 450 }}` is passed to an inner `<div>` instead of `<Tilt>`.

7. **3D Scene & Mobile Asset Weight Issues (`src/components/canvas/Stars.jsx`, `src/components/canvas/Earth.jsx`, `src/assets/*`)**
   - `Stars.jsx` creates `random.inSphere(new Float32Array(5000), { radius: 1.2 })` where `5000` is not divisible by `3` (`stride={3}`), risking `NaN` vertex coordinates / bounding sphere warnings.
   - `StarsCanvas` combines `h-auto` with `absolute inset-0`.
   - `Earth.jsx` combines `frameloop='demand'` with `<OrbitControls autoRotate />`.
   - Heavy unoptimized PNGs (`tripguide.png` at `3.42 MB`, `herobg.png` at `930 KB`, `carrent.png` at `759 KB`, `jobit.png` at `755 KB`) plus a `1.15 MB` JS bundle and `desktop_pc` textures create significant mobile bandwidth and memory load.
