# RJHITANSH Consultancies Private Limited — Next.js Website

Pure **Next.js (App Router + TypeScript)** corporate website and job portal for **RJHITANSH CONSULTANCIES PRIVATE LIMITED** (`CIN: U70200RJ2025PTC103187`), styled with an Aura-inspired minimalist editorial design system (`DESIGN.md`).

## Quick Start

```bash
cp .env.example .env.local
# Edit .env.local to set ADMIN_PASSWORD and SESSION_SECRET

npm install
npm run dev
```

Visit:
- Public site: `http://localhost:3000`
- Admin portal: `http://localhost:3000/admin`

## Production Build

```bash
npm run build
npm run start
```

## Architecture & Routes

| Route | Purpose |
|---|---|
| `/` | Homepage (Hero → About → Services → Why Choose Us → Industries → Latest Jobs → Employer CTA → Contact) |
| `/about-us` | Corporate profile, mission, vision, core values, CIN & registered office |
| `/services` | Dual-vertical overview |
| `/services/management-consultancy` | Primary MOA vertical (approved sub-services rendered from Admin) |
| `/services/hr-recruitment-solutions` | People vertical (MOA-gated pending owner approval) |
| `/industries` | Configurable industry grid (hidden until approved) |
| `/for-employers` | Employer enquiry workflow |
| `/careers` | Searchable, filterable job board with URL query params & pagination |
| `/careers/[slug]` | Job details + active-only `JobPosting` JSON-LD + Candidate Application form |
| `/submit-resume` | General resume submission (outside any specific vacancy) |
| `/contact-us` | Contact form, configurable email/phone, verified Maps gate |
| `/privacy-policy` & `/terms-and-conditions` | Baseline legal pages (review before launch) |
| `/admin` | Password-protected Admin Console (CRUD Jobs, Applications + Resume Downloads, Enquiries, Messages, Services, Industries, Settings) |
| `/sitemap.xml` & `/robots.txt` | Dynamic SEO sitemap & robots rules |

## Security & MOA Compliance

- **MOA Governance**: Management Consultancy is primary. All 8 proposed sub-services default to `draft`, and HR vertical approval, Industries, Leadership, public contact email/phone, and Google Maps embed default to unverified/off until toggled in `/admin`.
- **Private Resume Vault**: Uploads (PDF, DOC, DOCX, max 5 MB) are verified by extension **and** real binary magic bytes (`%PDF-`, `PK\x03\x04`, OLE `D0 CF 11 E0`), renamed with UUIDs, stored in `storage/private-resumes/` (outside `public/`), and streamed solely through authenticated `GET /api/admin/resumes/[id]`.
- **Auth & Spam Protection**: HMAC-SHA256 signed HTTP-only session cookie with timing-safe password checks, honeypot field, dwell-time guard, IP rate limiting, CSV formula-injection neutralization, optional Cloudflare Turnstile (`TURNSTILE_SECRET_KEY`), and hardened HTTP security headers in `next.config.ts`.
