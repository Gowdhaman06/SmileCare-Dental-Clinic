# SmileCare Dental Clinic 🦷

A **production-ready, premium dental clinic website** built with Next.js 16, React 19, TypeScript, and CSS Modules. Features full-page routing, an accessible appointment booking system, before/after gallery, animated testimonials carousel, floating WhatsApp & emergency widgets, and JSON-LD medical schema for SEO.

![SmileCare Preview](https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80)

---

## ✨ Features

- **7 Pages** — Home, About, Doctors, Services, Testimonials, Appointment, Contact
- **Appointment Booking** — React Hook Form + Zod validation, double-booking conflict detection, localStorage draft persistence
- **Before & After Gallery** — Category filter tabs with interactive lightbox before/after toggle
- **Testimonials Carousel** — Auto-play, keyboard navigation, screen-reader accessible
- **Floating Widgets** — Emergency call button (with pulse animation), WhatsApp chat, scroll-to-top
- **Doctor Cards** — Hover effects + biography modal drawer
- **FAQ Accordion** — ARIA-compliant single-open accordion
- **Google Maps Embed** — Responsive clinic location map
- **JSON-LD Medical Schema** — MedicalBusiness structured data for SEO
- **Dynamic Sitemap + Robots** — Auto-generated via Next.js App Router
- **WCAG 2.1 AA** — Skip links, focus indicators, semantic HTML, ARIA labels
- **Dark Mode Ready** — CSS variable-based theme with `data-theme` attribute
- **Responsive Design** — Mobile-first layouts across all breakpoints

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 |
| UI Library | React 19 |
| Styling | CSS Modules + Custom Design System |
| Forms | React Hook Form + Zod |
| Icons | React Icons |
| Fonts | Poppins + Open Sans (Google Fonts) |
| Animations | CSS Transitions + Keyframes |
| API | Next.js Route Handlers (File-based storage) |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx            # Root layout (fonts, nav, footer, JSON-LD schema)
│   ├── page.tsx              # Home page
│   ├── about/page.tsx        # About page
│   ├── doctors/page.tsx      # Doctors listing
│   ├── services/page.tsx     # Service catalog
│   ├── testimonials/page.tsx # Reviews + before/after gallery
│   ├── appointment/page.tsx  # Booking form
│   ├── contact/page.tsx      # Contact + map
│   ├── not-found.tsx         # 404 page
│   ├── sitemap.ts            # Dynamic XML sitemap
│   ├── robots.ts             # SEO robots rules
│   └── api/
│       ├── appointments/route.ts
│       ├── doctors/route.ts
│       ├── services/route.ts
│       ├── reviews/route.ts
│       └── gallery/route.ts
├── components/
│   ├── Navbar/
│   ├── Footer/
│   ├── Hero/
│   ├── DoctorCard/
│   ├── FAQAccordion/
│   ├── ReviewsCarousel/
│   ├── MapEmbed/
│   └── FloatingWidgets/
├── hooks/
│   └── useAppointments.ts    # Booking logic + localStorage drafts
├── types/
│   └── index.ts              # TypeScript interfaces
└── utils/
    ├── mockData.ts           # Seed data for doctors, services, reviews, gallery
    └── appointments.json     # File-based appointment persistence
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js 18+** installed
- **npm 10+**

### Local Development

```bash
# Clone the repository
git clone https://github.com/Gowdhaman06/SmileCare-Dental-Clinic.git
cd SmileCare-Dental-Clinic

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

---

## 🌐 Deployment

### Vercel (Recommended)

1. Push the repository to GitHub
2. Go to [vercel.com](https://vercel.com) and import your repository
3. Vercel auto-detects Next.js — click **Deploy**

### Environment Variables

No environment variables are required for the base setup. For Google Maps API integration, add:

```env
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_key_here
```

---

## 📋 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/doctors` | Return all doctors |
| GET | `/api/services` | Return all services |
| GET | `/api/reviews` | Return patient testimonials |
| GET | `/api/gallery` | Return before/after gallery |
| GET | `/api/appointments` | Return all appointments |
| POST | `/api/appointments` | Create new appointment (conflict check included) |

---

## ♿ Accessibility

- Skip navigation link for keyboard users
- All interactive elements have ARIA labels
- Focus visible outlines (WCAG 2.1 AA level contrast)
- Semantic HTML5 landmarks
- Screen-reader friendly carousel with `aria-roledescription`
- Form fields with `aria-invalid` and `aria-describedby` for error announcements

---

## 📄 License

MIT License — © 2026 SmileCare Dental Clinic
