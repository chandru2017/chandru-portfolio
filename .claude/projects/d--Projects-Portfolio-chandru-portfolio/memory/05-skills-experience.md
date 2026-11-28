---
name: 05-skills-experience
description: "Implemented Skills and Experience sections per skill 05"
metadata:
  type: project
---

Implemented skill 05-skills-experience:
- Created `src/features/skills/components/skills-section.tsx`:
  - Grouped glass cards from skillGroups with Stagger entrance
  - Chip hover animation (border/background transitions)
  - Marquee of coreTech items (20 items, 30s duration, pauses on hover/focus)
- Created `src/features/experience/components/experience-section.tsx`:
  - Vertical timeline with scroll-drawing line (scaleY via useScroll)
  - GlassCard roles alternating sides on desktop, stacked on mobile
  - Present badge for current role
  - Responsibilities with CheckCircle2 icons
  - Achievements with Sparkles icons
  - Tech tags as chips
- Wired both into `src/app/page.tsx`
- Clean lint and typecheck

**Why:** Skills shows breadth; Experience shows depth and impact.
**How to apply:** Same pattern for projects/education/achievements sections.