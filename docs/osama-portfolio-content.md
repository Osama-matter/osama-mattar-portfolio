# Portfolio content: Osama Mattar

## Profile
**Title:** Backend Developer | ASP.NET Core

**Headline:** I build secure backend systems with ASP.NET Core and SQL Server.

**About:** I am a Computer Science student at Shorouk Academy (2024 to 2028 expected) and a backend developer working with C#, ASP.NET Core and SQL Server. I have built multi-tenant SaaS, REST APIs and payment integrations, and I currently lead an intern team building a learning platform.

**Contact:** osamamattar390@gmail.com | github.com/Osama-matter | linkedin.com/in/osama-mattar-86511b341 | Cairo, Egypt

## Experience
**Backend Developer Intern, DevOra** (Nov 2026 to present)
- Technical lead for the intern team building an LMS platform: weekly tasks and Git feature-branch workflow.
- Set up the backend foundation; own quiz DTOs, validators and presence tracking.

**Freelance Backend Developer** (2025 to 2026, remote, 2 clients)
- Built features for a multi-tenant restaurant platform that resolves delivery-app order disputes, including webhook-based order import.
- Added bulk complaint uploads and Excel compensation reports, and fixed EF Core change-tracking bugs.
- Built a clinic booking system for a practicing doctor, which grew into Clinic Flow.

## Skills
- **Backend:** ASP.NET Core 8, REST APIs, MediatR, CQRS, EF Core, ASP.NET Identity, FluentValidation, JWT, RBAC
- **Language and fundamentals:** C#, LINQ, OOP, data structures
- **Architecture:** Clean Architecture, Repository, Unit of Work, multi-tenancy
- **Database:** SQL Server, T-SQL, database design, migrations
- **Tools:** Git, GitHub, Swagger, Hangfire, QuestPDF, xUnit

## Education, certificate, languages
- Bachelor of Computer Science, Shorouk Academy, GPA 3.29/4.0
- MEAN Stack Web Development, NTI with ITIDA, 2026, 120 hours, score 90%
- Arabic (native), English (intermediate)

## Featured projects

### 1. Clinic Flow
**Card:** A multi-tenant platform that helps clinics manage records, appointments and billing.
**Story:** It started as a booking system for one doctor and grew into a platform many clinics can share, while each clinic sees only its own data.
**Highlights:** Tenant isolation with EF Core query filters and JWT scoping; CQRS with MediatR; Fawaterak payments with signed, replay-safe webhooks; Hangfire reminders; 150 passing xUnit tests.
**Stack:** ASP.NET Core 8, CQRS, SQL Server, React
**Code:** github.com/Osama-matter/Clinic-SAAS-System | **Live:** royalclinicmattar.vercel.app

### 2. MegaMatter E-Commerce
**Card:** A live online store, from product catalog to secure checkout.
**Story:** Customers browse, add to cart, pay with PayPal and get an email confirmation; admins manage everything from a dashboard.
**Highlights:** PayPal API v2; order lifecycle across 11 tables; Repository and Unit of Work; Identity with roles.
**Stack:** ASP.NET Core 8 MVC, SQL Server, ASP.NET Identity
**Code:** github.com/Osama-matter/E-Commers-MVC | **Live:** megamatter.runasp.net

### 3. Learning Management System
**Card:** A course platform with timed quizzes, paid enrollment and certificates.
**Story:** Students enroll, learn, take quizzes that are graded automatically and receive a certificate; instructors and admins have their own permissions.
**Highlights:** Clean Architecture; quiz engine; Fawaterak payments; PDF certificates.
**Stack:** ASP.NET Core 8, Angular, SQL Server
**Code:** github.com/Osama-matter/Educational_Platform | **Live:** mattar-dev.vercel.app

### 4. Industrix Inventory Service
**Card:** An inventory microservice for products, stock and orders.
**Story:** The first building block of a planned platform, designed so other services can be added around it.
**Highlights:** 30 REST endpoints; layered solution (Core, Infrastructure, Services, Shared, API); generic service layer.
**Stack:** ASP.NET Core 8, EF Core, SQL Server, Clean Architecture
**Code:** github.com/Osama-matter/Industrix

## Thumbnail prompts
Paste the style block followed by one project line.

**Style block**
```text
16:9 website project thumbnail. Isometric 3D illustration, matte dark objects on a near-black background (#0A0A0A), orange (#FF6A13) rim light and accents, soft shadows, one centered subject, generous empty space, consistent camera angle. No text, letters, numbers, logos, watermarks or people.
```

- **Clinic Flow:** `Subject: three small separate clinic buildings on their own platforms, each protected by a thin glowing shield, linked to one central database, with a calendar and a medical cross.`
- **MegaMatter:** `Subject: an open shopping box with floating product cubes, a cart and a payment card with a small lock.`
- **LMS:** `Subject: an open laptop with stacked course cards, a stopwatch and a graduation cap beside a certificate with a ribbon.`
- **Industrix:** `Subject: organised warehouse shelves with crates feeding into one glowing modular block, with empty sockets for future blocks.`
