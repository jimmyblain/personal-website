---
title: "Why IT Moves Slowly on AI"
date: "2026-12-07"
summary: "IT leaders aren't afraid of AI models. They're afraid of what agents will uncover in their own environments, and missing how those same tools can help clean things up."
tags: [AI, IT, MCP]
---

Tell me if you've heard this one before: a company announces big plans to adopt AI, pushes employees to put it into their workflows, and then hands them a heavily locked-down tool that can't touch any real systems or data. The average employee tries it a few times, gets garbage back, and walks away convinced AI is overhyped, while the tech industry blames corporate IT for dragging its feet.

As an IT director, that reputation always pains me, because it's sadly true. I've had a lot of conversations with peers at other organizations over the last year, and I'm consistently shocked by how far ahead we are. Whenever I talk about the systems we've connected to AI, the reaction is almost always surprise that we're comfortable letting agents anywhere near that much of our environment.

People outside IT tend to assume that hesitation comes from fear of the models themselves. From what I've seen, **the models are not what scare IT leaders. It's the current state of their environment.**

## Nothing is obscure to an agent

When peers push back on giving AI real access to their systems, the worry they voice most often is that they won't be able to control what it does. Dig into that a little, though, and it usually comes down to a lack of clarity about their own environment and how permissions actually work inside it. If you don't have a solid handle on how permissions are scoped for your users, you don't even know what guardrails are possible to put on an agent.

For years, organizations swept technical debt and permission sprawl under the rug and accepted it under the guise of security-through-obscurity. Wide-open SharePoint sites, messy file shares, and SaaS tools with role-based access that grew in ten different directions all got a pass, mostly because humans rarely go poking around in corners they don't need. Nobody is digging through nested folders or running complex queries on a random Tuesday just to see what they happen to have access to.

Agents don't behave like that. Nothing is obscure to an agent, and they will check under every rock your permissions allow them to reach. Legacy orgs know those rocks are there, and they are afraid of the level of work it will take to clean up what's underneath. So it feels safer to ship a weakened version of AI that can't really do anything than to confront years of deferred cleanup.

## Fixing what you uncover

We ran into a version of this ourselves when the Salesforce MCP first dropped. We had executive-level debates over whether to turn it on because it suddenly made data from an imperfect past migration easy to uncover.

The interesting thing was that the bad data wasn't a secret. People already knew some records had ported over badly, and it had just been easy to ignore because nobody had the time or the familiarity with Salesforce reporting to pull those gaps out en masse. Once an agent made reporting effortless, we couldn't pretend the problem wasn't there anymore.

In those conversations, I could understand the hesitation, especially from the non-technical folks in the room. The migration was already done, there was no way to just re-run it, and the assumption was that uncovering the mess meant signing people up for a painful manual cleanup with no real path to fix it. What I had to do was shift the perspective. We didn't have to fix anything by hand. We could manipulate the data at scale and deterministically through code, and we could use the AI agents themselves to help build the corrective process and check the output against our own rubric. Turning on the MCP ended up being an opportunity to finally fix those data issues programmatically and en masse.

We've seen the same thing play out inside our own IT environment. Giving agents access to our tools helped us find cloud resources that were still running long after we needed them, quietly costing us hundreds of dollars a month. Right now, I'm using it to track down orphaned accounts, especially third-party accounts, cross-reference them against active records in our contract management system, and make sure we close out anything that isn't tied to an open contract. Those two systems don't naturally talk to each other, so doing that audit manually would have been a nightmare. With an agent bridging the gap, we can actually stay on top of it.

## One admin agent

Fear of what's hiding in the environment isn't the only thing holding IT back. There is also the habit of trying to keep everything consolidated inside one vendor portal, which usually pushes organizations toward weaker AI tools simply because they are bundled into a suite they already manage.

The crazy thing is that frontier tools help solve both problems. Better intelligence helps you find the permission and data gaps you've been putting off and plan a real fix. And on the consolidation side, one admin portal isn't better than one admin agent.

I've been thinking a lot about moving away from the traditional single pane of glass dashboard and toward an IT admin agent with properly scoped access, read-only to start, to the admin APIs across the software stack we use. Instead of hopping between half a dozen consoles to stitch an answer together, you can literally talk to your tenant, asking natural language questions about any part of your infrastructure and getting up-to-date, intelligent answers that go well beyond what a static dashboard can show. Dashboards still have their place for at-a-glance health, so you can see when something is broken, but layering an agent over your admin tools lets you turn those insights into action fast.

## Member of technical staff

I see a lot of IT bashing from the software and Silicon Valley side of the industry, and honestly, I get it. IT can be a real roadblock, and handing people watered-down tools while expecting them to become AI-native is frustrating for everyone involved.

Still, the feud between IT, InfoSec, and software sucks, mostly because I think these disciplines are going to keep merging into one, far beyond even the DevSecOps revolution. Right now, "member of technical staff" is a title that mostly belongs to software engineers. I think we're heading toward a future where the entire technology side of an organization sits in a single department and shares a single title, because everyone is dipping into each other's work. IT teams are writing deterministic scripts and wiring up agent harnesses, while software teams have to care about identity, permissions, and how the tenant is put together.

To my fellow IT leaders, I'd push you to get comfortable with these tools instead of hiding behind locked-down defaults. Take the time to really understand how permissions work in your systems, start with scoped access, and let frontier agents help you clean house rather than waiting for the day your environment is already spotless. These tools won't just help the rest of your org move faster. They will accelerate your own team's work too.
