export const projectPages = [
  {
    slug: "hadarny",
    title: "Hadarny Online",
    summary: "Attendance SaaS for Egyptian tutoring centers and private tutors.",
    status:
      "Pilot-ready, demo data only. AI was used as a development assistant; architecture, review and edge-case testing were mine.",
    problem: "Taking attendance for hundreds of students on paper is slow.",
    story:
      "I built Hadarny so a center can take attendance in seconds and keep parents informed.",
    solution:
      "A Super Admin area (academies, subscriptions, invoicing, 2FA, audit logs, server health), an academy dashboard (instant attendance, groups, schedules, assistant permissions, absence alerts, WhatsApp parent messages) and a student portal and mobile app with a continuously refreshing QR code that reduces sharing and replay attempts.",
    challenges: [
      {
        title: "My isolation test was lying.",
        detail:
          "It passed even when the request was invalid. I added a control proving the same request succeeds for the rightful owner first.",
      },
      {
        title: "The midnight bug.",
        detail:
          "After 12 AM Cairo time, today's sessions showed yesterday's. I made the clock injectable and test at 23:30 and 00:30, including summer and winter time changes.",
      },
      {
        title: "CI broke with no code change.",
        detail:
          "A new security advisory hit a dependency. Dependency scanning belongs in the pipeline, and a red build is not merged.",
      },
    ],
    uxDecision:
      'The app says "Link opened", never "Sent", because a WhatsApp deep link does not confirm delivery.',
    stack: ["ASP.NET Core 10", "EF Core", "PostgreSQL", "Angular", "Flutter"],
    videoUrl:
      "https://drive.google.com/file/d/1ww8fIEKZtIkNg32dWetgZEBHj_gHDbLu/view?usp=sharing",
    videoEmbedUrl:
      "https://drive.google.com/file/d/1ww8fIEKZtIkNg32dWetgZEBHj_gHDbLu/preview",
    cover: "cover.jpg",
    gallery: [
      { name: "dashboard.png", label: "Academy Dashboard" },
      { name: "attendance.png", label: "Attendance Tracking" },
      { name: "qr-mobile.png", label: "QR Mobile App" },
      { name: "super-admin.png", label: "Super Admin Panel" },
    ],
  },
  {
    slug: "mattar-clinic",
    title: "Mattar Clinic",
    summary: "A clinic management system built for a practicing doctor.",
    problem:
      "Appointments and daily clinic work need to be organised in one place.",
    story: "A freelance project: a booking system for one doctor's clinic.",
    solution: null,
    challenges: [],
    stack: [],
    liveUrl: "https://mattarclinic.vercel.app/",
    codeUrl: null,
    cover: "cover.png",
    gallery: [
      { name: "booking.png", label: "Booking Flow" },
      { name: "dashboard.png", label: "Clinic Dashboard" },
      { name: "patients.png", label: "Patients" },
    ],
  },
  {
    slug: "megamatter",
    title: "MegaMatter E-Commerce",
    summary: "A live online store, from catalog to checkout.",
    problem:
      "A store needs one flow for browsing, ordering, paying and managing orders.",
    story:
      "I built and deployed a full store to work through the whole order lifecycle.",
    solution:
      "Catalog, cart, checkout and order lifecycle across 11 tables with Repository and Unit of Work; PayPal API v2 for sandbox and production; role-based admin dashboard; order confirmation emails.",
    challenges: [],
    stack: ["ASP.NET Core 8 MVC", "SQL Server", "ASP.NET Identity"],
    liveUrl: "https://megamatter.runasp.net",
    codeUrl: "https://github.com/Osama-matter/E-Commers-MVC",
    cover: "cover.png",
    gallery: [
      { name: "catalog.png", label: "Product Catalog" },
      { name: "checkout.png", label: "Checkout Flow" },
      { name: "admin.png", label: "Admin Dashboard" },
    ],
  },
  {
    slug: "lms",
    title: "Learning Management System",
    summary: "A course platform with quizzes, paid enrollment and certificates.",
    problem: "Courses, testing, payment and certificates need to work together.",
    story:
      "I built it around three kinds of users: students, instructors and admins.",
    solution:
      "Clean Architecture; separate permissions; timed quizzes with several question types and automatic grading; Fawaterak payments; branded PDF certificates.",
    challenges: [],
    stack: ["ASP.NET Core 8", "Angular", "SQL Server"],
    liveUrl: "https://mattar-dev.vercel.app",
    codeUrl: "https://github.com/Osama-matter/Educational_Platform",
    cover: "cover.png",
    gallery: [
      { name: "course.png", label: "Course View" },
      { name: "quiz.png", label: "Timed Quiz" },
      { name: "certificate.png", label: "PDF Certificate" },
    ],
  },
  {
    slug: "industrix",
    title: "Industrix Inventory Service",
    summary: "An inventory microservice for products, stock and orders.",
    problem:
      "A planned platform needed inventory as an independent service.",
    story: "The first service of that platform.",
    solution:
      "30 REST endpoints; Core, Infrastructure, Services, Shared and API layers; a generic service layer over EF Core.",
    challenges: [],
    stack: ["ASP.NET Core 8", "EF Core", "SQL Server"],
    liveUrl: null,
    codeUrl: "https://github.com/Osama-matter/Industrix",
    cover: "cover.png",
    gallery: [
      { name: "endpoints.png", label: "API Endpoints" },
      { name: "architecture.png", label: "Solution Architecture" },
    ],
  },
  {
    slug: "aquacheck",
    title: "AquaCheck",
    summary: "A digital check-in and records platform for a dive center.",
    problem: null,
    story: null,
    solution:
      "Built with .NET 8, ASP.NET MVC, and EF Core, supporting digital check-in forms, e-signatures, and automated PDF generation.",
    challenges: [],
    stack: [".NET 8", "ASP.NET MVC", "EF Core"],
    liveUrl: "https://aquacheckdigitalplatform.runasp.net/",
    codeUrl: "https://github.com/Osama-matter/AquaCheck-Digital-Platform",
    cover: "cover.png",
    gallery: [],
  },
  {
    slug: "hotel-booking",
    title: "Hotel Booking API",
    summary: "A REST API for hotel reservations.",
    problem:
      "Reservations need to be managed with each user limited to what they may do.",
    story: null,
    solution:
      "Reservation CRUD, JWT and role-based access, repository pattern, EF Core.",
    challenges: [],
    stack: ["ASP.NET Core", "JWT", "Repository Pattern", "EF Core"],
    liveUrl: null,
    codeUrl: null,
    cover: "cover.png",
    gallery: [
      { name: "endpoints.png", label: "API Endpoints" },
      { name: "architecture.png", label: "Architecture" },
    ],
  },
];

export const homeProjectSlugs = [
  "hadarny",
  "mattar-clinic",
  "megamatter",
  "lms",
  "industrix",
  "aquacheck",
];

const existingProjectImages = new Set(
  Object.keys(import.meta.glob("/public/projects/**/*.{png,jpg,jpeg,webp}")).map(
    (p) => p.replace(/^\/public/, "")
  )
);

export const hasProjectImage = (publicPath) =>
  existingProjectImages.has(publicPath);

export const getProjectBySlug = (slug) =>
  projectPages.find((project) => project.slug === slug);
