import Link from "next/link"
import { EmptyPosts } from "@/components/empty-posts"
import { PostRow } from "@/components/post-row"
import { Shell } from "@/components/shell"
import { Portrait } from "@/components/sprite"
import { Window } from "@/components/window"
import { getAllPosts } from "@/lib/posts"
import { achievements } from "@/lib/site"

const status = [
  { label: "Class", value: "IT Director and Systems Architect" },
  { label: "Guild", value: "The Rockefeller Foundation" },
  { label: "Experience", value: "Ten years in enterprise IT" },
]

const quests = [
  {
    title: "AI adoption that stalls after rollout",
    body: "Buying AI licenses is easy, but most teams stop opening the tool after a few weeks. I set up automated provisioning, connect AI to the tools your staff already open every day, and design training so people use it every week.",
  },
  {
    title: "AI governance and policy guardrails",
    body: "Leadership wants AI productivity, while legal and security worry about where sensitive data goes. I set up executive governance councils and departmental ambassador programs so policies match how teams work. When policy needs technical enforcement, I build compliance checks that run at low cloud cost.",
  },
  {
    title: "Vendor lock-in and bloated IT spend",
    body: "Software vendors charge extra to reach your own data, and renewals grow every year while unused tools sit idle. I audit software and cloud spend and set procurement rules around SSO and MCP. You cut recurring costs while keeping your data open to whatever agent you choose.",
  },
  {
    title: "Migrations and automation without consultants",
    body: "Platform moves and repetitive admin work often turn into six-figure consulting projects. I automate identity and provisioning across Okta and Entra ID, and I build internal scripts and agent workflows to run migrations in-house. Your team saves on outside fees and keeps full control of the systems afterward.",
  },
]

export default function HomePage() {
  const recent = getAllPosts().slice(0, 3)

  return (
    <Shell
      aside={
        <Window title="Location" className="hidden p-6 md:block">
          <p className="px-label">New York City metro area</p>
        </Window>
      }
    >
      <Window title="Status">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7 md:flex-col md:items-start lg:flex-row lg:items-center">
          <Portrait />
          <div className="min-w-0">
            <h1 className="font-pixel text-[2.6rem] leading-none md:text-[3rem] lg:text-[3.75rem]">
              Jimmy Blain
            </h1>
            <dl className="mt-3.5 grid grid-cols-[auto_1fr] gap-x-5 gap-y-1.5">
              {status.map(({ label, value }) => (
                <div key={label} className="contents">
                  <dt className="px-label pt-1 text-primary">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Window>

      <Window title="Message">
        <h2 className="max-w-[34ch] text-balance font-pixel text-[1.9rem] leading-[1.1] md:text-[2.4rem]">
          Adopt AI and modernize IT without <span className="whitespace-nowrap">six-figure</span>{" "}
          consulting bills.
        </h2>
        <div className="mt-3 max-w-[64ch] space-y-3 leading-relaxed text-muted-foreground">
          <p>
            Non-tech organizations and mid-size teams get stuck between two bad options. Vendors
            sell tools nobody logs into, and consultants pitch custom builds your team cannot
            maintain.
          </p>
          <p>
            I help organizations adopt AI and modernize core IT systems. I advise leadership on
            governance and vendor strategy, and I build the automation and policy guardrails myself.
            I still run enterprise IT every day, so the advice comes from systems in production.
          </p>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link href="/contact" className="btn-cmd">
            Get in touch
          </Link>
          <Link
            href="/about"
            className="flex min-h-11 items-center text-link underline decoration-link/40 underline-offset-4 transition-colors duration-150 hover:text-link-hover"
          >
            About and resume
          </Link>
        </div>
      </Window>

      <Window title="Quests · how I help" aria-labelledby="how-i-help">
        <h2 id="how-i-help" className="sr-only">
          How I help
        </h2>
        <div className="grid gap-x-7 gap-y-6 sm:grid-cols-2">
          {quests.map((quest) => (
            <div key={quest.title}>
              <h3 className="flex items-start gap-2.5 text-lg font-semibold leading-snug">
                <span aria-hidden className="mt-[0.45em] size-2 shrink-0 bg-primary" />
                <span>{quest.title}</span>
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{quest.body}</p>
            </div>
          ))}
        </div>
      </Window>

      <Window title="Achievements" aria-labelledby="achievements">
        <h2 id="achievements" className="sr-only">
          Achievements
        </h2>
        <ul className="grid gap-6 sm:grid-cols-2">
          {achievements.map(({ stat, detail }) => (
            <li key={stat} className="text-[15px] leading-relaxed text-muted-foreground">
              <b className="mb-1 block font-pixel text-[2.1rem] font-normal leading-none text-primary md:text-[2.4rem]">
                {stat}
              </b>
              {detail}
            </li>
          ))}
        </ul>
      </Window>

      <Window title="Journal · recent writing" aria-labelledby="recent-writing">
        <div className="mb-3 flex items-baseline justify-between gap-4">
          <h2 id="recent-writing" className="sr-only">
            Recent writing
          </h2>
          <Link
            href="/blog"
            className="ml-auto flex min-h-9 items-center text-sm text-link transition-colors duration-150 hover:text-link-hover"
          >
            All posts →
          </Link>
        </div>
        <div className="flex flex-col gap-3">
          {recent.length === 0 ? (
            <EmptyPosts />
          ) : (
            recent.map((post) => <PostRow key={post.slug} post={post} showTags />)
          )}
        </div>
      </Window>
    </Shell>
  )
}
