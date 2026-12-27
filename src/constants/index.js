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
      "A backend .NET developer and content creator based in Cairo, Egypt.",
  },
  {
    question: "What does he build?",
    answer:
      "APIs, web applications and multi-tenant SaaS products, with a focus on security, clean structure and testing.",
  },
  {
    question: "Is he open to work?",
    answer: "Yes: backend internships, part-time and junior .NET roles.",
  },
  {
    question: "How can I contact him?",
    answer: "Email osamamattar390@gmail.com, or reach out on LinkedIn or GitHub.",
  },
];

const services = [
  {
    title: "ASP.NET Core Backend",
    icon: serviceAspnet,
  },
  {
    title: "Clean Architecture & CQRS",
    icon: serviceArch,
  },
  {
    title: "Data & Security",
    icon: serviceDatabase,
  },
  {
    title: "SaaS & Payments",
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
    date: "Nov 2026 to present",
    points: [
      "Lead the intern team building a learning platform: plan weekly tasks and run the Git branching workflow.",
      "Set up the backend foundation and own quiz validation and presence tracking.",
    ],
  },
  {
    title: "Freelance Backend Developer",
    company_name: "Evidex (Remote)",
    icon: evidexInitials,
    iconBg: "#151515",
    date: "2025 to 2026",
    points: [
      "Built features for a multi-tenant platform that helps restaurants resolve delivery order disputes, including automatic order import through webhooks.",
      "Added bulk complaint uploads and Excel compensation reports, and fixed data-tracking bugs in EF Core.",
    ],
  },
  {
    title: "Freelance Backend Developer",
    company_name: "Clinic Flow (Remote)",
    icon: clinicFlowInitials,
    iconBg: "#151515",
    date: "2025",
    points: [
      "Built a booking system for a practicing doctor that later grew into Clinic Flow.",
      "Added Clean Architecture, CQRS, secure role-based access and background jobs.",
    ],
  },
];

const projects = [
  {
    slug: "hadarny",
    name: "Hadarny Online",
    description:
      "Takes tutoring-center attendance in seconds instead of on paper, using dynamic QR codes and one-tap parent messages. Pilot-ready.",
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
      "Organises a clinic's appointments and daily work in one place, replacing manual follow-up.",
    tags: [],
    image: mattarClinicImg,
    live_link: "https://mattarclinic.vercel.app/",
  },
  {
    slug: "megamatter",
    name: "MegaMatter E-Commerce",
    description:
      "A live online store covering the full journey from catalog to PayPal checkout and order management.",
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
      "A learning platform with paid enrollment, auto-graded quizzes and PDF certificates.",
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
      "A layered service with 30 REST endpoints for managing products, stock and orders.",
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
      "Replaces a dive center's paper check-in with digital forms, e-signatures and PDF records.",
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
