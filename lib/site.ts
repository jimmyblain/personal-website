/**
 * Next.js merges `alternates` shallowly: any page that declares its own
 * `alternates` (e.g. `{ canonical: ... }`) replaces the root layout's
 * `alternates` entirely, dropping the RSS autodiscovery link. Spread this
 * into every page-level `alternates` object to keep it present everywhere.
 */
export function rssAlternate() {
  return { "application/rss+xml": `${site.url}/rss.xml` };
}

export const site = {
  name: "jimmy blain",
  title: "Jimmy Blain — IT Director & systems architect",
  description:
    "Enterprise IT advisory and hands-on builds. I help organizations adopt AI, set practical governance, and modernize core IT systems without consultant bloat.",
  url: "https://jimmyblain.com",
  email: "glajummyblain@gmail.com",
  resume: "/resume.pdf",
  links: {
    linkedin: "https://www.linkedin.com/in/glajummyb",
    github: "https://github.com/jimmyblain",
  },
  nav: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/blog", label: "Blog" },
    // Media is hidden until there are real appearances to show — the page lives
    // at app/_media/ (underscore = private folder, excluded from routing).
    // To bring it back: rename to app/media/, restore this entry and the
    // sitemap path in app/sitemap.ts.
    { href: "/contact", label: "Contact" },
  ],
} as const;

/**
 * The home page's Achievements window. `stat` is the big pixel figure, `detail` the line under it.
 */
export const achievements = [
  {
    stat: "CISSP",
    detail:
      "enterprise security certification, so AI rollouts and cloud architecture hold up under legal and audit review",
  },
  {
    stat: "750,000",
    detail:
      "monthly Claude prompts checked against AI usage policy at 95.8% accuracy by an Azure service I wrote and cut by 96%, from $322 to $13 a month",
  },
  {
    stat: "$207k",
    detail:
      "in consultant fees avoided by running an enterprise data migration in-house with AI-built tooling",
  },
  {
    stat: "40 apps",
    detail:
      "governed by automated RBAC and full identity lifecycle workflows in Okta and Entra ID, enforcing least-privilege access on day one and instant revocation on exit",
  },
] as const
