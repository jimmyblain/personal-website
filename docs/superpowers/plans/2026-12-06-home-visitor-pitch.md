# Home page visitor-first pitch

Owner approved the visitor-first Home page structure and copy on 2026-12-06. Shifts `/` from a
personal bio to a clear pitch for advisory and hands-on IT/AI services while preserving the Menu
Screen RPG character aesthetic and voice.

## Goals

- Keep the compact `Status` card at top for personality and credibility.
- Reframe `Message` around the visitor's pain (vendor tools nobody uses vs. custom builds teams
  cannot maintain) with `/contact` as the primary CTA (`Get in touch`).
- Add a `Quests · how I help` window (2x2 grid) detailing four core org problems solved across
  advisory and hands-on builds.
- Move `Achievements` directly under `Quests · how I help` as concrete proof, removing hedging
  language ("About", "Roughly") and framing `CISSP`, `750,000`, `$207k`, and `40 apps` around
  organizational value (including RBAC and identity lifecycle).
- Keep `Journal · recent writing` at the bottom as public proof of thinking and craft.
- Keep zero new dependencies, static rendering, and clean layout in both themes at desktop and
  375px mobile width.

## Steps

1. Update `lib/site.ts`:
   - Refresh `site.description` to match the visitor-first advisory + hands-on positioning.
   - Update `achievements` to definitive stats (`CISSP`, `750,000`, `$207k`, `40 apps`) with
     value-oriented details (enterprise security/audit value for CISSP, enterprise data migration
     for `$207k`, and automated RBAC + identity lifecycle for `40 apps`).
2. Update `app/page.tsx`:
   - Keep `Location` aside and `Status` hero window (refined labels).
   - Update `Message` window with the visitor-first pitch and `Get in touch` primary CTA.
   - Add `Quests · how I help` window in a responsive 2-column grid.
   - Reorder `Achievements` above `Journal · recent writing`.
3. Run `npm test && npm run build && npm run lint`.
4. Visually verify `/` in headless Chrome at desktop (`1280px`) and mobile (`375px`) in both dark
   and light themes, checking overflow, `.win-title` truncation, and grid balance.
