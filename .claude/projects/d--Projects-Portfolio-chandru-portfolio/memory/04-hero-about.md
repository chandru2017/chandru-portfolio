---
name: 04-hero-about
description: "Implemented Hero and About sections per skill 04"
metadata:
  type: project
---

Implemented skill 04-hero-about:
- Created `src/features/hero/components/hero-section.tsx` with:
  - TextReveal for name and headline
  - Immediate Joiner badge (secondary variant with pulse indicator)
  - Summary paragraph
  - CTAs: Schedule Interview (primary, Magnetic) + Download Resume (outline)
  - Social icons (GitHub, LinkedIn) with location
  - Parallax profile image via next/image (priority, proper sizes)
  - Floating glass stat cards (4 from profile.stats) with count-up animation
  - Scroll indicator (arrow down) to About section
- Created `src/features/about/components/about-section.tsx` with:
  - Reveal for section header
  - GlassCard with profile summary
  - Stagger grid of 4 highlight cards (Sparkles, CheckCircle2, ShieldCheck, Lightbulb)
- Wired both into `src/app/page.tsx`
- Fixed typo `gap1` → `gap-1` in navbar.tsx
- Both lint and typecheck pass

**Why:** Hero section is the first impression — recruiter should want to schedule an interview.
**How to apply:** Follow same patterns for remaining sections (skills, experience, projects, etc.)