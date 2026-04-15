## 1. Product Overview
An immersive, luxury-dark portfolio landing experience with cinematic transitions, high-end typography, and “acid lime” accents.
Designed to make visitors instantly feel: premium, confident, and memorable—then convert that emotion into clicks (projects) and contact.

## 2. Core Features

### 2.1 User Roles (if applicable)
Not applicable (public portfolio). Optional future: “Admin” for content editing.

### 2.2 Feature Module
1. **Home**: immersive hero, signature value proposition, selected projects, skills, about, testimonials (optional), contact CTA, footer
2. **Project Details**: case-study layout, gallery, metrics, tech stack, links, next/previous navigation
3. **Contact**: direct contact form, social links, availability indicator, downloadable resume (optional)

### 2.3 Page Details
| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| Home | Cinematic Hero | Fullscreen scene-like hero with layered depth, animated typography reveal, interactive “spotlight” hover, primary CTA to Projects |
| Home | Magnetic Navigation | Sticky nav that morphs on scroll, active section indicators, smooth scroll with easing, focus/keyboard support |
| Home | Featured Projects | Premium cards with parallax/glow, hover magnetic tilt, quick “peek” modal, click-through to details page with shared-element-style transition |
| Home | Skills + Tools | Editorial grid with micro-animations (stagger in), subtle animated dividers, highlight tags with lime accent |
| Home | About | Split layout with portrait/media, timeline or highlight chips, scroll-triggered reveal |
| Home | Contact CTA | High-contrast section, animated form focus states, anti-spam honeypot, success toast |
| Project Details | Case Study Header | Title, role, timeframe, key outcomes, hero media; animated entry sequence |
| Project Details | Gallery | Image carousel with keyboard controls, subtle inertia, captioning |
| Project Details | Metrics | “Outcome” cards (before/after, performance, conversions) with animated count-up (optional) |
| Project Details | Next Project | CTA strip with animated underline and directional cue |
| Contact | Contact Form | Name/email/message, validation, accessible errors, toast notifications |
| Contact | Social + Availability | Copy-to-clipboard email, social icons, availability badge |

## 3. Core Process
Primary user flow:
Visitors land on the Home hero → scroll to Projects → open a project “peek” or go to the full details page → review outcomes and gallery → hit Contact CTA → send a message.

```mermaid
flowchart TD
  A["Open Home"] --> B["Experience Hero Reveal"]
  B --> C["Scroll to Featured Projects"]
  C --> D["Hover / Peek Project"]
  D --> E["Open Project Details"]
  E --> F["Review Outcomes + Gallery"]
  F --> G["Click Contact CTA"]
  G --> H["Submit Contact Form"]
  H --> I["Show Success Confirmation"]
```

## 4. User Interface Design
### 4.1 Design Style
- Theme: luxury dark with tactile depth (near-black neutrals, subtle grain, metallic highlights)
- Accent: acid lime (used sparingly for focus, selection, and “signature” interactions)
- Typography: distinctive display font for headings + refined readable body font (avoid generic system/UI fonts)
- Layout: editorial composition with asymmetric grids, generous spacing, controlled overlap, “gallery” feel
- Components: rounded but sharp (small radii), thin borders with subtle glow, premium shadows
- Icons: minimal line icons (lucide-react)
- Motion: cinematic page-load reveal (stagger), scroll-triggered section reveals, hover micro-interactions, smooth route transitions

### 4.2 Page Design Overview
| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Home | Cinematic Hero | Large typographic headline, animated subtitle, CTA button with magnetic hover, ambient animated background (mesh + grain), subtle cursor spotlight |
| Home | Featured Projects | Card grid with hover tilt, animated borders, parallax media, “lime scanline” accent on hover, transition into details |
| Project Details | Case Study | Editorial header, sticky sidebar summary, image gallery, outcome cards, navigation to next project |
| Contact | Form | Minimal fields, animated focus ring, inline validation, toast confirmation |

### 4.3 Responsiveness
Desktop-first with high polish; mobile-adaptive with:
- Reduced motion option respected
- Touch-friendly hit targets, simplified hover-only effects
- Performance budgets for animations and media (lazy loading images, limited blur layers)

