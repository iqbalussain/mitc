## Modern Investment and Trading Company SPC — Website Plan

A single-page premium marketing site (with anchor-based sections + a few routed pages) styled in a luxury industrial dark + gold + white theme, with lightweight SVG illustrations and tasteful motion.

### Design System
- Palette: deep charcoal black `#0B0B0F`, off-white `#F5F5F1`, signature gold `#C9A24B` (with brighter accent `#E5C46A`), muted steel gray for borders.
- Typography: bold display font (Playfair-style or Anton) for headings, clean sans (Inter) for body. Strong hierarchy, generous spacing.
- Layout: clean 12-col grid, large section paddings, rounded-xl cards with thin gold borders, soft gold glow on hover.
- Motion: fade-in/slide-up on scroll, subtle floating loop on hero SVG (crane swing / building rise), hover zoom on cards, animated number counters.

### Site Structure
Single landing page with sticky nav linking to anchored sections, plus dedicated routes for deep content.

```
/            Home (hero + stats + service preview + project preview + CTA)
/about       About + Owner + Vision & Mission
/services    All four services in detail
/projects    Full project grid
/workforce   Workforce breakdown + counters
/contact     Contact form + map + call info
```

### Sections & Content

1. **Sticky Navigation**
   - Logo (MITC SPC monogram in gold) + links: Home, About, Services, Projects, Workforce, Contact
   - "Get Quote" CTA button (gold)
   - Mobile: slide-in drawer

2. **Hero (Home)**
   - Animated SVG: crane lifting a beam over a rising building skyline, gentle float + slow swing loop
   - Headline: "Building Strength. Delivering Workforce. Creating Trust."
   - Subline introducing the company
   - CTAs: "Call Now (+968 97260309)" and "Get a Quote"
   - Background: dark with subtle gold grid/blueprint pattern

3. **Quick Stats Strip**
   - Animated counters: 10+ Years, 500+ Workforce, 102+ Projects, 4 Service Lines
   - Triggered when scrolled into view

4. **About Us**
   - Company overview paragraph
   - Owner card: Mr. Mohammad Rahmat (placeholder portrait silhouette in gold ring), short bio
   - Experience & expertise bullets
   - Vision & Mission split cards

5. **Services** (4 cards, hover lift + gold border glow)
   - Construction Services (building icon)
   - Labour Supply – Skilled & Unskilled (helmet/workers icon)
   - Equipment Support (excavator icon)
   - Maintenance Services (wrench icon)
   - Each: icon, title, short description, "Learn more" link

6. **Projects**
   - Responsive grid of project cards using construction-themed placeholder imagery
   - Hover: image zoom + dark gold overlay revealing project title, type, location
   - Filter chips: All / Residential / Commercial / Infrastructure

7. **Workforce**
   - Headline "500+ Skilled Hands Behind Every Project"
   - Category cards with counters: Engineers, Technicians, Skilled Laborers, Support Staff
   - Subtle animated worker silhouettes

8. **Contact**
   - Click-to-call phone tile: +968 97260309
   - Contact form: Name, Phone, Message (front-end validation, success toast)
   - Map placeholder block (static styled map image with gold pin)
   - Office hours / location text

9. **Footer**
   - Company name + tagline
   - Quick links column
   - Contact column (phone, email placeholder, location)
   - Social icons
   - Copyright

10. **Floating Mobile Actions**
    - Floating "Call" button (bottom-left)
    - Floating WhatsApp button (bottom-right) linking to wa.me/96897260309
    - Visible on all viewports, prominent on mobile

### Animations (lightweight)
- Fade-up on section entry (IntersectionObserver)
- Hero SVG: CSS keyframe float (4s ease-in-out infinite) + slow crane arm sway
- Card hover: scale 1.02, gold border glow, icon micro-bounce
- Counter: requestAnimationFrame ease-out over ~1.5s
- Smooth scroll for nav anchors

### Performance
- All illustrations as inline SVG (no large images beyond a few project photos)
- Single web font pair, preloaded
- Tailwind utility-only styling, no heavy libs beyond what's preinstalled
- Lazy-load project images

### SEO & Meta
- Per-page `<title>`, meta description, OG tags
- Semantic HTML (`header`, `main`, `section`, `footer`, `h1` hierarchy)
- Descriptive alt text on SVGs and images

### Technical Notes
- React + Vite + Tailwind + shadcn/ui (already set up)
- React Router for the 6 routes; shared `Layout` with nav + footer + floating buttons
- Design tokens added to `index.css` (`--gold`, `--gold-bright`, `--ink`, `--bone`) and mapped in `tailwind.config.ts`
- Reusable components: `Section`, `StatCounter`, `ServiceCard`, `ProjectCard`, `SectionHeading`, `FloatingActions`, `CraneHero` (SVG)
- Form is front-end only (toast on submit); can be wired to Lovable Cloud later if desired

### Deployment
After implementation, click Publish in the editor to generate the live `.lovable.app` shareable link.

### Out of Scope (can add later)
- Backend for contact form submissions / lead storage
- Real project photography & owner photo
- CMS for editing projects
- Multilingual (EN/AR) support
