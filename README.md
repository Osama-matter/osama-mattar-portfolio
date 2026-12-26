# Osama Mattar — Backend Developer Portfolio

Interactive 3D developer portfolio for **Osama Mattar** (Backend Developer specializing in ASP.NET Core, SQL Server, PostgreSQL, and Clean Architecture).

## Tech Stack

- **Frontend:** React 18, Vite, React Router, Tailwind CSS, Framer Motion
- **3D Graphics:** Three.js, React Three Fiber, Drei
- **Contact & Notifications:** EmailJS (`@emailjs/browser`), `react-hot-toast`

## Local Setup

```bash
npm install --legacy-peer-deps
npm run dev
```

Open `http://localhost:5173/` in your browser.

### Environment Variables (Contact Form)

Create `.env` in the project root (and configure the same variables in Vercel before deploying):

```env
VITE_APP_EMAILJS_SERVICE_ID=
VITE_APP_EMAILJS_TEMPLATE_ID=
VITE_APP_EMAILJS_PUBLIC_KEY=
```

## Production Build

```bash
npm run build
npm run preview
```

## 3D Model Credits (CC-BY-4.0)

- **Gaming Desktop PC** (`public/desktop_pc/`) by [Yolala1232](https://sketchfab.com/3d-models/gaming-desktop-pc-d1d8282c9916438091f11aeb28787b66), licensed under [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
- **Stylized planet** (`public/planet/`) by [cmzw](https://sketchfab.com/3d-models/stylized-planet-789725db86f547fc9163b00f302c3e70), licensed under [CC-BY-4.0](http://creativecommons.org/licenses/by/4.0/).
