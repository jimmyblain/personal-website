import type { Metadata } from "next"
import type { ReactNode } from "react"
import Link from "next/link"
import { Shell } from "@/components/shell"
import { Portrait } from "@/components/sprite"
import { Window } from "@/components/window"
import { rssAlternate, site } from "@/lib/site"

export const metadata: Metadata = {
  title: "About",
  description:
    "Ten years in enterprise IT, multi-client MSPs, and applied AI. How Jimmy Blain runs IT and builds systems at The Rockefeller Foundation.",
  alternates: { canonical: "/about", types: rssAlternate() },
}

const inlineLinkClass =
  "text-link underline decoration-link/40 underline-offset-4 transition-colors duration-150 hover:text-link-hover"

const rockefellerBeats: { title: string; body: ReactNode }[] = [
  {
    title: "Fixing the operational base",
    body: "When I started, support ran across disconnected ticket queues and access changes were manual. Staff bought their own software when formal requests took too long. I moved support onto one Salesforce platform, which captured incidents that had gone unreported and gave leadership a full view of team workload. I automated SSO and SCIM across about 40 apps in Okta and Entra ID, so new hires start with least-privilege access and departing staff lose access to every app when they leave. With peer departments, I set a procurement policy that cleared out duplicate software while keeping staff supplied with approved tools. I later led the IT workstreams to move our grantmaking platform to Salesforce and our ERP to Oracle NetSuite. Alongside those migrations, I right-sized our Azure and AWS resources and renegotiated bloated vendor contracts to cut yearly IT spend.",
  },
  {
    title: "Making AI adoption stick",
    body: (
      <>
        We first planned to build a custom internal AI system to connect our data. I pushed to drop
        that build because a non-tech organization would spend years maintaining it. We standardized
        on Claude Enterprise and open MCP connectors instead, and I now require{" "}
        <Link href="/blog/no-mcp-no-deal" className={inlineLinkClass}>
          MCP support for any new software we approve
        </Link>
        . I built one automated provisioning path for licenses, usage limits, the desktop app, and
        Office add-ins. I then co-designed and taught the all-staff training, and US staff reached
        91% weekly active use. To govern that usage, I built a monthly council with our COO and
        Chief People Officer that sets AI priorities and controls. Twenty departmental AI
        Ambassadors work with their own teams to build fluency and bring enterprise use cases back
        to the council.
      </>
    ),
  },
  {
    title: "Building instead of outsourcing",
    body: "When we needed policy controls on AI usage, I wrote an Azure compliance service that checks every Claude prompt against our AI Usage Policy and blocks violations. I later re-architected the classifier to cut its monthly cost from $322 to $13 with no loss in detection. When we moved off Box to OneDrive and SharePoint, I ran the migration in-house using AI-built migration tools and monitoring agents. Doing the work ourselves saved an estimated $207k in consultant fees and eliminated duplicate software spend. I have also built internal tools and agent workflows on top of our systems, so our IT team can query and manage our infrastructure in plain English.",
  },
  {
    title: "Repeatable IT for RF Catalytic Capital",
    body: "I also set and run the technology strategy for RF Catalytic Capital, our public charity. Initiatives there launch under the charity and later spin off as independent organizations. I built a repeatable IT model that scales with each project and detaches when it leaves, so the team does not rebuild the infrastructure every time.",
  },
]

const earlierChapters = [
  {
    company: "Ventucom",
    role: "Systems Support Engineer",
    period: "2016 to 2020",
    story:
      "At Ventucom, a managed service provider, I managed policies and software deployment across more than 1,000 Windows and macOS devices with Intune and JAMF. I audited unverified sending domains across client tenants and set up DKIM and DMARC records to reduce email spoofing. Clicking through the same setup steps for every new client got old fast. I wrote PowerShell scripts to run bulk user provisioning, license assignment, and mailbox permissions from a single CSV. My habit of automating repetitive work started here.",
  },
  {
    company: "Medgar Evers College, CUNY",
    role: "Technology Specialist",
    period: "2015 to 2016",
    story:
      "This was my first IT job, while I finished my Information Systems degree at Brooklyn College. I was the sole technical point of contact for the college's career office. Every technical problem landed on my desk, and I kept the office and its staff running through the academic year.",
  },
]

const skillGroups = [
  {
    title: "Leadership and governance",
    items: [
      "IT strategy and budgeting",
      "AI governance",
      "Vendor and procurement policy",
      "ITIL 4",
    ],
  },
  {
    title: "Cloud and platforms",
    items: [
      "Azure, AZ-104",
      "Okta and Entra ID",
      "Intune and JAMF",
      "Salesforce and Oracle NetSuite",
    ],
  },
  {
    title: "Applied AI and engineering",
    items: [
      "Claude Agent SDK and MCP",
      "Python and PowerShell",
      "Agentic workflows",
      "Security architecture, CISSP",
    ],
  },
]

const credentials = [
  { label: "Certifications", value: "CISSP, ITIL 4" },
  { label: "Education", value: "B.Sc. in Information Systems, Brooklyn College, CUNY" },
]

export default function AboutPage() {
  return (
    <Shell
      aside={
        // desktop only: on a phone this would push the page title down, so the same button is
        // repeated inside the Status window below
        <Window title="Resume" className="hidden p-6 md:block">
          <a href={site.resume} download className="btn-cmd">
            Download PDF ↓
          </a>
        </Window>
      }
    >
      <Window title="Status">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-7 md:flex-col lg:flex-row">
          <Portrait />
          <div className="min-w-0">
            <h1 className="font-pixel text-[2.6rem] leading-none md:text-[3rem] lg:text-[3.75rem]">
              The hands-on director
            </h1>
            <div className="mt-4 max-w-[64ch] space-y-4 leading-relaxed text-muted-foreground">
              <p>
                I have spent ten years in enterprise IT and multi-client MSP environments. Today I
                run IT at The Rockefeller Foundation, where I own the strategy and budget and still
                build the systems underneath.
              </p>
              <p>
                Most directors hand technical work to vendors or consultants. I stay in the build.
                Working inside the infrastructure shows me what breaks and where vendors overcharge.
                That keeps my decisions on spend and risk practical, and it is the part of the job I
                enjoy most.
              </p>
            </div>
            <a href={site.resume} download className="btn-cmd mt-5 md:hidden">
              Download PDF ↓
            </a>
          </div>
        </div>
      </Window>

      <Window title="Main quest · Since 2020" aria-labelledby="rockefeller">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h2 id="rockefeller" className="font-pixel text-[2rem] leading-[1.08] md:text-[2.4rem]">
            The Rockefeller Foundation
          </h2>
          <p className="px-label text-primary">Active · 2020 to present</p>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          Director, IT Operations and Services Management, 2024 to present. Previously IT Services
          Manager, 2020 to 2024.
        </p>
        <p className="mt-4 max-w-[68ch] leading-relaxed text-muted-foreground">
          I joined the Foundation in 2020 to lead global IT support and moved into the director role
          in 2024. Over six years, my team and I have replaced fragmented tools and vendor-heavy
          workflows with systems we own and operate ourselves.
        </p>

        <div className="mt-6">
          {rockefellerBeats.map((beat) => (
            <div
              key={beat.title}
              className="border-t-2 border-dashed border-border py-5 last:pb-0"
            >
              <h3 className="flex items-start gap-2.5 text-lg font-semibold leading-snug">
                <span aria-hidden className="mt-[0.45em] size-2 shrink-0 bg-primary" />
                <span>{beat.title}</span>
              </h3>
              <p className="mt-2 max-w-[68ch] leading-relaxed text-muted-foreground">{beat.body}</p>
            </div>
          ))}
        </div>
      </Window>

      <Window title="Earlier chapters" aria-labelledby="earlier-chapters">
        <h2 id="earlier-chapters" className="sr-only">
          Earlier chapters
        </h2>
        {earlierChapters.map((chapter) => (
          <div
            key={chapter.company}
            className="border-t-2 border-dashed border-border py-5 first-of-type:border-t-0 first-of-type:pt-1 last:pb-0"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-xl font-semibold leading-snug">{chapter.company}</h3>
              <p className="px-label text-muted-foreground">Complete · {chapter.period}</p>
            </div>
            <p className="px-label mt-1 text-muted-foreground">{chapter.role}</p>
            <p className="mt-2.5 max-w-[68ch] leading-relaxed text-muted-foreground">
              {chapter.story}
            </p>
          </div>
        ))}
      </Window>

      <Window title="Abilities · skills" aria-labelledby="skills">
        <h2 id="skills" className="sr-only">
          Skills and credentials
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="px-label text-primary">{group.title}</h3>
              <ul className="mt-3 space-y-2">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[15px] leading-snug">
                    <span aria-hidden className="mt-[0.45em] size-2 shrink-0 bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <dl className="mt-6 grid gap-y-2.5 border-t-2 border-dashed border-border pt-5 sm:grid-cols-[auto_1fr] sm:gap-x-6">
          {credentials.map(({ label, value }) => (
            <div key={label} className="contents">
              <dt className="px-label pt-0.5 text-muted-foreground">{label}</dt>
              <dd className="text-[15px] leading-relaxed">{value}</dd>
            </div>
          ))}
        </dl>
      </Window>
    </Shell>
  )
}
