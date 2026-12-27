import {
  serviceAspnet,
  serviceArch,
  serviceDatabase,
  serviceMultitenant,
  git,
  reactjs,
  dotnetcore,
  csharp,
  microsoftsqlserver,
  swagger,
  angular,
  efcore,
  cqrs,
  cleanArch,
  jwt,
  hangfire,
  xunit,
  devoraInitials,
  evidexInitials,
  clinicFlowInitials,
  hadarnyOnlineImg,
  mattarClinicImg,
  megamatterImg,
  mattarDevImg,
  industrixImg,
  aquacheckImg,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const contactInfo = {
  name: "Osama Mattar",
  email: "osamamattar390@gmail.com",
  github: "https://github.com/Osama-matter",
  linkedin: "https://www.linkedin.com/in/osama-mattar-86511b341",
  tiktok: "https://www.tiktok.com/@eng_osama_mattar",
  facebook: "https://www.facebook.com/osama.mater.73",
  location: "Cairo, Egypt",
};

const socialLinks = [
  { name: "GitHub", contactLabel: "github.com/Osama-matter", url: contactInfo.github },
  { name: "LinkedIn", contactLabel: "LinkedIn", url: contactInfo.linkedin },
  { name: "TikTok", contactLabel: "TikTok", url: contactInfo.tiktok },
  { name: "Facebook", contactLabel: "Facebook", url: contactInfo.facebook },
];

const educationAndCredentials = [
  "Bachelor of Computer Science, Shorouk Academy (2024 to 2028 expected), GPA 3.29/4.0",
  "MEAN Stack Web Development, NTI with ITIDA, 2026, 120 hours, score 90%",
];

const aboutFaq = [
  {
    question: "Who is Osama Mattar (أسامة مطر)?",
    answer:
      "Osama Mattar (أسامة مطر) is a Backend .NET Developer based in Cairo, Egypt, and a Computer Science student at Shorouk Academy (2024 to 2028 expected, GPA 3.29/4.0). He leads the backend intern team at DevOra and previously built freelance backend systems for Evidex and Clinic Flow.",
  },
  {
    question: "What does he build?",
    answer:
      "He builds multi-tenant SaaS platforms, REST APIs, and full-stack web applications, including Hadarny Online (attendance SaaS for tutors), Mattar Clinic, MegaMatter E-Commerce, Mattar.dev (LMS), Industrix Inventory Service, and AquaCheck.",
  },
  {
    question: "What are his main technologies?",
    answer:
      "His primary stack is C#, ASP.NET Core (.NET 8 and .NET 10), Entity Framework Core, SQL Server, PostgreSQL, Clean Architecture, MediatR & CQRS, JWT & ASP.NET Identity, Hangfire, Swagger, xUnit, Git, Angular, and React.",
  },
  {
    question: "How can you contact him?",
    answer:
      "You can reach Osama Mattar by email at osamamattar390@gmail.com, through the Contact section on this site, or via GitHub (github.com/Osama-matter) and LinkedIn.",
  },
];

const services = [
  {
    title: "ASP.NET Core 8 Backend",
    icon: serviceAspnet,
  },
  {
    title: "Clean Architecture & CQRS",
    icon: serviceArch,
  },
  {
    title: "SQL Server & EF Core",
    icon: serviceDatabase,
  },
  {
    title: "Multi-Tenant SaaS & APIs",
    icon: serviceMultitenant,
  },
];

const technologies = [
  {
    name: "ASP.NET Core 8",
    icon: dotnetcore,
  },
  {
    name: "C#",
    icon: csharp,
  },
  {
    name: "SQL Server",
    icon: microsoftsqlserver,
  },
  {
    name: "EF Core",
    icon: efcore,
  },
  {
    name: "MediatR & CQRS",
    icon: cqrs,
  },
  {
    name: "Clean Architecture",
    icon: cleanArch,
  },
  {
    name: "JWT & Identity",
    icon: jwt,
  },
  {
    name: "Hangfire",
    icon: hangfire,
  },
  {
    name: "Swagger",
    icon: swagger,
  },
  {
    name: "xUnit",
    icon: xunit,
  },
  {
    name: "Git",
    icon: git,
  },
  {
    name: "React",
    icon: reactjs,
  },
  {
    name: "Angular",
    icon: angular,
  },
];

const experiences = [
  {
    title: "Backend Developer Intern",
    company_name: "DevOra",
    icon: devoraInitials,
    iconBg: "#151515",
    date: "Nov 2026 - Present",
    points: [
      "Technical lead for the intern team building an LMS platform: weekly tasks and Git feature-branch workflow.",
      "Set up the backend foundation; own quiz DTOs, validators and presence tracking.",
    ],
  },
  {
    title: "Freelance Backend Developer",
    company_name: "Evidex (Remote)",
    icon: evidexInitials,
    iconBg: "#151515",
    date: "2025 - 2026",
    points: [
      "Built features for a multi-tenant restaurant platform that resolves delivery-app order disputes, including webhook-based order import.",
      "Added bulk complaint uploads and Excel compensation reports, and fixed EF Core change-tracking bugs.",
    ],
  },
  {
    title: "Freelance Backend Developer",
    company_name: "Clinic Flow (Remote)",
    icon: clinicFlowInitials,
    iconBg: "#151515",
    date: "2025",
    points: [
      "Built a clinic booking system for a practicing doctor, which grew into Clinic Flow.",
      "Expanded the system with Clean Architecture, CQRS, JWT access control, and Hangfire background jobs.",
    ],
  },
];

const projects = [
  {
    slug: "hadarny",
    name: "Hadarny Online",
    description:
      "A multi-tenant attendance platform for Egyptian tutors with QR check-in, one-tap WhatsApp parent messages, and a student mobile app. Built with ASP.NET Core, PostgreSQL row-level security, Hangfire, and 1,400+ automated tests.",
    tags: [
      {
        name: "asp-net-core",
        color: "accent-text",
      },
      {
        name: "postgresql",
        color: "accent-text",
      },
      {
        name: "hangfire",
        color: "accent-text",
      },
      {
        name: "angular",
        color: "accent-text",
      },
    ],
    image: hadarnyOnlineImg,
    live_link: "https://drive.google.com/file/d/1ww8fIEKZtIkNg32dWetgZEBHj_gHDbLu/view?usp=sharing",
    status_badge: "Private Repo · Pilot",
  },
  {
    slug: "mattar-clinic",
    name: "Mattar Clinic",
    description:
      "Mattar Clinic is a web-based clinic management system built to replace manual organisation of appointments and daily clinic work. It is designed for a single clinic, with a focus on a simple workflow that the staff can use every day.",
    tags: [],
    image: mattarClinicImg,
    live_link: "https://mattarclinic.vercel.app/",
  },
  {
    slug: "megamatter",
    name: "MegaMatter E-Commerce",
    description:
      "A live online store, from product catalog to secure checkout. Integrates PayPal API v2, an 11-table order lifecycle, Repository/Unit of Work, and role-based Identity.",
    tags: [
      {
        name: "asp-net-core-8-mvc",
        color: "accent-text",
      },
      {
        name: "sql-server",
        color: "accent-text",
      },
      {
        name: "aspnet-identity",
        color: "accent-text",
      },
    ],
    image: megamatterImg,
    source_code_link: "https://github.com/Osama-matter/E-Commers-MVC",
    live_link: "https://megamatter.runasp.net",
  },
  {
    slug: "lms",
    name: "Mattar.dev",
    description:
      "A course platform with timed quizzes, paid enrollment and certificates. Built on Clean Architecture with an auto-grading quiz engine, Fawaterak payments, and PDF certificates.",
    tags: [
      {
        name: "asp-net-core-8",
        color: "accent-text",
      },
      {
        name: "angular",
        color: "accent-text",
      },
      {
        name: "sql-server",
        color: "accent-text",
      },
    ],
    image: mattarDevImg,
    source_code_link: "https://github.com/Osama-matter/Educational_Platform",
    live_link: "https://mattar-dev.vercel.app",
  },
  {
    slug: "industrix",
    name: "Industrix Inventory Service",
    description:
      "An inventory microservice for products, stock and orders. Exposes 30 REST endpoints across a five-layer Clean Architecture solution with a generic service layer.",
    tags: [
      {
        name: "asp-net-core-8",
        color: "accent-text",
      },
      {
        name: "ef-core",
        color: "accent-text",
      },
      {
        name: "sql-server",
        color: "accent-text",
      },
      {
        name: "clean-architecture",
        color: "accent-text",
      },
    ],
    image: industrixImg,
    source_code_link: "https://github.com/Osama-matter/Industrix",
  },
  {
    slug: "aquacheck",
    name: "AquaCheck",
    description:
      "A digital check-in and records platform for a dive center. Built with .NET 8, ASP.NET MVC, and EF Core, supporting e-signatures and PDF generation.",
    tags: [
      {
        name: "dotnet-8",
        color: "accent-text",
      },
      {
        name: "aspnet-mvc",
        color: "accent-text",
      },
      {
        name: "ef-core",
        color: "accent-text",
      },
      {
        name: "pdf-esignatures",
        color: "accent-text",
      },
    ],
    image: aquacheckImg,
    source_code_link: "https://github.com/Osama-matter/AquaCheck-Digital-Platform",
    live_link: "https://aquacheckdigitalplatform.runasp.net/",
  },
];

export {
  contactInfo,
  socialLinks,
  educationAndCredentials,
  aboutFaq,
  services,
  technologies,
  experiences,
  projects,
};
