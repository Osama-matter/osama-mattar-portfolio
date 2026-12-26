# Project pages: content

Lines marked **[Confirm]** are drafts. Lines marked **[TODO]** need Osama's answer and must not appear on the site.

## 1. Hadarny Online  (slug: hadarny)
**Summary:** Attendance SaaS for Egyptian tutoring centers and private tutors.
**Problem:** Taking attendance for hundreds of students on paper is slow. [Confirm]
**Story:** I built Hadarny so a center can take attendance in seconds and keep parents informed.
**Solution:** A Super Admin area (academies, subscriptions, invoicing, 2FA, audit logs, server health), an academy dashboard (instant attendance, groups, schedules, assistant permissions, absence alerts, WhatsApp parent messages) and a student portal and mobile app with a continuously refreshing QR code that reduces sharing and replay attempts.
**Challenges:**
1. *My isolation test was lying.* It passed even when the request was invalid. I added a control proving the same request succeeds for the rightful owner first.
2. *The midnight bug.* After 12 AM Cairo time, today's sessions showed yesterday's. I made the clock injectable and test at 23:30 and 00:30, including summer and winter time changes.
3. *CI broke with no code change.* A new security advisory hit a dependency. Dependency scanning belongs in the pipeline, and a red build is not merged.

**A UX decision:** the app says "Link opened", never "Sent", because a WhatsApp deep link does not confirm delivery.
**Status:** Pilot-ready, demo data only. AI was used as a development assistant; architecture, review and edge-case testing were mine.
**Stack:** ASP.NET Core 10, EF Core, PostgreSQL, Angular, Flutter
**Images:** cover, dashboard, attendance, qr-mobile, super-admin

## 2. Mattar Clinic  (slug: mattar-clinic)
**Summary:** A clinic management system built for a practicing doctor. [Confirm]
**Problem:** Appointments and daily clinic work need to be organised in one place. [Confirm]
**Story:** A freelance project: a booking system for one doctor's clinic. [Confirm]
**Solution:** [TODO: main screens and what each user can do]
**Challenges:** [TODO]
**Stack:** [TODO]
**Live:** https://mattarclinic.vercel.app/
**Images:** cover, booking, dashboard, patients

## 3. MegaMatter E-Commerce  (slug: megamatter)
**Summary:** A live online store, from catalog to checkout.
**Problem:** A store needs one flow for browsing, ordering, paying and managing orders. [Confirm]
**Story:** I built and deployed a full store to work through the whole order lifecycle. [Confirm]
**Solution:** Catalog, cart, checkout and order lifecycle across 11 tables with Repository and Unit of Work; PayPal API v2 for sandbox and production; role-based admin dashboard; order confirmation emails.
**Challenges:** [TODO]
**Stack:** ASP.NET Core 8 MVC, SQL Server, ASP.NET Identity
**Live:** https://megamatter.runasp.net | **Code:** https://github.com/Osama-matter/E-Commers-MVC
**Images:** cover, catalog, checkout, admin

## 4. Learning Management System  (slug: lms)
**Summary:** A course platform with quizzes, paid enrollment and certificates.
**Problem:** Courses, testing, payment and certificates need to work together. [Confirm]
**Story:** I built it around three kinds of users: students, instructors and admins. [Confirm]
**Solution:** Clean Architecture; separate permissions; timed quizzes with several question types and automatic grading; Fawaterak payments; branded PDF certificates.
**Challenges:** [TODO]
**Stack:** ASP.NET Core 8, Angular, SQL Server
**Live:** https://mattar-dev.vercel.app | **Code:** https://github.com/Osama-matter/Educational_Platform
**Images:** cover, course, quiz, certificate

## 5. Industrix Inventory Service  (slug: industrix)
**Summary:** An inventory microservice for products, stock and orders.
**Problem:** A planned platform needed inventory as an independent service. [Confirm]
**Story:** The first service of that platform.
**Solution:** 30 REST endpoints; Core, Infrastructure, Services, Shared and API layers; a generic service layer over EF Core.
**Challenges:** [TODO]
**Stack:** ASP.NET Core 8, EF Core, SQL Server
**Code:** https://github.com/Osama-matter/Industrix
**Images:** cover (Swagger), endpoints, architecture

## 6. Hotel Booking API  (slug: hotel-booking)
**Summary:** A REST API for hotel reservations.
**Problem:** Reservations need to be managed with each user limited to what they may do. [Confirm]
**Story:** [TODO: why you built it]
**Solution:** Reservation CRUD, JWT and role-based access, repository pattern, EF Core.
**Challenges:** [TODO]
**Code:** [TODO: repository link]
**Images:** cover (Swagger), endpoints, architecture

## Images
Put them in `public/projects/<slug>/<name>.png`, for example `public/projects/hadarny/dashboard.png`. Use demo data only: no real names, phone numbers, tokens or working QR codes.

## Prompt for Antigravity

```text
Read docs/osama-project-pages.md and build one reusable project page at /projects/:slug.
- Order: title and summary, links, cover, problem, story, solution, challenges, gallery, stack, back and next project.
- Put the content in a data file, not inside the component.
- Clicking a project card opens its page. The GitHub and live buttons on the card keep working.
- Keep the current colors, fonts and animation style.
- Never show [TODO] or [Confirm] text: hide [TODO] sections, and show [Confirm] lines without the tag only after I approve them. List them for me first and wait.
- Load images from public/projects/<slug>/. Hide missing images without broken icons. Clicking an image enlarges it.
- Unknown slugs show a not found message. Opening a page starts at the top, and refreshing it works.
- Run the build, write docs/reports/pages.md and stop. Do not commit or push.
```
