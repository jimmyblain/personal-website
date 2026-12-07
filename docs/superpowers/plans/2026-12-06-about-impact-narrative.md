# About page impact narrative redesign

Owner approved the weighted org-chapter structure and unslopped narrative copy on 2026-12-06.
Replaces the resume-style job blocks on `/about` with a narrative of organizational impact while
staying inside the Menu Screen `<Shell>` + `<Window>` system.

## Goals

- Shift `/about` from reverse-chronological job bullets to a readable story of organizational impact.
- Give The Rockefeller Foundation its own featured window covering the full 2020-to-present arc in
  four concrete story beats, linking naturally to `/blog/no-mcp-no-deal`.
- Group earlier roles (Ventucom and Medgar Evers College, CUNY) into a second window focused on the
  automation and end-to-end ownership roots.
- Tighten the `Status` intro and upgrade `Abilities · skills` into three domain groups plus a
  certifications and education footer row.
- Keep zero new dependencies, static rendering, accessible heading hierarchy, and full readability
  at 375px and desktop in both light and dark themes.

## Steps

1. Update `app/about/page.tsx`:
   - Refresh `Status` copy while preserving `<Portrait />`, the `The hands-on director` `<h1>`, and
     the mobile resume download button (`md:hidden`).
   - Replace the single `Quest log · experience` window with:
     - `Main quest · Since 2020` (`The Rockefeller Foundation`, role progression subtitle, framing
       paragraph, and four titled story beats separated by dashed borders, with an internal `<Link>`
       to `/blog/no-mcp-no-deal`).
     - `Earlier chapters · 2015 to 2020` (`Ventucom` and `Medgar Evers College, CUNY`).
   - Upgrade `Abilities · skills` to three responsive domain columns (`Leadership and governance`,
     `Cloud and platforms`, `Applied AI and engineering`) plus a dashed-border footer
     for Certifications and Education.
2. Run `npm test && npm run build` to verify TypeScript, content layer tests, and static generation.
3. Verify `/about` visually in light and dark themes at desktop and 375px mobile width, checking
   window title truncation, heading wrap, link styling, and spacing.
