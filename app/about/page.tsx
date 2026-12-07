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
    "Ten years in enterprise IT, security, and applied AI. How Jimmy Blain runs IT and builds systems at The Rockefeller Foundation.",
  alternates: { canonical: "/about", types: rssAlternate() },
}

const inlineLinkClass =
  "text-link underline decoration-link/40 underline-offset-4 transition-colors duration-150 hover:text-link-hover"

const rockefellerBeats: { title: string; body: ReactNode }[] = [
  {
    title: "Fixing the operational base",
    body: "When I started, support ran across disconnected ticket queues and access changes were manual. Staff bought their own software when formal requests took too long. I moved support onto one Salesforce platform, which captured incidents that had gone unreported and gave leadership a full view of team workload. I automated SSO, SCIM, and joiner, mover, and leaver provisioning across about 40 apps in Okta and Entra ID for roughly 300 global staff, temps, and consultants. With peer departments, I set a procurement policy that cleared out duplicate software while keeping staff supplied with approved tools. I later led the IT workstreams to move our grantmaking platform to Salesforce and our ERP to Oracle NetSuite, while right-sizing cloud resources and renegotiating bloated vendor contracts to cut yearly IT spend.",
  },
  {
    title: "Security, audit, and data governance",
    body: "I founded the Foundation's data-governance program as its technical implementer. I rolled out Microsoft Purview classification and sensitivity labels tied to retention policies so records are disposed of on schedule. I adopted the NIST Cybersecurity Framework as our IT control baseline and resolved every IT finding from our annual financial-statement audit within three months. Recurring access reviews now keep separation-of-duties gaps and permission sprawl from returning. When an executive account was phished, an impossible-travel trigger I set up for high-risk users cut access at the suspicious login, giving the team time to confirm the incident, revoke sessions, and reset the account.",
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
        . I set the risk-based access model for every AI integration based on data sensitivity and
        blast radius. Read access stays open for non-confidential data, write actions require human
        approval, and deletions or changes to systems of record are blocked. To drive adoption, I
        built one automated provisioning path for licenses, usage limits, the desktop app, and
        Office add-ins, then co-designed and taught the all-staff training that brought US staff to
        91% weekly active use. Alongside the rollout, I built a monthly AI council with our COO and
        Chief People Officer and a group of 20 departmental AI Ambassadors who build fluency on
        their teams and bring enterprise use cases back to the council.
      </>
    ),
  },
  {
    title: "Building instead of outsourcing",
    body: "When we needed policy controls on AI usage, I wrote an Azure compliance service that evaluates every Claude prompt against our AI Usage Policy and blocks violations at 95.8% accuracy. I later re-architected the classifier to cut its monthly cost by 96%, from $322 to $13, with no loss in accuracy. When we moved off Box to OneDrive and SharePoint, I ran the migration in-house using AI-built migration tools and monitoring agents. Doing the work ourselves saved an estimated $207k in consultant fees and eliminated duplicate software spend. I have also built internal tools and agent workflows on top of our systems, so our IT team can query and manage our infrastructure in plain English.",
  },
  {
    title: "Repeatable IT for RF Catalytic Capital",
    body: "I built IT for RF Catalytic Capital, our public charity, from nothing, with identity, device, and data controls in place from day one. Initiatives launch under the charity and later spin off as independent organizations. We reused that same model to spin off four entities, including a $500M investment with about 30 staff across multiple continents, without rebuilding the infrastructure each time.",
  },
]

const earlierChapters = [
  {
    company: "Ventucom",
    role: "Systems Engineer",
    period: "2016 to 2020",
    story:
      "At Ventucom, a managed service provider, I managed policies and software deployment across more than 1,000 Windows and macOS devices with Intune and JAMF. I rolled out MFA and Conditional Access across client tenants to block legacy authentication and require compliant devices for admin roles, and I set up DKIM and DMARC records to reduce email spoofing. Clicking through the same setup steps for every new client got old fast. I wrote PowerShell scripts to run bulk user provisioning, license assignment, and mailbox permissions from a single CSV. My habit of automating repetitive work started here.",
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
      "AI and data governance",
      "NIST CSF and audit controls",
      "Vendor and procurement policy",
    ],
  },
  {
    title: "Cloud and platforms",
    items: [
      "Azure, AZ-104",
      "Okta and Entra ID",
      "Intune, JAMF, and Microsoft Purview",
      "Salesforce and Oracle NetSuite",
    ],
  },
  {
    title: "Applied AI and engineering",
    items: [
      "Claude Agent SDK and MCP",
      "Python and PowerShell",
      "Agentic workflows",
      "Security architecture",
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
