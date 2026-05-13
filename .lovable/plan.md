## Goal
Replace dummy projects with a real database-backed Projects Management system, add authentication (register/login), admin dashboard with CRUD, public/restricted visibility, image galleries, status & timeline.

## Database (migration)
Extend existing `moe_projects` and `moe_project_images`:
- Add to `moe_projects`: `start_date date`, `end_date date`, `status` (enum: not_started, in_progress, completed, on_hold, default not_started)
- Create `project_status` enum
- Keep existing RLS (public visibility + admin write)
- Restricted projects: SELECT policy already requires auth. Public users see cover only — enforced client-side by hiding gallery; server enforces gallery via `moe_project_images` policy (already follows project visibility).
- Auth uses existing `profiles` + `user_roles` tables and `handle_new_user` trigger.

## Auth
- New `/auth` page with Register (name/email/password) + Login tabs using Supabase auth
- Session via `onAuthStateChange` + `getSession`
- `useAuth` hook exposing `user`, `isAdmin`, `signOut`
- Email auto-confirm enabled for smooth signup (no email infra)

## Pages / Routes
- `/projects` — grid of projects from DB (public ones for anon, all for auth). Each card: cover, name, status badge, dates.
- `/projects/:id` — detail with autoplay slideshow + manual prev/next/dots, timeline (start, end, status, overdue highlight), description. Restricted + anon → show cover only with "Login to view full gallery" CTA.
- `/auth` — login/register tabs
- `/admin` — admin dashboard (admin role only) with project list + create/edit/delete; image upload to `project-images` bucket; multi-image gallery management; date pickers; status select; visibility toggle.
- Update Navbar: add Projects, Login/Logout, Admin (if admin)

## Components
- `ProjectCard` (replace dummy version) — uses real cover_image with lazy loading + status badge
- `StatusBadge` — colored chip per status, overdue indicator
- `Slideshow` — autoplay every 4s, pause on hover, prev/next/dots, lazy
- `ProjectForm` — admin create/edit
- `ImageUploader` — multi-file to storage bucket
- `ProtectedRoute` (admin only)

## Storage
- Use existing `project-images` public bucket
- Path: `{project_id}/{uuid}.{ext}`

## Cleanup
- Remove dummy projects array from `src/data/services.ts`
- Remove old `ProjectCard` SVG procedural look (replace with real image card)
- Update Index page if it references dummy projects

## Tech notes
- React Query for data fetching/cache
- Date input via native `<input type="date">`
- Status enum mapped to colors: not_started=muted, in_progress=gold, completed=green, on_hold=amber; overdue (end_date < today && !completed) shows red ring

## Out of scope
- Email verification flow / password reset
- Public user comments
- Drag-reorder gallery (sort_order set by upload order)
