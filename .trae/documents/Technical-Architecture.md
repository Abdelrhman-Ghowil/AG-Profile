## 1. Architecture Design

```mermaid
flowchart LR
  A["UI (React)"] --> B["Sections + Pages"]
  B --> C["UI Components (Radix/shadcn)"]
  B --> D["Motion Layer (CSS + optional animation lib)"]
  B --> E["Data (local JSON/TS config)"]
  A --> F["Routing (React Router or simple internal routing)"]
  A --> G["Styling (Tailwind + CSS variables)"]
```

## 2. Technology Description
- Frontend: React + TypeScript + Vite
- Styling: Tailwind CSS + CSS variables + tailwindcss-animate
- UI primitives: Radix UI (shadcn-style components already present in src/components/ui)
- Icons: lucide-react
- i18n: i18next + react-i18next (already present)
- Motion (recommended):
  - Primary: CSS keyframes + IntersectionObserver-based reveals (no new dependencies)
  - Optional: add a dedicated animation library for route/hover choreography (e.g., framer-motion) if desired
- Backend: None (static portfolio). Optional: email provider integration later.

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | Home page with hero + sections |
| /projects/:slug | Project details case study |
| /contact | Contact page (or alias to Home contact section) |

## 4. API Definitions (if backend exists)
Not applicable (frontend-only). Contact can be implemented as:
- mailto link (no backend), or
- a third-party form endpoint (later), or
- a small serverless endpoint (later)

## 5. Data Model (if applicable)
Content-driven model (local data):
- projects: slug, title, summary, outcomes, tech, images, links, year, role
- skills: category, items, highlights
- profile: name, title, bio, socials

