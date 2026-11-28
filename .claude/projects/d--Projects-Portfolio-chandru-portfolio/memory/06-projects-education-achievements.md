---
name: 06-projects-education-achievements
description: "Implemented Projects, Education, Achievements sections per skill 06"
metadata:
  type: project
---

Implemented skill 06-projects-education-achievements:

- `src/features/projects/components/projects-section.tsx`: Projects grid with GlassCard cards, placeholder fallback when image missing (no hardcoded image), tech tags as chips, 'Visit site' link opens new tab with rel noopener. shadcn Tabs filter (All / Internal / Client) with Motion layout + AnimatePresence (wait mode). Server Components by default but this is 'use client' due to Tabs state.
- `src/features/education/components/education-section.tsx`: Compact GlassCard per education item with GraduationCap icon, institution, dates.
- `src/features/achievements/components/achievements-section.tsx`: Metrics grid with CountUp animation (Lighthouse 60→94, 35% load reduction, 100+ pages/components, etc.), certificates as GlassCards with Award icon. Type-safe Metric/Certificate types since metrics/certs have different shapes. Clean lint and typecheck after fixing useRef type to `number | null`.
- All three wired into `src/app/page.tsx` after ExperienceSection.

**Why:** Projects show breadth of work, Education shows foundation, Achievements show measurable impact with count-up animation.
**How to apply:** Same Stagger + GlassCard pattern used for skills/experience.