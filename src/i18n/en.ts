// English UI strings for the custom pages. This is the source-of-truth shape:
// `UiDict = typeof en`, and every other locale (./zh.ts) must match it key-for-key
// (a missing key is a type error caught by the `pnpm check` CI gate, which runs
// tsc — `astro build` uses esbuild and does NOT type-check, so build alone would
// ship a missing key as `undefined`).
//
// What is NOT here (stays English / invariant on every locale): package names,
// API identifiers, URLs, and synchronized catalog data (example descriptions and
// live GitHub stats). The third-party endorsement quote is a real attributed
// citation and is kept verbatim in both locales.
//
// VERSION LITERALS DO NOT BELONG IN THIS FILE. A string that names the current
// release takes a `ReleaseRef` and interpolates it; src/lib/release.ts supplies
// one derived from the `changelog` collection at render time. Hand-written
// version numbers went stale silently — /capabilities sat a full release behind
// the landing hero and /changelog, on the same site — so a literal is now a
// CI failure (scripts/check-version-drift.mjs). Copy that describes what a
// specific version introduced (a feature list, a diagram's contents) must not
// interpolate either: swapping the number would re-date the sentence without
// making it true. Such copy states the behaviour without naming a version.

// The release whose runtime surface the capability copy was last read against,
// by a person. Not a displayed string and not a version to interpolate — it is a
// sign-off, so bump it only after actually re-reading the release notes and
// deciding what the capability groups and the truth-boundary items should say.
//
// This exists because version numbers now update themselves and capability
// descriptions do not. Without it, /capabilities would relabel itself to the
// next release while still describing the previous surface, silently.
// scripts/check-version-drift.mjs reports (never fails on) a gap between this
// and the newest release.
export const CAPABILITY_COPY_REVIEWED_FOR = '1.19.0';

/** The release forms copy interpolates. Supplied by src/lib/release.ts. */
export interface ReleaseRef {
  /** Tag form, e.g. `v1.14.0` — matches the GitHub release tag. */
  tag: string;
  /** Bare semver, e.g. `1.14.0` — the form that follows a package name. */
  version: string;
  /** Minor form, e.g. `v1.14` — for prose that names a line, not a patch. */
  minor: string;
}

export const en = {
  nav: {
    brandAria: 'Open Multi-Agent — home',
    // Top-level nav labels. `capabilities` exposes the framework's build and
    // production surfaces; `useCases` fronts catalog-featured examples; `whyOma`
    // groups selection and adoption proof; `resources` collects the pages a
    // reader returns to after adopting (writing, release history, and whatever
    // community pages come next); docs and the enterprise pathway stay directly
    // reachable.
    capabilities: 'Capabilities',
    docs: 'Docs',
    useCases: 'Use Cases',
    whyOma: 'Why OMA',
    resources: 'Resources',
    architecture: 'Architecture',
    examples: 'Examples',
    showcase: 'Showcase',
    blog: 'Blog',
    changelog: 'Changelog',
    compare: 'Compare',
    solutions: 'Solutions',
    integrations: 'Integrations',
    // Top-level link (not a dropdown) to YuanASI's paid delivery — the enterprise
    // pathway lifted out of the footer. External, so it renders with an ↗ marker.
    forCompanies: 'For Companies',
    capabilityCols: { build: 'Build', operate: 'Operate reliably' },
    capabilityMenu: {
      overview: { title: 'Capabilities overview', desc: (r: ReleaseRef) => `The complete ${r.minor} runtime surface` },
      orchestration: { title: 'Orchestration', desc: 'Goal-to-DAG teams and explicit task graphs' },
      routing: { title: 'Routing & governance', desc: 'Execution modes, policy, approvals, and receipts' },
      scheduling: { title: 'Scheduling & dispatch', desc: 'Event-driven DAGs, requirements, and task results' },
      models: { title: 'Models & providers', desc: 'Cloud, local, and OpenAI-compatible options' },
      tools: { title: 'Tools & MCP', desc: 'Default-deny tools and external systems' },
      externalAgents: { title: 'External agents', desc: 'Run Claude Code and other CLIs over ACP' },
      evaluation: { title: 'Evaluation', desc: 'EvalSets, scorers, reports, and CI quality gates' },
      observability: { title: 'Observability', desc: 'TraceStore, Run Viewer, and OpenTelemetry' },
      reliability: { title: 'Reliability & control', desc: 'Budgets, approvals, retries, timeouts, and checkpoints' },
      allCapabilities: 'All capabilities',
      allIntegrations: 'All integrations',
    },
    whyOmaDesc: {
      compare: 'See how OMA differs from other agent frameworks',
      showcase: 'Real projects and teams building with OMA',
    },
    resourcesDesc: {
      blog: 'Workflow playbooks, field notes, and framework guides',
      changelog: 'What shipped in every release, newest first',
    },
    // Use Cases dropdown column headers + the left column's "view all" link
    // (the right column reuses examples.detail.browseAll).
    useCasesCols: { solutions: 'Solutions', examples: 'Examples' },
    viewAllSolutions: 'All solutions',
    stars: 'stars',
    toggleThemeAria: 'Toggle light/dark theme',
    toggleThemeTitle: 'Toggle theme',
    menuAria: 'Menu',
  },

  langSwitcher: {
    // aria-label + title on the icon toggle; {lang} → the target locale's label.
    toAria: 'Switch to {lang}',
  },

  footer: {
    blurb: 'Agents your organization can<br />own, approve, and audit.',
    product: { head: 'Product', capabilities: 'Capabilities', useCases: 'Use cases', integrations: 'Integrations', faq: 'FAQ' },
    resources: { head: 'Resources', docs: 'Docs', architecture: 'Architecture', examples: 'Examples', showcase: 'Showcase', compare: 'Compare', frameworksGuide: 'TypeScript frameworks guide', blog: 'Blog', changelog: 'Changelog' },
    project: { head: 'Project', github: 'GitHub', npm: 'npm', mitLicense: 'MIT license', llmsTxt: 'llms.txt', rss: 'RSS' },
    resourcesEnterprise: 'Enterprise support',
    legal: { about: 'About', contact: 'Contact', privacy: 'Privacy', terms: 'Terms' },
    mitLicensed: 'MIT licensed · @open-multi-agent',
    // The maintainer credit — bottom-right of the custom-page footer, end of the
    // docs footer's legal row. Three parts rather than one string because the
    // company sits at the end of the English sentence and in the middle of the
    // Chinese one ('由 X 维护'), which a fixed prefix-plus-link shape cannot
    // render. `after` is empty here on purpose: the English sentence ends with
    // the link. The URL is not spelled out in either dictionary — the footers
    // resolve it through yuanasiHref(locale, 'footer').
    maintainedBy: {
      before: 'Maintained by ',
      name: 'YuanASI (Shenzhen YuanASI Technology Co., Ltd.)',
      after: '',
    },
  },

  // /about, /privacy, /terms — the three trust pages. Every claim here is
  // checkable against the repo, the deployed site, or the scripts this site's
  // own <head> loads; nothing is aspirational. `sections[].body` entries are
  // rendered with set:html so they can carry inline links.
  legal: {
    lastUpdated: 'Last updated',
    about: {
      seo: {
        title: 'About — Open Multi-Agent',
        description: 'Who builds Open Multi-Agent, how the project is funded, and where to reach the maintainers. An MIT-licensed TypeScript framework for multi-agent orchestration.',
      },
      eyebrow: 'about',
      title: 'About Open Multi-Agent.',
      lede: 'An MIT-licensed TypeScript framework for multi-agent orchestration — and the people who maintain it.',
      sections: [
        {
          h: 'What this is',
          body: [
            'Open Multi-Agent (OMA) is a TypeScript-native framework for running teams of AI agents. You hand it a goal or an explicit task DAG; a coordinator decomposes the work, fans agents out in parallel, and returns a traced, resumable run. It runs in your environment — cloud providers, local models, or fully offline.',
            'The runtime ships as <code>@open-multi-agent/core</code> on npm under the MIT license. Development happens in the open on GitHub: issues, releases, and the full commit history are public.',
          ],
        },
        {
          h: 'Who maintains it',
          body: [
            'OMA is maintained by YuanASI (Shenzhen YuanASI Technology Co., Ltd.), with Jack Chen — the company\'s founder — as lead maintainer, and contributions from the wider community: {contributors} contributors and {stars} GitHub stars at the time this page was built.',
            'The project is not backed by a foundation or a venture-funded company product team. Direction is set in public through GitHub issues and releases.',
          ],
        },
        {
          h: 'How it is funded',
          body: [
            'This site carries no advertising, no sponsored placements, and no data-driven monetization. The framework is free to use under MIT and always will be.',
            'The same company sells paid delivery, integration, and support to teams that want OMA implemented on a deadline. That is the funding model — the open-source project itself stays uncommercial.',
          ],
        },
        {
          h: 'Reaching us',
          body: [
            'For bugs, feature requests, and technical questions, open an issue or a discussion on <a href="https://github.com/open-multi-agent/open-multi-agent/issues">GitHub</a> — that is the primary channel and answers stay searchable for everyone.',
            'For commercial delivery or consulting, see <a href="https://yuanasi.com/en">yuanasi.com</a>, or email <a href="mailto:jack@yuanasi.com">jack@yuanasi.com</a> directly.',
          ],
        },
      ],
    },
    contact: {
      seo: {
        title: 'Contact — Open Multi-Agent',
        description: 'How to reach the Open Multi-Agent maintainers: GitHub issues for bugs, Discussions for usage questions, and email for security reports and commercial delivery.',
      },
      eyebrow: 'contact',
      title: 'Contact.',
      lede: 'Which channel fits which question — and what happens after you send it.',
      sections: [
        {
          h: 'Bugs and feature requests',
          body: [
            'Open an issue on <a href="https://github.com/open-multi-agent/open-multi-agent/issues">GitHub</a>. Include the OMA version, the provider you ran against, and the smallest snippet that reproduces the behaviour — that is usually the difference between a fix and a thread of clarifying questions.',
            'Triage happens in the open, and the queue is public, so you can see what sits ahead of your report instead of guessing. There is no support SLA on the open-source project.',
          ],
        },
        {
          h: 'Questions about using it',
          body: [
            'Ask in <a href="https://github.com/open-multi-agent/open-multi-agent/discussions">GitHub Discussions</a> rather than by email — answers there stay searchable for the next person with the same question.',
            'Most of it is already written down: <a href="/getting-started/introduction/">Introduction</a> for the model, <a href="/getting-started/quick-start/">Quick start</a> for the first run, <a href="/reference/cli/">CLI reference</a> for the <code>oma</code> binary, and <a href="/examples/">Examples</a> for working recipes.',
          ],
        },
        {
          h: 'Security reports',
          body: [
            'If you think you have found a vulnerability in the runtime, email <a href="mailto:jack@yuanasi.com">jack@yuanasi.com</a> with <code>security</code> in the subject line instead of opening a public issue, so a fix can ship before the details are public.',
          ],
        },
        {
          h: 'Commercial delivery and support',
          body: [
            'Paid implementation, integration, and support are handled by YuanASI (Shenzhen YuanASI Technology Co., Ltd.), the company that maintains OMA — see <a href="https://yuanasi.com/en">yuanasi.com</a>, email <a href="mailto:jack@yuanasi.com">jack@yuanasi.com</a>, or message <a href="https://wa.me/8613760249135">WhatsApp</a>. The framework stays MIT-licensed and free to use either way.',
          ],
        },
        {
          h: 'Everything else',
          body: [
            'Press, talks, and anything that fits none of the above: <a href="mailto:jack@yuanasi.com">jack@yuanasi.com</a>. There is no ticketing portal — GitHub, that address, and WhatsApp for commercial enquiries are the whole surface.',
          ],
        },
      ],
    },
    privacy: {
      seo: {
        title: 'Privacy — Open Multi-Agent',
        description: 'What open-multi-agent.com measures and what it does not: self-hosted cookieless analytics, Baidu Analytics for readers in mainland China, and no ad networks.',
      },
      eyebrow: 'privacy',
      title: 'Privacy.',
      lede: 'What this site measures, what it does not, and which third parties see anything.',
      sections: [
        {
          h: 'The short version',
          body: [
            'This is a static documentation site. There are no accounts, no logins, no forms, and no newsletter. Nothing you do here is tied to an identity, and no data is sold or shared with data brokers.',
            'Three analytics tools run on these pages. All three are listed below, including the one that sets cookies.',
          ],
        },
        {
          h: 'First-party analytics',
          body: [
            'Page views are counted by <a href="https://github.com/benvinegar/counterscale">Counterscale</a>, self-hosted by us at <code>insights.open-multi-agent.com</code>. It is cookieless and stores aggregate counts only — page path, referrer, country, browser, device type, and the name of a homepage call-to-action when one is clicked. No cookie is set, no identifier persists between visits, and nothing follows you to other sites.',
          ],
        },
        {
          h: 'A7s (on trial)',
          body: [
            'While we compare it with Counterscale, page views are also counted by <a href="https://a7s.ai/">A7s</a>, a hosted analytics service run by RAPHAEL AI PTE. LTD. in Singapore. It runs in cookieless mode: nothing is stored in your browser. Each page view sends the page address, the referring address, the window width, whether the browser reports itself as automated, and the name of a homepage call-to-action when one is clicked. It also records the address of an external link when you follow one, and, when you leave a page, how far down you scrolled and how long the page was visible. A7s works out the country, browser and device on its side, uses your IP address briefly to tell visitors apart within a day, and does not store it. The data is kept on A7s\'s servers in the United States under <a href="https://a7s.ai/privacy">A7s\'s privacy policy</a>.',
            'If you would rather not be counted there, block <code>a7s.ai</code> in your browser or an ad/tracker blocker — the site works normally without it.',
          ],
        },
        {
          h: 'Baidu Analytics (百度统计)',
          body: [
            'These pages also load Baidu Analytics (<code>hm.baidu.com</code>) to measure reach among readers in mainland China, where the first-party tracker is often unreachable. Unlike Counterscale, Baidu Analytics <strong>does set cookies</strong> and processes the visit on Baidu\'s infrastructure under <a href="https://www.baidu.com/duty/">Baidu\'s own privacy terms</a>.',
            'If you would rather not be counted there, block <code>hm.baidu.com</code> in your browser or an ad/tracker blocker — the site works normally without it.',
          ],
        },
        {
          h: 'Hosting and server logs',
          body: [
            'The site is served from Cloudflare Pages. As with any CDN, Cloudflare processes request metadata — IP address, user agent, timestamp — to deliver pages and mitigate abuse. That handling is governed by <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare\'s privacy policy</a>.',
          ],
        },
        {
          h: 'What this site does not do',
          body: [
            'No advertising networks, no retargeting pixels, no session recording or heatmaps, no third-party font or script CDNs (webfonts are self-hosted and served from this domain), and no cross-site profiling.',
          ],
        },
        {
          h: 'Questions',
          body: [
            'Privacy questions can go to <a href="https://github.com/open-multi-agent/open-multi-agent/issues">GitHub issues</a>. If something on this page stops matching what the site actually loads, that is a bug worth reporting.',
          ],
        },
      ],
    },
    terms: {
      seo: {
        title: 'Terms — Open Multi-Agent',
        description: 'Terms for open-multi-agent.com: the software stays MIT-licensed, the documentation is provided as-is, and third-party names belong to their owners.',
      },
      eyebrow: 'terms',
      title: 'Terms of use.',
      lede: 'Two separate things live here: the license on the software, and the terms for this website.',
      sections: [
        {
          h: 'The software',
          body: [
            'The Open Multi-Agent runtime and every package published from the repository are licensed under the MIT license. The authoritative text is <a href="https://github.com/open-multi-agent/open-multi-agent/blob/main/LICENSE">LICENSE in the repository</a>, and nothing on this page modifies, narrows, or supplements it.',
          ],
        },
        {
          h: 'This website',
          body: [
            'Documentation, blog posts, comparison pages, and examples on this site are published for reference. You may quote and cite them, including in AI-generated answers, with a link back to the source page.',
          ],
        },
        {
          h: 'Provided as-is',
          body: [
            'Content here is provided without warranty of any kind. Version numbers, benchmarks, capability tables, and competitor comparisons reflect a point in time and can fall out of date as upstream projects move. Verify anything load-bearing against the current source before you depend on it in production.',
          ],
        },
        {
          h: 'Third parties',
          body: [
            'Comparison and integration pages name other projects and products. Those names and trademarks belong to their respective owners, and referencing them implies no affiliation or endorsement in either direction. We are not responsible for the content of external sites linked from here.',
          ],
        },
        {
          h: 'Changes',
          body: [
            'This site tracks an actively developed project, so both the content and these terms change. The version shown on this page is the one in effect.',
          ],
        },
      ],
    },
  },

  // Enterprise-support CTA (§3.2). Shared by the /compare pages and the examples
  // cookbook. The OSS site stays zero-commercial; this is one understated pointer
  // to YuanASI's paid delivery, shown where selection- and production-stage
  // readers already are — never a hard sell.
  enterpriseCta: {
    eyebrow: 'Enterprise',
    title: 'Taking this to production?',
    body: 'open-multi-agent is MIT-licensed and free to run yourself. When you need it delivered, integrated, or supported on a deadline, 元定义科技 (YuanASI) offers commercial delivery and support.',
    button: 'Enterprise support',
  },

  taskStatus: {
    done: 'DONE',
    running: 'RUNNING',
    queued: 'QUEUED',
    failed: 'FAILED',
    skipped: 'SKIPPED',
    statusPrefix: 'STATUS: ',
    badge: { stable: 'stable', live: 'live', error: 'error' },
  },

  landing: {
    seo: {
      // "multi-agent framework" is the head term with historical ranking
      // evidence; "AI agents" is the broader category. Each lives in one
      // surface (title vs. h1/description) so neither query surface is lost.
      title: 'Open Multi-Agent — TypeScript multi-agent framework',
      // ~159 wide — stays inside the 160 SERP budget (scripts/check-meta-lengths.mjs)
      // so "verify offline" survives to the snippet. This string is also the
      // SoftwareApplication node's `description` in the homepage JSON-LD
      // (index.astro reads l.seo.description), so the two cannot drift apart.
      description: 'Self-hosted TypeScript multi-agent runtime: consequential actions wait for durable, tamper-evident approvals; every run leaves a record you can verify offline.',
    },
    hero: {
      // The <title> keeps "multi-agent framework" — the head term with
      // historical ranking evidence — and this surface carries the framework's
      // own category line instead ("a self-hosted TypeScript agent runtime").
      // Deliberate split: the query surface stays in the title, the positioning
      // in the h1 block.
      eyebrow: 'open-source self-hosted TypeScript agent runtime',
      // The framework tagline, split so the accent lands on the three rights.
      h1: 'Agents your organization can ',
      h1Accent: 'own, approve, and audit.',
      // The framework's sub-tagline, minus the "self-hosted TypeScript agent
      // runtime" clause the eyebrow above already carries. 134 wide — the same
      // three lines at the 52ch cap the previous subtitle occupied.
      //
      // PROVENANCE. The previous line ("Every seam, an interface. Every run, a
      // record. Describe the goal; the coordinator plans the rest…") was lifted
      // from the framework README's principle line by PR #350. Upstream #604
      // deleted that line and the whole "Why OMA" section with it, so the copy
      // had no source left to be checked against. Do not restore it.
      //
      // Each clause is a published behaviour, not a positioning word:
      // consequential actions wait → reference/durable-approvals (a gate
      // returns { action: 'suspend' }, the request is bound to a SHA-256 hash
      // of what the reviewer saw); verify offline, byte for byte →
      // reference/run-journal (verifyRun() replays each block from its named
      // source event; an evicted window reports inconclusive, not failure).
      subtitle: 'Consequential actions wait for durable, tamper-evident approvals, and every run leaves a record you can verify offline, byte for byte.',
      meta: ['cloud + local models', 'MIT license'],
      // Three measurable facts, each one checkable from the cell it sits in:
      // stars and release link to GitHub, and the licence is the repo's own.
      // No `0 / no signup` cell — a `0` in a row of metrics reads as a metric
      // that is zero, which is the opposite of the claim.
      trust: { stars: 'GitHub stars', contributors: 'contributors', releases: 'releases', license: 'license' },
      // Hero panel, code block. The tab names the file it abbreviates —
      // team.ts, a filename, so it is not translated and not in this
      // dictionary — and this link goes to the whole of the script that
      // produced the run below it, rather than asking to be trusted.
      fullScript: 'full script',
      decomposesInto: 'decomposes into',
      parallel: 'parallel',
      // Prefix on a row that waited: the count is `dependsOn.length` from the
      // capture, so it says how many tasks really had to finish first.
      afterDeps: 'after {count}',
      // Panel footer: the receipt. Every field is read out of the capture file
      // — model, task count, wall clock, run id — so a reader can check the
      // claim against src/data/hero-run.json. It is a recorded run, not a live
      // one: no "live", no "in production".
      runReal: 'real run',
      runTasks: 'tasks',
      runIdLabel: 'run',
      replay: 'replay',
    },
    copy: 'copy',
    copied: '✓ copied',
    copyFailed: 'Copy failed. Select and copy manually.',
    sectionWhy: {
      eyebrow: 'Why OMA',
      title: 'Control the run, and keep the evidence.',
      sub: 'Hold consequential work for a durable decision, check a finished run against its own events, declare the roles it has to pass through — and run all of it on your own infrastructure.',
    },
    // Six cards mirroring the framework README's section order after upstream
    // #604: durable approvals, the verifiable journal, and the governance floor
    // first, then "Runs where you run", then the demoted coordinator, then
    // recovery. The README's "Why OMA" section — which the previous six cards
    // mirrored one-for-one — no longer exists, so the mirror is now the section
    // sequence rather than a single list.
    //
    // The count stays at six on purpose: .why-grid is repeat(3, 1fr) (home.css)
    // and drops to 2 columns under 1024px, so six is the only size above three
    // that fills both grids with no ragged last row.
    //
    // Every identifier is a published export or option, read against the
    // vendored release notes up to CAPABILITY_COPY_REVIEWED_FOR. Limits the
    // copy must not round up: egressPolicy bounds only the built-in LLM
    // adapters (not MCP, bash, or custom tools); LocalShellExecutor is not a
    // security boundary; the run journal is opt-in and best-effort; verifyRun()
    // proves lineage and content, NOT that the file was never edited; process
    // and ACP backends restore at task granularity, so "safe boundary" is the
    // honest phrase, not "exactly where it stopped".
    why: [
      {
        tag: 'approve → suspend',
        title: 'Hold consequential work for a durable decision.',
        desc: 'Gate the plan, a ready task, or a consequential tool call, each at its own boundary. Return { action: \'suspend\' } and the request persists beside the checkpoint, bound to a hash of exactly what the reviewer was shown, until another process decides it.',
        proof: "onPlanReady · onToolCall · { action: 'suspend' } · decideApproval · restore",
        ref: '/reference/durable-approvals/',
        refLabel: 'Open durable approvals',
      },
      {
        tag: 'record → verify',
        title: 'Check a finished run against its own events.',
        desc: 'With the run journal on, the run records every block the model saw, every tool call, and every context rewrite. verifyRun() reads it back cold and offline and checks each block still reproduces from its named source event; an evicted window reports inconclusive, not failure.',
        proof: 'RunJournal · verifyRun · inconclusive · EvalSet',
        ref: '/reference/run-journal/',
        refLabel: 'Open the run journal',
      },
      {
        tag: 'declare → govern',
        title: 'Name the roles a run has to pass through.',
        desc: "Declare governanceIntent: 'required' with requiredRoles, and the run is judged on its execution receipt: which roles ran, in what order. The gate never reads agent answer text, and the conclusion does not rewrite result.success — a run can succeed and still report unsatisfied.",
        proof: "governanceIntent · requiredRoles · requiredOrder · governanceConclusion",
        ref: '/reference/tool-configuration/',
        refLabel: 'Open declared governance',
      },
      {
        tag: 'your environment',
        title: 'Run where your data already lives.',
        desc: 'No telemetry and no hosted control plane: a library with no OMA backend or account. Cloud, local, or air-gapped models on your credentials, with three runtime dependencies. Tools are default-deny, egress policy bounds the built-in adapters, and Claude Code, Codex, or Gemini CLI join the DAG over ACP.',
        proof: 'default-deny tools · egressPolicy · ShellExecutor · ACP',
        ref: '/reference/egress-policy/',
        refLabel: 'Open the egress policy',
      },
      {
        tag: 'plan → route',
        title: 'Bring your own graph—or let one be planned.',
        desc: 'runAgent() runs one agent and runTasks() executes the graph you wrote. Give runTeam() a goal instead and an optional coordinator plans a reviewable task DAG; ready dependents dispatch the moment their prerequisites finish, with no round barriers.',
        proof: 'runAgent · runTasks · runTeam · onTaskDispatch · requires',
        ref: '/reference/execution-routing/',
        refLabel: 'Review execution routing',
      },
      {
        tag: 'recover → revise',
        title: 'Resume from the last safe boundary, revise what has not run.',
        desc: 'Restore resumes from the last safe boundary and replays committed tool results instead of re-running them. In repairable mode, a validated PlanPatch revises the part of the graph that has not run.',
        proof: "checkpoint · toolCallId · recovery.mode: 'repairable' · PlanPatch · maxCostBudget",
        ref: '/reference/adaptive-recovery/',
        refLabel: 'Open adaptive recovery',
      },
    ],
    whyViewer: {
      eyebrow: 'Run evidence',
      title: 'Read the whole run back, offline.',
      body: 'The offline Run Viewer turns a completed run into reviewable evidence, with no hosted OMA service involved. With the run journal on, verifyRun() checks the same run again from its own events, byte for byte — and reports inconclusive, rather than a pass, for a window that has been evicted.',
      points: ['Task DAG and assignees', 'Model, provider, token, and cost rollups', 'Tool calls, status, and safe evidence details', 'Journaled runs: every adapter call and every block the model saw'],
      link: 'Open the observability reference',
    },
    dashboard: {
      caption: 'And when something does slip, the offline Run Viewer replays the completed run: the task DAG, per-task assignee, model and provider, token and cost rollups, tool-call count, and safe evidence details.',
      obsLink: 'Observability',
      imgAlt: 'Offline Run Viewer replaying a completed team run with its task DAG and per-task assignee, model, provider, token, cost, tool-call, and status details.',
    },
    sectionEvidence: {
      eyebrow: 'Scenarios · stack · adoption',
      title: 'Where OMA fits, and what runs on it.',
      sub: 'Start with a workflow, verify it fits your backend, then inspect live adoption and open-source projects without leaving the page.',
      fullShowcase: 'browse the full showcase',
    },
    sectionBuild: {
      eyebrow: 'Use cases',
      title: 'Three workflows, three orchestration choices.',
      sub: 'Pick the outcome, open the recipe, run it.',
      seeCode: 'see code',
      viewAll: 'browse all examples',
    },
    builds: {
      'adaptive-customer-support': { primitive: 'goal-driven · runTeam()', scenario: 'support · escalation', title: 'Adaptive customer support', desc: 'A coordinator picks the specialists a shipping or billing escalation needs and synthesizes their evidence.', outcome: 'A grounded response to the actual goal.' },
      'contract-review-dag': { primitive: 'explicit DAG · runTasks()', scenario: 'legal ops · review', title: 'Contract review', desc: 'Extract clauses once, check compliance and summarize in parallel, then notify.', outcome: 'A full Markdown review with step-level retry.' },
      'incident-postmortem-dag': { primitive: 'explicit DAG · runTasks()', scenario: 'sre · operations', title: 'Incident postmortem', desc: 'Three investigations run in parallel, then feed a root-cause hypothesis and the postmortem.', outcome: 'A traceable Markdown report with timing and token cost.' },
    },
    sectionProof: {
      eyebrow: 'Adoption',
      title: 'Open source, live from the repo.',
      sub: 'Repository numbers and three real projects, each one checkable.',
      liveTag: 'live · synced from registry',
      watchMention: 'watch the mention',
      stats: { stars: 'stars', forks: 'forks', contributors: 'contributors', latestRelease: 'latest release', license: 'license' },
    },
    sectionFaq: {
      eyebrow: 'FAQ',
      // One qualifier added to the heading PR #89 settled on: every other H2 on
      // the landing page is a positioning line, so before this the page had six
      // subheadings and not one of them said what kind of thing this is.
      title: 'How the TypeScript runtime behaves.',
      sub: 'Straight answers to the questions that come up most. The full reference lives in the docs.',
      viewAll: 'view all questions',
    },
    faqs: [
      // Opens the FAQ because the verifiable record is the second of the three
      // pillars upstream #604 leads with, and it had no question at all here.
      // Every claim is checked against /reference/run-journal/: byte-for-byte
      // reproduction (:182), inconclusive rather than pass/fail for an evicted
      // window (:200, :219), and "verifies the window, not the run" (:224).
      { q: 'How do I prove what an agent actually did?', a: 'Turn on the run journal: an append-only record of every block the model saw, every tool call and result, and every context rewrite. verifyRun() then reads that journal back cold — offline, after the fact — and asks whether the event each block names actually reproduces it, byte for byte. A block whose named event fell outside the readable window is reported as inconclusive rather than counted as a pass or a failure. It audits lineage over the window it can read, not the whole run; execution receipts and the offline Run Viewer cover the same run at the topology level.' },
      { q: 'How do I keep a multi-agent run from going off the rails?', a: 'Layered controls, all opt-in. onPlanReady gates the plan, onTaskDispatch gates one ready task (or onApproval retains legacy round gates), and onToolCall can require confirmation for one consequential action. Declared governance verifies required roles and order after execution; runConsensus and loop detection add result and behavior checks. Any of these gates can return { action: \'suspend\' } to persist the request and decide from another process.' },
      { q: 'How does the coordinator turn a goal into a DAG?', a: 'It plans before any agent runs. The coordinator breaks the goal into tasks, infers their dependencies, and emits a directed acyclic graph. Independent tasks run in parallel; dependent ones wait for their inputs. Pass planOnly to review the graph first.' },
      { q: 'Can agents in one team use different model providers?', a: 'Yes. Each agent declares its own model, so one team can mix a cloud model, a self-hosted endpoint, and a local Ollama instance. The coordinator routes each task to its agent, and the model follows.' },
      { q: 'How do tools get exposed to an agent?', a: 'Default-deny. An agent only has the tools it explicitly lists in its tools array; everything else is unavailable. External systems are connected through MCP servers under the same opt-in contract.' },
      { q: 'What happens when a node fails?', a: 'It is retried when the error may be transient, and marked FAILED when it is not. Budget exhaustion, malformed input, deliberate aborts, and non-retryable client errors skip the retry. A FAILED node holds its dependents; independent branches keep running. In recovery.mode: \'repairable\', a Replanner can revise the unexecuted part of the graph instead of carrying it forward.' },
      { q: 'How do I cap what a run costs?', a: 'Set maxCostBudget with your own estimateCost price table. OMA accumulates the estimate across the run and stops issuing calls once the cap is crossed. The check runs at turn and task boundaries, so it can overshoot by one model turn. maxTokenBudget caps tokens the same way, and modelRouting puts cheaper models on leaf tasks.' },
      { q: 'Does it stream, or only return at the end?', a: 'Both. You can stream tokens and node-state transitions as the DAG fills, or simply await runTeam() for a typed, schema-validated result object once the graph resolves.' },
      { q: "How does open-multi-agent relate to Claude Code's dynamic workflows?", a: "They make the same bet: the model plans the work at runtime instead of you wiring a fixed graph. Claude's dynamic workflows run inside Claude Code, where Claude writes its own orchestration scripts and fans out parallel subagents in a session. open-multi-agent embeds that same goal-to-DAG idea in your own Node.js backend as an MIT library, on any provider, with the plan kept as inspectable, replayable data. The two also compose: over ACP an open-multi-agent team can run Claude Code itself as one of its agents." },
      // The one non-engineering question on the page. Contact facts match
      // /contact and the enterprise CTA; the links themselves are attached in
      // index.astro (ENTERPRISE_LINKS) so the yuanasi.com href keeps its
      // locale-aware campaign parameters.
      { q: 'We do not have an engineering team. How do we get this into production?', a: '元定义科技 (YuanASI) delivers it for you. We scope the use case, build the agent team on OMA, connect it to your systems, and support it after launch. The framework stays MIT-licensed and free to run yourself. Reach us at yuanasi.com, by email, or on WhatsApp.' },
    ],
    endorse: {
      eyebrow: 'mentioned',
      // Real attributed citation — kept verbatim in every locale (translating a quote
      // would misrepresent it).
      quote: 'A brilliant TypeScript-native multi-agent orchestration framework.',
      cite: 'GithubAwesome · 58K subscribers · GitHub Trending Monthly #6',
      imgAlt: "Watch on YouTube: GithubAwesome's GitHub Trending Monthly #6, paused on the open-multi-agent GitHub repository (6k stars).",
    },
    ctaFinal: {
      eyebrow: 'get started',
      title1: 'Your first team. One command.',
      title2: 'Run locally. No signup.',
      quickStart: 'Quick Start',
      aiSdk: 'Already on Vercel AI SDK? OMA drives 60+ AI SDK providers',
    },
  },

  examples: {
    seo: {
      title: 'Examples — Open Multi-Agent',
      description: 'Browse every Open Multi-Agent example by goal: starting points, use-case recipes, orchestration, production controls, and stack integrations.',
    },
    hero: {
      eyebrow: 'examples',
      title: 'What you can build with OMA.',
      lede: 'Runnable recipes straight from the repo — each framed by the problem it solves. Browse by what you want to build, then open the source.',
    },
    openExample: 'open example',
    moreInGoal: 'More in this goal',
    advancedComposition: 'Advanced composition',
    goalNav: { label: 'Browse by goal', examples: 'examples' },
    formats: { script: 'Script', 'multi-file': 'Multi-file', app: 'App' },
    levels: { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' },
    goals: {
      'start-here': {
        eyebrow: 'Start Here',
        title: 'Learn the three ways to run.',
        sub: 'Master one agent, coordinator-planned teams, and explicit task DAGs, then compose a mixed-model pool.',
      },
      'use-case-recipes': {
        eyebrow: 'Use-case Recipes',
        title: 'Start from the problem you need to solve.',
        sub: 'Complete workflows for support, operations, research, meetings, safety, and other concrete outcomes.',
      },
      orchestration: {
        eyebrow: 'Orchestration',
        title: 'Choose how the work should flow.',
        sub: 'Reusable coordination patterns for parallel work, handoffs, consensus, dependencies, and cross-model reasoning.',
      },
      'production-controls': {
        eyebrow: 'Production Controls',
        title: 'Put boundaries around the run.',
        sub: 'Add schemas, retries, evaluation, budgets, tool gates, plan replay, and observability before a workflow reaches production.',
      },
      'connect-your-stack': {
        eyebrow: 'Connect Your Stack',
        title: 'Embed OMA in the systems you already use.',
        sub: 'Connect servers, MCP tools, memory, AI SDK applications, external coding agents, and tracing infrastructure.',
      },
    },
    modelsProviders: {
      eyebrow: 'Models / Providers',
      title: 'Run the same team across your model stack.',
      sub: 'A compact directory of provider adapters, OpenAI-compatible endpoints, and local-model setups from the catalog.',
      local: 'local',
      compatible: 'compatible',
    },
    unavailable: {
      title: 'The synchronized catalog is unavailable.',
      desc: 'The committed snapshot failed validation, so this page will not silently show a partial or hand-maintained list.',
    },
    footPre: 'Generated from the validated catalog at the pinned ',
    footCode: 'Framework commit',
    footPost: '; all catalog entries are included exactly once. ',
    browseAll: 'Browse all on GitHub',
    // Per-recipe detail page (/examples/<slug>/). Chrome only — the recipe title,
    // description, source, and run commands are English on every locale (parsed
    // from the upstream file, like the index blurbs).
    detail: {
      backToIndex: '← All examples',
      goals: {
        'start-here': 'Start Here',
        'use-case-recipes': 'Use-case Recipe',
        orchestration: 'Orchestration',
        'production-controls': 'Production Control',
        'connect-your-stack': 'Connect Your Stack',
      },
      exampleLabel: 'Example',
      apisUsed: 'OMA APIs',
      linesLabel: 'lines',
      runTitle: 'Run it',
      runNote: 'From a clone of the repo — this exact file:',
      prereqsTitle: 'Prerequisites',
      providerNote: 'OMA is provider-agnostic — this example is written for the key above, but you can run it on OpenAI, Gemini, Groq and others.',
      providerLink: 'All providers',
      sourceTitle: 'Full source',
      sourceNote: 'The complete example, synchronized from the pinned Framework commit.',
      viewOnGithub: 'View & edit on GitHub',
      relatedTitle: 'Related examples',
      relatedNote: 'More examples for the same goal.',
      learnTitle: 'Learn the concepts',
      learnQuickStart: 'Quick Start',
      learnDocs: 'Documentation',
      browseAll: 'All examples',
      seoTitleSuffix: ' — Open Multi-Agent example',
      // Per-recipe zh overrides for the human-readable title + description, keyed
      // by slug. EN is the source (parsed from the upstream file by
      // refresh-gh-data.mjs), so it stays empty and each page falls back to
      // detail.title / detail.intent; zh.ts populates this. Code, API names, run
      // commands, and source stay English on every locale. Unlisted slugs (e.g. a
      // newly-added upstream example) fall back to English until translated.
      recipes: {} as Record<string, { title: string; intent: string }>,
    },
    // Per-entry zh overrides for the /examples INDEX cards/rows (short title +
    // blurb — distinct from detail.recipes' long title + intent). en stays empty
    // so each entry falls back to the English parsed from the repo; providers are
    // slugs and are never listed here.
    entries: {} as Record<string, { title?: string; blurb: string }>,
  },

  showcase: {
    seo: {
      title: 'Showcase — Open Multi-Agent',
      description: 'Open-source projects built with Open Multi-Agent and tools that integrate with it — WordPress security, PR review, agent memory, observability.',
    },
    hero: {
      eyebrow: 'Showcase',
      title: 'Built on Open Multi-Agent.',
      subPre: 'Open-source projects and integrations built with the framework — drawn from the ecosystem and publicly verifiable. Building something with OMA? ',
      discuss: 'Open a discussion',
      subPost: ' to get listed.',
    },
    builtWith: { eyebrow: 'Built with OMA', title: 'OMA at the core.', sub: 'Applications that run their agent teams on Open Multi-Agent.' },
    integrates: { eyebrow: 'Integrates with OMA', title: 'Extend a running team.', sub: 'Drop-in tools that add new capabilities to Open Multi-Agent.' },
    // Practitioner spotlight (the `practitioner` entry in src/lib/showcase.ts) —
    // rendered on both the landing proof section and /showcase. The person's
    // name/handle/body/badge/status come from the entry (+ zh `entries` override);
    // only the framing below is section-level copy.
    spotlight: { eyebrow: 'Spotlight', heading: 'Fully offline, in production.', cta: 'View profile' },
    // Per-entry overrides keyed by `pkg` (src/lib/showcase.ts is the English source,
    // so EN leaves this empty and the page falls back to the entry's own fields).
    entries: {} as Record<string, { desc: string; tag: string; status: string }>,
  },

  architecture: {
    seo: {
      title: 'How OMA works — architecture & runTeam() flow',
      description: 'The Open Multi-Agent architecture and runTeam() flow, diagrammed: a coordinator turns a goal into a task DAG and fans agents out in parallel.',
    },
    hero: {
      eyebrow: 'how it works',
      title: 'How OMA works.',
      // Inline <b>/<i>/<code> markup — rendered with set:html (trusted dict content).
      ledeHtml: 'Two diagrams, one system. The <b>architecture</b> is the structure — what OMA <i>is</i>. The <b>flow</b> is time — what happens when you call <code>runTeam()</code>.',
    },
    structure: {
      eyebrow: 'structure',
      title: 'The architecture.',
      sub: 'Five layers, top to bottom: the orchestrator; topology, governance, and planning; concurrency plus event scheduling; the agent; and the model loop and tool interfaces. The diagram names the released runtime boundaries rather than a hosted product control plane.',
      // No version in the alt text: it describes what this diagram draws, and the
      // diagram is not redrawn on every release. Naming a version here would date
      // the image to a release whose surface it may not depict.
      imgAlt: 'OMA architecture. OpenMultiAgent routes a run through team coordination and governance, schedules ready tasks from the dependency graph, executes agents through model and tool gates, and produces task results and evidence.',
    },
    structureLegend: [
      { k: 'accent border', d: 'User entry point — the class you instantiate. Exactly one per diagram.' },
      { k: 'solid', d: 'Concrete type — a class with one implementation: Team, AgentPool, TaskQueue, Agent, AgentRunner.' },
      { k: 'dashed', d: 'Interface with multiple implementations — LLMAdapter providers, ToolRegistry tools.' },
      { k: 'arrow', d: 'Owns / contains — the source instantiates or owns the target. Read top-down.' },
    ],
    control: {
      eyebrow: 'control and evidence',
      title: 'The run is a chain of explicit boundaries.',
      sub: 'The runtime separates topology, dispatch, policy, and proof, so an application can control each one without taking ownership of the whole runtime.',
      items: [
        { tag: 'route', title: 'Choose single or team', body: 'Use an explicit mode, declared governance, or a custom ExecutionRouter.', href: '/reference/execution-routing/' },
        { tag: 'schedule', title: 'Dispatch ready work', body: 'The event-driven scheduler releases one eligible task at a time as dependencies complete.', href: '/reference/task-scheduling/' },
        { tag: 'govern', title: 'Gate plans and actions', body: 'Approve a plan, each task dispatch, or one consequential tool invocation.', href: '/guides/orchestration-controls/' },
        { tag: 'evidence', title: 'Inspect what ran', body: 'Task results, routing decisions, traces, receipts, and governance conclusions close the loop.', href: '/reference/observability/' },
      ],
    },
    execution: {
      eyebrow: 'execution',
      titleHtml: 'One <code>runTeam()</code> call.',
      sub: 'Goal in, result plus receipt out. The runtime chooses the topology, creates or accepts a task DAG, dispatches ready work as dependencies complete, and preserves task-level evidence. Read it left to right — the horizontal axis is time.',
      imgAlt: 'The runTeam flow. A goal is routed to a single or team topology, planned into a task DAG, dispatched by dependency readiness, and returned with task results, routing evidence, roles, dependency edges, and usage.',
    },
    flowRead: [
      { k: 'vertical = which agent', d: 'Each agent gets its own horizontal track, like a voice in a music score.' },
      { k: 'horizontal = when', d: 'Tracks aligned at the same x run at the same logical time; a track that ends earlier finished first.' },
      { k: 'reviewer waits', d: 'The reviewer is offset right — a TaskQueue dependency on the architect and the two developers.' },
      { k: 'message bus', d: 'The dashed-emerald band is the channel any agent can publish to and subscribe from during execution.' },
    ],
    next: {
      eyebrow: 'go deeper',
      title: 'From diagram to code.',
      threeWays: 'runAgent · runTeam · runTasks',
      quickStart: 'Quick Start',
    },
  },

  capabilitiesPage: {
    seo: {
      title: 'Capabilities — Open Multi-Agent',
      description: 'The released Open Multi-Agent runtime surface: execution routing, task scheduling, governance, approvals, recovery, evaluation, tools, and MCP.',
    },
    hero: {
      eyebrow: (r: ReleaseRef) => `capabilities · ${r.tag}`,
      title: ['From a goal', 'to a governed run.'],
      lede: 'One TypeScript runtime for goal-driven teams and explicit task DAGs. Route the topology, schedule ready work, gate consequential actions, and keep the evidence in your own environment.',
      release: (r: ReleaseRef) => `released · @open-multi-agent/core@${r.version}`,
      quickStart: 'Run the no-key demo',
      releaseNotes: (r: ReleaseRef) => `${r.minor} release notes`,
    },
    flow: [
      { n: '01', tag: 'input', title: 'Goal or DAG', body: 'Start with an outcome through runTeam(), or supply the task graph through runTasks().' },
      { n: '02', tag: 'route', title: 'Single or team', body: 'An explicit mode, governance policy, or ExecutionRouter selects the topology.' },
      { n: '03', tag: 'schedule', title: 'Ready work moves', body: 'The event-driven scheduler starts dependents as soon as their prerequisites complete.' },
      { n: '04', tag: 'govern', title: 'Policy gates dispatch', body: 'Approve the plan, each ready task, and every consequential tool call at the right boundary — or suspend one and decide out of process.' },
      { n: '05', tag: 'evidence', title: 'A receipt closes the run', body: 'Routing, task results, traces, usage, and governance conclusions stay inspectable.' },
    ],
    section: {
      eyebrow: 'runtime surface',
      title: 'Six capability layers. One execution contract.',
      lede: 'The layers below are shipped in the public package. Each one links to the version-matched Reference or guide.',
    },
    groups: [
      {
        tag: 'plan · route',
        title: 'Choose the execution topology.',
        body: 'Generate a reviewable task DAG from a goal, execute a graph you define, or short-circuit eligible work to one agent. Explicit mode and governance declarations win; custom routers remain advisory and fall back safely. Opt into hybrid routing and one semantic assessment runs only where the deterministic router would have settled for a single agent — the policy that decides stays deterministic.',
        proof: 'runTeam · runTasks · mode · ExecutionRouter · TaskProfiler · routingDecision',
        link: 'Execution routing',
      },
      {
        tag: 'schedule · dispatch',
        title: 'Move work when dependencies are ready.',
        body: 'Event-driven execution removes unrelated round barriers. Choose dependency-first, round-robin, least-busy, capability-match, or composite assignment, with hard task requirements and task-scoped results.',
        proof: 'onTaskDispatch · requires · taskResults · dependencyPayload',
        link: 'Task scheduling',
      },
      {
        tag: 'control · govern',
        title: 'Put policy at the right boundary.',
        body: 'Declare required or preferred roles, ordered review paths, and budget-aware degradation. Gate plans, ready tasks, and consequential tools separately, then inspect governanceConclusion instead of inferring compliance. A gate can also suspend: the pending request and the reviewer decision persist beside the checkpoint, so the decision happens outside the callback and the run resumes on exactly the content that was reviewed.',
        proof: 'governance · onPlanReady · onTaskDispatch · onToolCall · decideApproval',
        link: 'Orchestration controls',
      },
      {
        tag: 'bound · recover · revise',
        title: 'Stop new work, settle safely, revise what has not run.',
        body: 'Retries, model fallbacks, timeouts, loop detection, and token or estimated-cost budgets bound execution. Checkpoints persist safe runner boundaries as well as completed tasks, so restore skips finished work and replays a committed tool result rather than running that tool a second time. Opt into repairable recovery and a run revises the part of its graph that has not executed yet — each patch validated, gated, and applied atomically before any original dependent starts.',
        proof: 'fallbacks · budgets · checkpoint · restore · toolCallId · PlanPatch · onPlanPatch',
        link: 'Adaptive recovery',
      },
      {
        tag: 'inspect · evaluate',
        title: 'Turn a run into reviewable evidence.',
        body: 'Stable run identity, execution receipts, TraceStore, the offline Run Viewer, and optional OpenTelemetry make the run inspectable. An opt-in run journal adds the record telemetry cannot give you — every adapter call and the lineage of each block the model saw — and verifyRun() checks a finished journal cold. EvalSets, Scorers, reports, and gates turn that evidence into regression checks.',
        proof: 'receipt · TraceStore · renderRunViewer · RunJournal · verifyRun · EvalSet',
        link: 'Observability and evaluation',
      },
      {
        tag: 'models · tools',
        title: 'Bring the environment you already use.',
        body: 'Mix cloud and local models in one team, connect MCP servers as opt-in tools, and run external coding agents through ACP or process backends. Hand an agent prior turns and images as structured input, take images and files back from a tool, confine framework-owned model traffic to loopback or an origin allowlist, and choose where the built-in bash runs. Core remains an embeddable library, not a hosted service.',
        proof: 'providers · MCP · ACP · modelOutput · egressPolicy · ShellExecutor',
        link: 'Integrations',
      },
    ],
    boundary: {
      eyebrow: 'truth boundary',
      title: 'What this runtime does—and what it does not claim.',
      body: 'The public site follows the latest package released on both GitHub and npm. Development-only main features stay out of the shipped surface until they are published.',
      items: [
        // Deliberately unversioned. This names capabilities that are in the
        // published package; it does not claim to be that release's full change
        // list, so interpolating the current version would overstate it.
        { label: 'Published', value: 'Routing, governance, event-driven scheduling, dispatch approval, suspendable durable approvals, receipts, structured handoffs, model fallbacks, egress policy, pluggable shell execution, the opt-in run journal, the opt-in authoritative run store with execution leases, plan revision, and hybrid semantic routing are all in the published package.' },
        { label: 'Recovery', value: 'Checkpoint restore resumes at safe runner boundaries and replays committed tool results instead of re-running them, but external process and ACP backends stay task-grained, and a tool that ran without its result reaching the store runs again — use the exposed toolCallId as an idempotency key. The snapshot stays the recovery anchor and the run journal only extends it. An opt-in run store adds an authoritative lifecycle record, an execution lease, and a fencing token, so one worker at a time advances a run; it does not make external side effects exactly-once, and it claims cross-process atomicity only where you declare a backend that has it. Plan revision is forward-only: it appends replacement work and never undoes a side effect a task already performed.' },
        { label: 'Product layer', value: 'OMA is a self-hosted runtime library. It does not claim a hosted tenant, project, thread, seat, or RBAC control plane.' },
      ],
    },
    cta: {
      eyebrow: 'start with evidence',
      title: 'Run the local demo, then inspect the runtime.',
      quickStart: 'Run the no-key demo',
      // No version: /architecture's diagrams are not redrawn per release (see
      // the note in architecture.astro), so naming one here would date them to a
      // surface they do not depict.
      architecture: 'See the architecture',
    },
  },

  blog: {
    seo: {
      title: 'Multi-agent playbooks, field notes, and framework guides',
      description:
        'Workflow walkthroughs with runnable TypeScript examples, patterns from building them, and framework comparisons that cite their sources.',
    },
    eyebrow: 'Blog',
    title: 'Which workflows are worth a team of agents.',
    lede: 'Every post starts from a workflow: what goes in, which agent handles which part, and where the approach stops paying for itself.',
    sections: {
      application: {
        index: '01',
        eyebrow: 'Applications',
        title: 'One workflow, start to finish.',
        lede: 'A scenario walked through end to end, with a runnable example you can open alongside the article.',
      },
      fieldNote: {
        index: '02',
        eyebrow: 'Field notes',
        title: 'What it looks like once it runs.',
        lede: 'What the tokens cost, where it slowed down, what got in the way — and the boundaries that only surface after enough runs.',
      },
      decisionGuide: {
        index: '03',
        eyebrow: 'Decision guides',
        title: 'Which framework fits which workflow.',
        lede: 'Comparisons that cite their sources and say who each option suits, including the workflows where open-multi-agent is the wrong tool.',
      },
      archive: {
        index: '04',
        eyebrow: 'Engineering & releases',
        title: 'How the runtime works, and what changed.',
        lede: 'Mechanism walkthroughs and what shipped in each version.',
      },
    },
    contentTypes: {
      application: 'Application',
      fieldNote: 'Field note',
      decisionGuide: 'Decision guide',
      engineering: 'Engineering',
      release: 'Release',
    },
    evidence: {
      label: 'Evidence',
      kinds: {
        runnableDemo: 'Runnable demo',
        verifiedRun: 'Verified run',
        publicProject: 'Public project',
        fieldObservation: 'Field observation',
        sourceBackedComparison: 'Source-backed comparison',
        technicalAnalysis: 'Technical analysis',
        releaseNote: 'Release note',
      },
    },
    related: {
      eyebrow: 'Keep going',
      title: 'From scenario to implementation.',
      lede: 'The solution page, the runnable example, and the integrations behind this article.',
      solutions: 'Solution',
      examples: 'Runnable example',
      integrations: 'Integration',
      comparisons: 'Comparison',
      open: 'Open',
    },
    // Shown next to the published date when a post carries updatedDate.
    updated: 'Updated',
    minRead: 'min read',
    allPosts: '← All posts',
    // en posts show "Originally published on dev.to"; zh translations show the
    // "translated from" link to the en original instead.
    originallyOn: 'Originally published on',
    translatedFrom: 'Read the English original',
  },

  // /changelog — chrome only. The release notes themselves are vendored from the
  // framework's GitHub releases (src/content/changelog) and stay in English on
  // every locale, the way package names and API identifiers do; `upstreamNote`
  // says so on the locales where that is a difference the reader can see.
  changelog: {
    seo: {
      title: 'Changelog — every open-multi-agent release',
      description:
        'Release notes for @open-multi-agent/core: what was added, what changed, what broke, and which package versions shipped in each release.',
    },
    eyebrow: 'Changelog',
    title: 'Every release, and what it changed.',
    lede: 'The full release history of open-multi-agent, newest first — additions, breaking changes, published package versions, and the upgrade notes that go with them.',
    upstreamNote: 'Release notes are published in English by the framework repository and kept verbatim here.',
    jumpTo: 'Releases',
    latest: 'Latest',
    prerelease: 'Prerelease',
    releaseCount: '{count} releases',
    viewOnGitHub: 'This release on GitHub',
    sourceLink: 'All releases on GitHub',
  },

  // Comparison pages (§7.2). Chrome only — the per-framework copy (matrix cells,
  // narrative) lives in src/lib/compare.ts. {name} is interpolated with the
  // competitor's name at render time.
  compare: {
    seo: {
      title: 'open-multi-agent vs LangGraph, CrewAI, Mastra & more',
      description: 'Sourced comparisons against the main AI agent frameworks: orchestration model, deterministic controls, recovery, budgets, and observability.',
    },
    hero: {
      eyebrow: 'compare',
      title: 'How open-multi-agent compares.',
      lede: 'Compare the actual runtime surface, not a one-line category label. Each page covers how the systems orchestrate work, what controls OMA provides, and where each option fits.',
    },
    baseline: {
      eyebrow: 'start with the baseline',
      title: 'Know what OMA ships before comparing it.',
      body: 'OMA routes execution topology, dispatches ready tasks event by event, gates consequential work, and produces inspectable evidence in your own backend.',
      cta: 'See all capabilities',
    },
    hub: {
      pickThem: 'Pick {name} if',
      pickUs: 'Pick open-multi-agent if',
      view: 'Full comparison',
      moreTitle: 'More comparisons',
      moreLede: 'The same full comparison for frameworks and adjacent tools, including single-agent toolkits, RAG stacks, and cloud-vendor SDKs.',
      guide: {
        label: 'decision guide',
        name: 'The best TypeScript multi-agent frameworks in 2026',
        blurb: 'LangGraph, Mastra, Vercel AI SDK, OpenAI Agents, AgentKit, and open-multi-agent side by side: which one fits the workflow you own.',
        cta: 'Read the guide',
      },
    },
    page: {
      eyebrow: 'comparison',
      vsTitle: 'open-multi-agent vs {name}',
      seoTitle: 'open-multi-agent vs {name}: a sourced comparison',
      matrix: { eyebrow: 'at a glance', title: 'Side by side.', dimension: 'Dimension', oma: 'open-multi-agent' },
      capabilities: {
        eyebrow: 'actual capabilities',
        title: 'What open-multi-agent includes.',
        lede: 'OMA is more than goal decomposition and a small dependency count. These are current framework capabilities documented in the project README.',
      },
      howDiffer: { eyebrow: 'mechanism', title: 'How they differ.' },
      whenThemTitle: 'Where {name} fits',
      whenUsTitle: 'Where open-multi-agent fits',
      repoLink: '{name} on GitHub',
      seeAlso: 'Compare with another framework',
      guideLink: 'The best TypeScript multi-agent frameworks in 2026',
      backToHub: 'All comparisons',
    },
  },

  // /compare/claude-dynamic-workflows — a standalone page (NOT a COMPARISONS
  // entry) that captures "claude dynamic workflows" search intent and routes it
  // to OMA. Framing per the repo README's "vs. Claude Code's dynamic workflows"
  // entry: same bet (the model plans the work at runtime), different form factor.
  // GUARDRAILS baked into the copy: never call OMA an "alternative to" dynamic
  // workflows (that word is reserved for LangGraph/Mastra, see seeAlso); never
  // argue who is "more dynamic" (both are model-driven); never assert what
  // dynamic workflows lacks — every "Claude dynamic workflows" cell states only
  // what the official post says it does. Facts verified against
  // claude.com/blog/introducing-dynamic-workflows-in-claude-code (May 2026).
  dynamicWorkflows: {
    seo: {
      title: 'Claude dynamic workflows, self-hosted — open-multi-agent',
      description:
        'Same bet — the model plans the work at runtime. The difference is what you can own, approve, and audit once that orchestration runs inside your own product.',
    },
    hero: {
      eyebrow: 'in context',
      backToHub: 'All comparisons',
      h1: 'Claude dynamic workflows, and open-multi-agent',
      lede: 'In May 2026, Anthropic shipped dynamic workflows in Claude Code: the model plans and orchestrates the work at runtime. open-multi-agent makes the same bet — and because it runs inside your own backend, it also has to answer who approved a consequential action and what you can prove about the run afterwards.',
    },
    cards: {
      dwLabel: 'Claude dynamic workflows',
      dwBody:
        'Model-driven orchestration inside Claude Code. Claude writes its own orchestration scripts and fans out tens to hundreds of parallel subagents in a single session, checking its work before anything reaches you.',
      dwLink: 'Read the announcement',
      omaLabel: 'open-multi-agent',
      omaBody:
        'An MIT-licensed TypeScript library you install into your own backend. The model can plan the work at runtime here too — and consequential actions wait for a durable approval, while the run leaves a record you can verify offline.',
      omaLink: 'Quick Start',
    },
    bet: {
      eyebrow: 'the shared bet',
      title: 'The same bet: the model plans the work.',
      // GUARDRAIL: this section exists to concede the shared premise, not to
      // litigate it. Never argue which is "more dynamic" — both are model-driven.
      body: "Both are model-driven. You don't wire a fixed graph up front — you hand over a goal and the model plans the work at runtime, decomposing it into steps that run in parallel and pulling the results back together. Claude's dynamic workflows do this inside Claude Code; open-multi-agent's coordinator does it in your backend. Same idea — so this page won't argue over which is <em>more dynamic</em>. The useful question is the one that appears when that orchestration becomes part of a product you ship: what do you have to answer for?",
    },
    form: {
      eyebrow: 'the difference',
      title: 'The difference is what you answer for.',
      // GUARDRAIL: every `dw` cell states only what the official announcement
      // says dynamic workflows does. Never write an absence into this column —
      // the OMA cells carry the argument, not a deficit claimed about Claude.
      // Each `oma` cell is backed by code, audited 2026-09-14 against v1.19.0:
      // suspend → orchestrator.ts:2032 + approval/durable.ts (SHA-256 content
      // binding, compare-and-set decisions); verify → journal/verify.ts;
      // receipt → observability/execution-receipt.ts:27 ("Agent output text is
      // deliberately excluded as a source of evidence"); egress →
      // llm/adapter.ts:127.
      intro: "They aren't the same kind of thing. Claude dynamic workflows are a capability inside Claude Code, orchestrating Claude subagents. open-multi-agent is a library you install into a TypeScript backend and point at any provider. Here is how the two line up.",
      th: { dimension: 'Dimension', dw: 'Claude dynamic workflows', oma: 'open-multi-agent' },
      rows: [
        { k: 'Where it runs', dw: 'Inside Claude Code — CLI, desktop, and IDE', oma: 'Your own Node.js backend — installed with npm, no hosted service to adopt' },
        { k: 'What it is', dw: 'A capability of Claude Code', oma: 'An open-source (MIT) library you embed' },
        { k: 'Models', dw: 'Claude subagents', oma: 'Any provider — OpenAI, Anthropic, Gemini, Bedrock, or any local / OpenAI-compatible model' },
        { k: 'The plan', dw: 'Orchestration scripts Claude writes and runs in the session, checking its work before returning', oma: 'A task DAG you can inspect and replay as data — planOnly, createPlanArtifact, runFromPlan' },
        { k: 'Before a consequential action', dw: 'Claude checks its own work before anything reaches you', oma: "A gate can return { action: 'suspend' }: the request persists beside the checkpoint, bound to a SHA-256 hash of exactly what the reviewer saw, and the decision is atomic and first-wins" },
        { k: 'Afterwards', dw: 'Orchestration runs inside a single Claude Code session', oma: 'verifyRun() re-reads the journal cold and offline, checking each block still reproduces from its named source event — and the governance gate is judged on the execution receipt, never on agent answer text' },
      ],
    },
    compose: {
      eyebrow: 'composable',
      title: 'Composable, not just parallel.',
      body: "These aren't mutually exclusive. open-multi-agent speaks the Agent Client Protocol (ACP), so an OMA team can drive external coding agents — including Claude Code itself — as one agent inside the team. The model-planned orchestration you get in Claude Code can become a single node in a larger, provider-neutral run that you own end to end. The permission boundary is worth reading before you rely on it: an ACP child runs outside OMA's per-call tool gate, filesystem sandbox, and egress policy.",
      cta: 'See the ACP integration and permission boundary',
    },
    fit: {
      eyebrow: 'where oma fits',
      title: 'Where open-multi-agent fits.',
      // "does not read agent answer text" is the sharpest true claim on this
      // page: a model can write "reviewed and approved" into its own output, and
      // the governance gate reads none of it (execution-receipt.ts:27, :387).
      body: 'Reach for open-multi-agent when the orchestration has to live inside your own product and you have to answer for it. It is an MIT library you <code>npm install</code> into a Node.js backend, on any provider — cloud, local, or air-gapped. Declare <code>governanceIntent: \'required\'</code> with <code>requiredRoles</code> and the run is judged on its execution receipt: which roles ran, in what order. That gate never reads agent answer text, so a model cannot satisfy it by writing that a reviewer approved. The framework makes no analytics, licence, update, or phone-home request of its own.',
      cta: 'Quick Start',
    },
    // Stated plainly so the page cannot be read as claiming more than the code
    // does. Audited 2026-09-14: the framework ships the approval API and the
    // durable record, not the reviewer-facing product; verifyRun proves lineage
    // and content over the window it can read — there is no hash chain, no
    // signature, and no WORM storage.
    limits: {
      eyebrow: 'what you still build',
      title: 'What the framework does not give you.',
      body: 'The suspend/decide/resume API and the durable record exist; the reviewer UI, the notification, and the escalation path do not — those are yours. There is no authentication, no RBAC, and no tenant model. The run journal is an audit trail, not tamper-evident storage: it has no hash chain, no signature, and no WORM backend, and <code>verifyRun()</code> checks the window it can still read rather than the whole run. Only in-memory and single-file stores ship; anything with cross-process guarantees you write yourself.',
      cta: 'Read the self-hosting boundary',
    },
    seeAlso: {
      eyebrow: 'comparing frameworks?',
      title: 'Looking for a framework alternative?',
      body: 'Weighing orchestration libraries against each other is a different question. See how open-multi-agent compares with LangGraph, Mastra, and the other frameworks.',
      cta: 'All framework comparisons',
    },
    hubCard: {
      label: 'in context',
      name: 'open-multi-agent and Claude dynamic workflows',
      blurb: 'Same bet — the model plans the work. The difference is what you can own, approve, and audit once it runs inside your product.',
      cta: 'Read',
    },
  },

  solutions: {
    seo: {
      title: 'Use cases — AI Agent orchestration in TypeScript',
      description: 'What you can build: parallel LLM calls, goal-driven task DAGs, mixed-model teams, local agents, and orchestration over the Vercel AI SDK.',
    },
    hero: {
      eyebrow: 'use cases',
      title: 'What you can build.',
      lede: 'Common shapes of AI Agent work in TypeScript — each with the mechanism, when it fits, and a full walkthrough with runnable code.',
    },
    hub: { view: 'See how' },
    page: {
      eyebrow: 'use case',
      backToHub: 'All use cases',
      problemEyebrow: 'the problem',
      problemTitle: 'The problem.',
      approachEyebrow: 'the approach',
      approachTitle: 'How open-multi-agent does it.',
      whenEyebrow: 'fit',
      whenTitle: 'When this fits.',
      walkthroughEyebrow: 'walkthrough',
      walkthroughCta: 'Read the full walkthrough, with runnable code',
      relatedCompare: 'Related comparisons',
      seeAlso: 'More use cases',
    },
  },

  // Integration pages. Chrome only — the per-integration copy + code lives
  // in src/lib/integrations.ts.
  integrations: {
    seo: {
      title: 'Integrations — models, OpenTelemetry, and runtime adapters',
      description: 'Connect open-multi-agent to OpenTelemetry, Anthropic, OpenAI, Gemini, DeepSeek, AWS Bedrock, Azure OpenAI, Ollama, and any OpenAI-compatible endpoint.',
    },
    hero: {
      eyebrow: 'integrations',
      title: 'Connect the runtime.',
      lede: 'Extend the orchestration core with observability and external execution, then choose where your agents make model calls.',
    },
    hub: {
      runtimeEyebrow: 'runtime capabilities',
      runtimeTitle: 'Extend the runtime.',
      runtimeLede: 'Connect cross-cutting capabilities without changing the goal-to-DAG orchestration at the center.',
      runtimeCount: 'integrations',
      providersEyebrow: 'model access',
      providersTitle: 'Choose a model provider.',
      providersLede: 'Use one provider across the team or mix models per agent while keeping the same orchestration contract.',
      providersCount: 'providers',
    },
    page: {
      eyebrow: 'integration',
      backToHub: 'All integrations',
      setupEyebrow: 'setup',
      setupTitle: 'A minimal setup.',
      howEyebrow: 'how it fits',
      howTitle: 'How it fits.',
      mixCta: 'Mix providers in one team',
      allProviders: 'All providers & env vars',
      seeAlso: 'Other integrations',
    },
  },
};

export type UiDict = typeof en;
