# Laxitech copy audit — Phase 1 (read-only)

Scope: user-facing copy, metadata, alt text, comments and legal-page flags. No site copy was changed in Phase 1.

Method: read the current working tree, then checked factual claims against `data/laxitechSite.ts` (plans, storage, channels). Rows are ordered home, services, solutions, products, about, contact, insights, then shared and legal.

Verification notes:

- VPS plans are SSD on Starter and Business; NVMe appears only on Pro (`300 GB SSD / 150 GB NVMe`). Copy that says NVMe across the range is inaccurate.
- GXMail storage is shared across mailboxes in a workspace. Copy that says "dedicated storage" is inaccurate.
- GXNotify is one notification API. Copy that calls it a "suite" overstates the product.
- The email-authentication article says authentication does not guarantee inbox delivery. A meta description that says "guarantee inbox deliverability" contradicts the article.
- No emoji characters were found in `app`, `components`, `data` or `lib` (grep).
- `data/aboutPageData.ts`, `data/servicesPageData.ts`, `components/sections/pricing/PricingSection.tsx`, `data/templatesData.ts`, `data/worksData.ts`, `data/projectsData.ts` and `data/blogsData.ts` have no imports from `app` or `components` (grep). Their copy is not rendered. They are listed separately at the end.
- Legal pages are flagged only. No rewrite is proposed.
- Claims marked "not verified" below need your confirmation before any rewrite.

## Home

| ID | File | Current text | Problem | Proposed text | Priority |
|---|---|---|---|---|---|
| H1 | `data/heroExperience.ts` (`HERO_COPY.description`) | `Custom software, intelligent automation and cloud infrastructure. Built around your business, from the first conversation to the next chapter.` | The second sentence is figurative filler; "next chapter" is a cliché; two fragments after a full stop. | `Custom software, intelligent automation and cloud infrastructure, built around how your business works.` | High |
| H2 | `app/page.tsx:71` | `Good engineering starts with proven foundations.` | Vague, unsubjected claim. It labels a grid of technology logos. | `Platforms we build with.` | High |
| H3 | `app/page.tsx:83` | `Engineering insights.` + `Practical guidance.` | Slogan fragment pair. The description already says "Guidance...". | `Engineering insights.` | Medium |
| H4 | `components/sections/hero/HeroServiceDemo.tsx:10` | `Built around your business.` / `Make room for better work.` / `A foundation for what's next.` | Slogan fragments; "Make room for better work" and "what's next" are vague. | `Software built around your business.` / `Automate repetitive work.` / `Infrastructure that fits the workload.` | High |
| H5 | `components/site/ServicesShowcase.tsx:20` | `One team.` + `Every layer.` | Slogan fragment pair. | `One team across every layer.` | Medium |
| H6 | `components/sections/proof/ImpactScrollStage.tsx:23` | `From idea.` + `To everyday.` and `A connected engineering practice, through every chapter of your business. Discover our tailored engineering solutions.` | Slogan fragments; "every chapter" is a cliché; "Discover" and "tailored" are filler. | `From idea to everyday operation.` and `A connected engineering practice, from the first build to ongoing operations. See our <Link>engineering solutions</Link>.` | High |
| H7 | `components/site/DeliveryProcess.tsx:13` | `Good work.` + `Clear progress.` | Slogan fragment pair. | `How we work.` | Medium |
| H8 | `components/site/Faq.tsx:8` | `A few good questions.` | Cutesy, vague heading. | `Common questions.` | Low |
| H9 | `components/sections/hero/MacBookStage.tsx:155` | `See the possibilities.` and `Explore the engineering behind your next project.` | Generic marketing line; "next project" is vague. | `Interactive preview.` and `See how each service is built.` | High |
| H10 | `app/not-found.tsx:9` | `A wrong turn.` + `A fresh start.` and `We couldn't find that page. Head home or explore the engineering services that brought you here.` | Slogan pair; "that brought you here" is odd; "explore" is vague. | `Page not found.` and `We couldn't find that page. Go home or view our engineering services.` | Low |
| H11 | `components/site/ProductPreviews.tsx:135,141,162` | `Room to grow.` + `Clear pricing.` / `A plan for every workspace.` / `Start small.` + `Scale when you need to.` | Pricing headings are slogan fragments rather than what the section contains. | `VPS plans and pricing.` / `GXMail plans and pricing.` / `GXNotify plans and pricing.` | Medium |
| H12 | `app/page.tsx:99` and `app/insights/page.tsx:40` | `Read guide` / `Read the guide` | Same link has two labels. | `Read the guide` in both places. | Low |

## Services

| ID | File | Current text | Problem | Proposed text | Priority |
|---|---|---|---|---|---|
| S1 | `app/services/page.tsx:28` | `Engineering services built around ambition.` | "Ambition" is vague and inflated; the page lists six concrete disciplines. | `Engineering services across six disciplines.` (`['Engineering', 'services across', 'six disciplines.']`) | High |
| S2 | `data/laxitechSite.ts:79,122,157,200,235` | `Cloud without the complexity.` / `A stronger foundation.` / `Ship with confidence.` / `Less repetition. More possibility.` / `Protection at every layer.` | Service headlines are marketing promises or fragments rather than the service being offered. | `Cloud architecture that fits.` / `Infrastructure you can operate.` / `Release with a repeatable process.` / `Less repetition. Clearer workflows.` / `Security built into the design.` | High |
| S3 | `data/laxitechSite.ts:46` | `Web platforms, mobile experiences and desktop applications built around the way your business works.` | "Mobile experiences" is marketing; the service is applications. | `Web platforms, mobile applications and desktop software built around the way your business works.` | Medium |
| S4 | `data/laxitechSite.ts:80-81` | `Thoughtful cloud architecture, careful migrations and infrastructure that fits your workload.` | "Thoughtful" and "careful" are filler adjectives. | `Cloud architecture, migrations and infrastructure sized to your workload.` | Medium |
| S5 | `data/laxitechSite.ts:202` | `Connected workflows and focused AI tools that help your team get useful work done.` | "Focused" and "useful work" are vague. | `Connected workflows and AI tools built around specific tasks in your business.` | Medium |
| S6 | `app/services/[slug]/page.tsx:23,35` | `Cloud Architecture & Zero-Downtime Migration` / `AI & Intelligent Workflow Automation Systems` | "Zero-downtime" is an unverified guarantee; "Intelligent" and "Systems" add no information. | `Cloud Architecture & Migration` / `AI & Workflow Automation` | High |
| S7 | `app/services/[slug]/page.tsx:20-40` | Six service meta descriptions: "High-performance... exact operational workflows..."; "Strategic... resilient multi-cloud... verified disaster recovery"; "Dependable enterprise... maintain continuity"; "Streamline..."; "Transform manual operational overhead... built for efficiency"; "business-critical... defense-in-depth... rigorous..." | Inflated adjectives, banned words ("Streamline"), and unverified claims ("verified disaster recovery", "defense-in-depth", "rigorous"). | `Web applications, mobile platforms and desktop systems built around the way your business works.` / `Cloud design, workload assessment and migrations across AWS, Azure and Google Cloud, with recovery planning.` / `IT infrastructure, virtualization, network design and server administration for everyday operations.` / `Automated CI/CD pipelines, infrastructure as code, container orchestration and continuous testing for software delivery.` / `Workflow automation, custom AI integrations and data pipelines for repetitive operational work.` / `Access control, encryption and application hardening for the systems that hold your data.` | High |
| S8 | `app/services/[slug]/page.tsx:92` | `What we can build together.` | Vague collective phrasing for a list of deliverables. | `What this service includes.` | Medium |
| S9 | `app/services/[slug]/page.tsx:112-114` | `Related engineering disciplines.` / `Explore complementary capabilities across our practice.` / `All services` | Jargon description; "All services" is not a verb. | Keep the heading; description `Other services your team may need.`; action `View all services`. | Medium |
| S10 | `app/services/[slug]/page.tsx:131` | `A clear next step.` | Vague closing heading. | `Scope this service.` | Medium |

## Solutions

| ID | File | Current text | Problem | Proposed text | Priority |
|---|---|---|---|---|---|
| SO1 | `app/solutions/page.tsx:11` | `Tailored engineering solutions from Laxitech to launch new digital products, modernize legacy business systems, and scale infrastructure sustainably.` | "Tailored" and "sustainably" are filler; generic triple. | `Engineering support to launch a new product, modernize an existing system or extend your team's capacity.` | High |
| SO2 | `app/solutions/page.tsx:25` | `Engineering solutions for your kind of work.` | "Your kind of work" is vague. | `Engineering support for each stage.` (`['Engineering support', 'for each stage.']`) | Medium |
| SO3 | `app/solutions/page.tsx:26` | `A new idea, an existing platform or a team that needs another pair of experienced hands. Start where you are.` | Idiom plus a cliché close. | `A new idea, an existing platform or a team that needs more engineering capacity. Start with the track that matches your situation.` | Medium |
| SO4 | `app/solutions/page.tsx:63` | `A partnership that fits.` | Vague. The section lists three engagement types. | `Ways to work together.` | Medium |

## Products

| ID | File | Current text | Problem | Proposed text | Priority |
|---|---|---|---|---|---|
| P1 | `app/products/page.tsx:24` | `Cloud products.` + `Made by us.` + `Built for you.` | Reflex triple; "Built for you" is unsubjected. | `Three products. Built and supported by our team.` (`['Three products.', 'Built and supported', 'by our team.']`) | High |
| P2 | `components/site/ProductPreviews.tsx:61` | `A local home.` + `A bigger future.` | Slogan pair; metaphor instead of product. | `Pakistan-hosted VPS hosting.` (`<>Pakistan-hosted<br />VPS hosting.</>`) | High |
| P3 | `components/site/ProductPreviews.tsx:62` | `Pakistan-hosted NVMe servers with practical resource tiers and predictable PKR billing. Start small, then choose the capacity your workload needs.` | Factual error: plans are SSD; NVMe only on Pro. "Predictable" is filler. | `Pakistan-hosted VPS with SSD storage, clear resource tiers and monthly PKR billing. Choose the capacity your workload needs.` | High |
| P4 | `components/site/ProductPreviews.tsx:70,78` | `Your business.` + `Your email.` / `Every notification.` + `One simple API.` | Product-card titles are slogan pairs and duplicate the product-page H1s. | `Business email on your domain.` / `Email, SMS and push in one API.` | Medium |
| P5 | `components/site/ProductPreviews.tsx:90-91` | `Our engineering.` + `Your everyday tools.` and `Purpose-built products, backed by the team that builds your systems.` | Slogan pair; "Purpose-built" is filler. | `Products built by our engineering team.` and `Built and supported by the same team that builds your systems.` | Medium |
| P6 | `app/products/vps/page.tsx:11` | `High-Performance Pakistan VPS Hosting` | "High-Performance" is a vague adjective; the title could carry the price instead. | `Pakistan VPS Hosting from PKR 2,500/mo` | Medium |
| P7 | `app/products/vps/page.tsx:35` | `Your next` + `deployment.` | Slogan fragment; the page is VPS hosting in Pakistan. | `VPS hosting in Pakistan.` (`['VPS hosting', 'in Pakistan.']`) | High |
| P8 | `app/products/vps/page.tsx:25,27` | `Fast storage at the foundation.` / `Support behind the service.` | Awkward metaphor; vague support heading. | `Fast local storage.` / `Managed options.` | Medium |
| P9 | `app/products/vps/page.tsx:86` | `Let's find the right fit.` | Vague close. | `Scope your VPS.` | Medium |
| P10 | `app/products/gxmail/page.tsx:41` | `Your business.` + `Your email.` | Slogan pair. | `Business email on your own domain.` (`['Business email', 'on your own domain.']`) | High |
| P11 | `app/products/gxmail/page.tsx:42` | `Meet GXMail. Custom-domain email with three clear plans for your domains, mailboxes, shared storage and application sending.` | Personification plus a long warm-up. | `GXMail is custom-domain email with three plans for domains, mailboxes, shared storage and application sending.` | Medium |
| P12 | `app/products/gxmail/page.tsx:66` | `Your email.` + `Under your control.` | Slogan pair. | `Email that runs on your domain.` | Medium |
| P13 | `app/products/gxmail/page.tsx:90-91` | `A clearer inbox starts here.` / `Your next conversation starts here.` | Vague marketing headings. | `GXMail questions.` / `Move your email to GXMail.` | Medium |
| P14 | `app/products/gxmail/page.tsx:12` | `Professional custom domain business email with dedicated storage, strict SPF/DKIM/DMARC deliverability, modern webmail, and centralized administration.` | "Dedicated storage" contradicts shared storage; "strict... deliverability" overclaims. | `Custom-domain business email with shared mailbox storage, SPF/DKIM/DMARC authentication, webmail and central administration.` | High |
| P15 | `app/products/gxnotify/page.tsx:57` | `Every notification.` + `One simple API.` | Slogan pair. | `Email, SMS and push in one API.` (`['Email, SMS and push', 'in one API.']`) | High |
| P16 | `app/products/gxnotify/page.tsx:36,41` | `Reuse the work.` / `Follow every attempt.` | Vague feature headings. | `Reuse templates and subscribers.` / `Trace every delivery attempt.` | Medium |
| P17 | `app/products/gxnotify/page.tsx:85` | `Keep delivery logic.` + `Out of your application.` | A sentence broken into two fragments. | `Keep delivery logic out of your application.` | Medium |
| P18 | `app/products/gxnotify/page.tsx:109-110` | `Build notifications on clearer foundations.` / `Need help planning your notification flow?` | Vague metaphor; rhetorical question. | `GXNotify questions.` / `Plan your notification flow.` | Medium |
| P19 | `app/products/gxnotify/page.tsx:11` | `GXNotify Multi-Channel Notification API Suite` | "Suite" overstates one API. | `GXNotify Email, SMS & Push Notification API` | High |
| P20 | `app/products/gxnotify/page.tsx:12` | `Unified developer API for automated Email, SMS, and FCM Push notifications with rich templating, delivery analytics, retries, and transparent pricing.` | "Unified", "rich" and "transparent" are marketing; "delivery analytics" overstates the documented delivery history. | `Developer API for transactional email, SMS and FCM push notifications, with templates, delivery history, retries and monthly PKR pricing.` | High |

## About

| ID | File | Current text | Problem | Proposed text | Priority |
|---|---|---|---|---|---|
| A1 | `app/about/page.tsx:39` | `The way we work` + `is part of the work.` | Clever but vague; the section lists three values. | `What we value.` | Medium |
| A2 | `app/about/page.tsx:44` | `Ownership that lasts.` / `Build maintainable systems and a useful handover, so your next chapter is not tied to a black box.` | "Next chapter" and "black box" are clichés/idioms. | Keep the title; replace the description with `Build maintainable systems and a useful handover, so your team can keep working on them.` | Medium |

## Contact

| ID | File | Current text | Problem | Proposed text | Priority |
|---|---|---|---|---|---|
| C1 | `app/contact/page.tsx:29` | `Contact Laxitech.` + `Let's build` + `what's next.` | "What's next" is a cliché. | `Contact Laxitech. Start a project.` (`['Contact Laxitech.', 'Start a project.']`) | High |
| C2 | `app/contact/page.tsx:37` | `Tell us where you are and where you want to go. We'll help you work through the next step.` | Figurative and vague. | `Tell us what you're working on and what you need. We'll help you work out the next step.` | Medium |

## Insights

| ID | File | Current text | Problem | Proposed text | Priority |
|---|---|---|---|---|---|
| I1 | `app/insights/page.tsx:25` | `Engineering` + `insights.` + `Practical answers.` | Slogan fragment pair. | `Engineering insights.` (`['Engineering', 'insights.']`) | Medium |
| I2 | `app/insights/[slug]/page.tsx:14-24` | `A comprehensive engineering guide on sizing CPU, RAM, NVMe storage, and network bandwidth to select the ideal virtual server for your web applications.` / `Essential engineering roadmap for executing a smooth cloud migration...` / `Learn how to... guarantee inbox deliverability...` / titles including "Enterprise" | "Comprehensive", "ideal", "Essential" and "smooth" are filler; the article does not mention NVMe; "guarantee inbox deliverability" contradicts the article; "Enterprise" is not supported. | `A guide to sizing CPU, RAM, storage and bandwidth before you choose a server.` / `A practical plan for a cloud migration: dependency mapping, recovery and validation, and a rollback path.` / `What SPF, DKIM and DMARC do for a business domain, and how to configure them.` / title `A Step-by-Step Cloud Migration Plan`. | High |
| I3 | `app/insights/[slug]/page.tsx:78,100-102` | `Related discipline` / `Explore related engineering capability` / `Learn more about how our team approaches {service} in production environments:` | Internal jargon; "Explore" and "Learn more" are filler. | `Related service` / `Read more about {service}.` | Medium |
| I4 | `app/insights/[slug]/page.tsx:117` | `Put the thinking into practice.` | Slogan. | `Talk through your project.` | Medium |

## Shared labels, comments and metadata

| ID | File | Current text | Problem | Proposed text | Priority |
|---|---|---|---|---|---|
| X1 | `components/site/Primitives.tsx:50` | PageClose default title `Let's make it happen.` | Cliché used across services, solutions and insights. | `Start a project.` | Medium |
| X2 | `components/layout/Footer.tsx:26` | Footer link label `Cloud hosting` for `/products/vps` | Inconsistent with the page and schema, which call it VPS hosting. Needs your confirmation. | `VPS hosting` | Medium |
| X3 | `components/layout/Navbar.tsx:67-160` | JSX comments such as `{/* ─── Fixed Header Shell with Scroll Transitions ─── */}`, `{/* Inner Navigation Bar */}`, `{/* Brand Emblem Logo */}`, `{/* Desktop Center Navigation Links */}`, `{/* Right Action Cluster */}`, `{/* Theme Switch Toggle */}`, `{/* CTA Button with Split-Character Roll */}`, `{/* Mobile Hamburger Button */}`, `{/* ─── Mobile Fullscreen Menu Drawer ─── */}` | Comments restate the code; heavy box-drawing characters. | Remove them, or keep only a note explaining a non-obvious decision (for example why the theme toggle uses `role="switch"`). | High |
| X4 | `app/opengraph-image.tsx:8` | `From the first idea to your next chapter.` | "Next chapter" is a cliché on the social card. | `From the first idea to ongoing operations.` | Medium |
| X5 | Button/link labels across the site | `All engineering services`, `All insights`, `All services`, `Cloud portal`, `Explore services`, `Explore our services`, `Explore this service`, `Explore the service`, `Explore service`, `Explore software engineering`, `Explore intelligent automation`, `Explore infrastructure`, `Explore cloud hosting`, `Discover GXMail`, `Discover GXNotify`, `Meet the engineering practice`, `Explore related engineering capability`, `Explore products:`, `Explore all engineering disciplines:`, `Explore Laxitech services` (aria-label) | Several labels are nouns or vague verbs; they do not describe what happens next. | `View all engineering services`, `View all insights`, `View all services`, `Open cloud portal`, `View engineering services`, `View engineering services`, `View service details`, `View service details`, `View service details`, `View software engineering`, `View AI and automation`, `View infrastructure services`, `Compare VPS plans`, `View GXMail plans`, `View GXNotify plans`, `View engineering services`, `Related service`, `Products:`, `Engineering disciplines:`, `Laxitech services` | High |
| X6 | `app/manifest.ts:6` | `Custom software, intelligent automation and dependable infrastructure.` | "Dependable" is filler. | `Custom software, automation and cloud infrastructure.` | Low |

## Legal pages — flag only

No rewrite proposed. These need your or legal review.

| ID | File | Current text | Problem | Proposed text | Priority |
|---|---|---|---|---|---|
| L1 | `app/privacy-policy/page.tsx:6` | `Learn how Laxitech collects, handles, and protects your personal and project information across our software platforms, cloud hosting, and web services.` | "Protects" is an absolute claim; "Learn how" is filler. | None (legal, flag only) | Review |
| L2 | `app/terms-and-conditions/page.tsx:6` | `Review the terms and conditions governing engineering engagements, software deliverables, hosting agreements, and technical support provided by Laxitech.` | Long and generic; "governing" is heavy. | None (legal, flag only) | Review |
| L3 | `app/refund-policy/page.tsx:6` | `Clear guidelines and transparent policies on subscription billing, refund eligibility, payment handling, and service cancellations for Laxitech products.` | "Clear" and "transparent" are self-praise; "guidelines/policies" is generic. | None (legal, flag only) | Review |
| L4 | `app/terms-and-conditions/page.tsx:20` | `A clear scope and a shared agreement are the foundation of a good engagement.` | Slogan introduction. | None (legal, flag only) | Review |

## Visual suggestions — separate from copy, no restyle proposed

- Most sections carry a decorative atmosphere (`aurora`, `mesh`, `beams`, `rays`, `silk`, `threads`). Reducing these would make the site feel quieter and more engineered. This is a visual-direction decision, not a copy fix.
- The WebGL backgrounds (`BeamsBackground`, `LightPillar`, `mosaic-shader-background`) and glass/transparency treatments add GPU and JavaScript cost. A separate measured performance pass should decide whether they stay.
- No emoji icons were found in `app`, `components`, `data` or `lib`. Icons are Lucide or SVG. (Verified by grep.)
- Bold text is used for prices and plan facts in the files reviewed. No random bold was found, but this was a spot check rather than an exhaustive audit.
- Several headings are broken across two or three lines for style. Check orphan and balance behaviour at 390, 900, 1024 and 1280 px when the proposed shorter headings land.

## Vague lines that need your input

1. `Cloud Architecture & Zero-Downtime Migration` — is zero-downtime a capability you can guarantee, or should the title drop it? Proposed drop.
2. `verified disaster recovery` in the cloud-architecture meta description — what verification exists? Proposed remove "verified".
3. `data/aboutPageData.ts` (not rendered) contains `99.99%` Cloud SLA, `ISO 27001` / `SOC 2 Type II`, `< 5ms` local latency and `150+` projects. None of these are verified in the working tree and none are displayed. Keep, substantiate, or delete?
4. Footer label `Cloud hosting` for `/products/vps` — confirm `VPS hosting`.
5. Legal metadata descriptions — legal review needed. No rewrite will be applied in Phase 2 without approval.
6. Unused files that contain slop or stale facts:
   - `data/servicesPageData.ts`: `Enterprise custom software engineering, resilient multi-cloud architecture, and rock-solid IT infrastructure built for high-throughput demands.`
   - `components/sections/pricing/PricingSection.tsx`: old VPS labels and prices (for example `VPS Starter — Pakistan Local Cloud`).
   - `data/templatesData.ts`, `data/worksData.ts`, `data/projectsData.ts`, `data/blogsData.ts`: unused by `app` or `components`.
   Can these be deleted, or are they intended for future pages?
7. Home H1 `Your business. Better engineered.` was deferred earlier. Keep it, or add it to Phase 2?

## Phase 2 proposal

Apply only the rows you approve, then run:

- `pnpm typecheck`
- `pnpm lint`
- `pnpm build`

Then list changed files and any lines still flagged. No SearchAction markup or sitelink guarantee is part of this work.

## Phase 2 result

All 60 copy rows were approved and applied. Verification:

- `pnpm typecheck` — pass
- `pnpm lint` — pass
- `pnpm test` — 38 pass
- `pnpm build` — every route compiled and rendered; the command still exits 1 on the Next.js security advisory, not on application code

Rows applied, by page: home (H1-H12), services (S1-S10), solutions (SO1-SO4), products (P1-P20), about (A1-A2), contact (C1-C2), insights (I1-I4), shared (X1-X6).

Remaining flags, not changed because they were outside the approved rows:

- `app/about/page.tsx:36` — `ServiceDiagram` nodes still say `Your ambition` and `Your next chapter`.
- `components/site/ProductPreviews.tsx:97` — visible selector label `Explore Laxitech products`.
- `components/sections/proof/ImpactScrollStage.tsx:24` — visible selector label `Explore our engineering approach`.
- Legal metadata descriptions (L1-L4) are unchanged and still need legal review.
- Dead, unrendered files still contain slop or unverified claims: `components/sections/testimonials/TestimonialsSection.tsx` (VPS testimonial with NVMe, sub-5ms and "rock-solid"), `components/sections/hero/StudioEditor.tsx`, `data/studioBioSnippets.ts`, `components/sections/tech/TechStack.tsx`, `components/sections/works/WorksSection.tsx`, `components/sections/intro/IntroSection.tsx`, plus the unused data files listed above.
