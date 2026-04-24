# Accredian Enterprise — Next.js Clone

A high-fidelity clone of [enterprise.accredian.com](https://enterprise.accredian.com/) built with Next.js 14 (App Router), Tailwind CSS, and a functional lead capture API.
Includes interactive UI features such as expandable solution cards, program detail modals, and a guided enrollment flow with pre-filled forms.

**Live Demo:** [Deploy to Vercel — link here]  
**GitHub:** [Your repo link here]

---

## Setup Instructions

### Prerequisites
- Node.js 18+
- npm or yarn

### Local Development

```bash
# Clone the repo
git clone <your-repo-url>
cd accredian-enterprise

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

### Deploy to Vercel

```bash
npm i -g vercel
vercel
```

---

##  Architecture & Approach

### Tech Stack
| Layer | Tech |
|---|---|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS + custom CSS |
| Icons | Lucide React |
| Fonts | DM Sans (Google Fonts) |
| API | Next.js Route Handlers |
| Deployment | Vercel |

### Folder Structure

```
accredian-enterprise/
├── app/
│   ├── layout.jsx          # Root layout, metadata, fonts
│   ├── page.jsx            # Home — assembles all sections
│   ├── globals.css         # Global styles, animations, utilities
│   └── api/
│       └── leads/
│           └── route.js    # POST/GET lead capture API
├── components/
│   ├── Navbar.jsx          # Sticky nav with dropdown + mobile menu
│   ├── Hero.jsx            # Hero with animated stats grid
│   ├── Partners.jsx        # Auto-scrolling marquee of client logos
│   ├── Solutions.jsx       # Feature cards grid
│   ├── Programs.jsx        # Filterable program catalog
│   ├── Stats.jsx           # Animated counter stats
│   ├── HowItWorks.jsx      # 4-step process + CTA banner
│   ├── Testimonials.jsx    # Carousel testimonials
│   ├── ContactForm.jsx     # Lead capture form (calls API)
│   └── Footer.jsx          # Full footer with links + contact
├── tailwind.config.js
├── next.config.js
└── package.json
```

### Key Decisions

1. **App Router** — Used Next.js 14's App Router for better performance with React Server Components where possible, and `'use client'` only where interactivity is needed.

2. **Component isolation** — Each page section is its own component, making the codebase easy to maintain and test independently.

3. **Lead Capture API** — Built a `/api/leads` route that validates inputs and stores leads in-memory. In production, swap with a DB like Supabase or MongoDB.

4. **Performance** — Marquee via pure CSS animation (no JS). Scroll-triggered animations via IntersectionObserver. Count-up animations only trigger when the stats section is visible.

5. **Responsive-first** — Every section is mobile-first with Tailwind's responsive prefixes (`md:`, `lg:`).
6. **Interactive UX Enhancements** — Added dynamic interactions such as expandable solution cards, program detail modals, and a guided enrollment flow. These improve user engagement and simulate real product behavior.

7. **State-driven UI** — Implemented React state to handle UI interactions like filtering programs, toggling solution details, and managing modal visibility.

8. **User Flow Design** — Designed a complete user journey:
   - View Program → Modal → Enroll Now → Contact Form
   - Selected program is pre-filled in the form using localStorage
   
---

## AI Usage

AI tools (primarily ChatGPT and Claude) were used to accelerate development and problem-solving.

### Where AI helped:
- Generated initial component structures (Hero, Solutions, Programs, etc.)
- Suggested Tailwind CSS layouts and responsive design patterns
- Assisted in debugging issues like module resolution and image handling
- Helped design UI interactions such as modals, animations, and smooth scrolling
- Provided guidance for implementing form submission and state management

### What I improved manually:
- Refactored components to ensure clean structure and reusability
- Implemented dynamic interactions:
  - Expandable solution cards
  - Program detail modal with state management
  - Enrollment flow with pre-filled form using localStorage
- Fixed integration and runtime issues through manual debugging
- Enhanced UI with animations and micro-interactions for better UX
- Ensured responsiveness and consistency across sections

### My approach:
AI was used as a support tool, not a replacement. All generated code was reviewed, modified, and tested to ensure correctness and alignment with the project requirements.

## Improvements with More Time

1. **Real database** — Replace in-memory lead store with Supabase (free tier) for persistent storage and email notifications via Resend

2. **CMS integration** — Move programs data to Contentful or Sanity so the team can update without code changes

3. **Search & filters** — Add full-text search across the program catalog

4. **Animation polish** — Add scroll-triggered section reveals with Framer Motion

5. **Auth + Admin panel** — Add a `/admin` route with auth to view captured leads

6. **Testing** — Add Jest + React Testing Library for component tests, and Playwright for E2E

7. **SEO** — Add dynamic Open Graph images per program using `next/og`

8. **i18n** — Multi-language support for global enterprises

9. **Chat widget** — AI-powered qualification chatbot embedded on the page

10. **Performance** — Implement ISR for program pages, lazy-load below-fold sections

---

## Performance Notes

- Lighthouse score target: 90+ on all metrics
- Hero uses CSS-only animations (no JS overhead)
- Google Fonts loaded with `next/font` for optimal CLS
- All images would be served via `next/image` in a real deployment

---

*Built as part of the Accredian Full Stack Developer Intern assignment.*
