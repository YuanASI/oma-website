// 简体中文 UI 文案（自定义页）。形状必须与 ./en.ts 完全一致（UiDict = typeof en），
// 缺键即类型错误（pnpm check CI 闸用 tsc 抓——astro build 走 esbuild 不做类型检查，
// 单跑 build 抓不到、会把缺键静默渲染成 undefined）。术语与已上线的中文文档站一致
// （协调器 / 任务 DAG / 目标优先 / 编排 / 智能体 / 模型提供方 …）。
// 保留不译：代码标识符、API 名、URL、包名；第三方背书引用按原文保留。
//
// 版本号不写死在文案里：需要点名当前版本的字符串接收 ReleaseRef 并插值，实参由
// src/lib/release.ts 从 changelog 集合派生（scripts/check-version-drift.mjs 是 CI 闸）。
// 描述"某个版本引入了什么"的句子（能力清单、示意图内容）则连插值也不做——换个数字
// 只会把旧描述重新标上新版本。
import type { UiDict } from './en';

export const zh: UiDict = {
  nav: {
    brandAria: 'Open Multi-Agent 首页',
    capabilities: '能力',
    docs: '文档',
    useCases: '应用场景',
    whyOma: '为什么选择 OMA',
    resources: '资源',
    architecture: '架构',
    examples: '示例',
    showcase: '案例',
    blog: '博客',
    changelog: '更新日志',
    compare: '对比',
    solutions: '用例',
    integrations: '集成',
    forCompanies: '企业服务',
    capabilityCols: { build: '构建', operate: '可靠运行' },
    capabilityMenu: {
      overview: { title: '能力总览', desc: (r) => `完整的 ${r.minor} 运行时能力面` },
      orchestration: { title: '多智能体编排', desc: '从目标自动规划任务 DAG，也支持显式任务图' },
      routing: { title: '路由与治理', desc: '执行模式、策略、审批与运行凭证' },
      scheduling: { title: '调度与派发', desc: '事件驱动 DAG、任务要求与任务级结果' },
      models: { title: '模型与提供方', desc: '云端、本地及 OpenAI 兼容选项' },
      tools: { title: '工具与 MCP', desc: '默认拒绝的工具权限与外部系统接入' },
      externalAgents: { title: '外部智能体', desc: '通过 ACP 接入 Claude Code 等 CLI' },
      evaluation: { title: '评估', desc: 'EvalSet、Scorer、报告与 CI 质量闸门' },
      observability: { title: '可观测性', desc: 'TraceStore、Run Viewer 与 OpenTelemetry' },
      reliability: { title: '可靠性与控制', desc: '预算、审批、重试、超时与检查点' },
      allCapabilities: '全部能力',
      allIntegrations: '全部集成',
    },
    whyOmaDesc: {
      compare: '与主流多智能体框架逐项对比',
      showcase: '真实项目、团队与采用案例',
    },
    resourcesDesc: {
      blog: '工作流实操、实测记录与框架选型指南',
      changelog: '每个版本改了什么，按时间倒序',
    },
    useCasesCols: { solutions: '解决方案', examples: '示例' },
    viewAllSolutions: '全部解决方案',
    stars: 'Star',
    toggleThemeAria: '切换浅色/深色主题',
    toggleThemeTitle: '切换主题',
    menuAria: '菜单',
  },

  langSwitcher: {
    toAria: '切换到 {lang}',
  },

  footer: {
    blurb: '所有权、审批权、审计权，<br />归于使用 Agent 的组织。',
    product: { head: '产品', capabilities: '能力', useCases: '应用场景', integrations: '集成', faq: '常见问题' },
    resources: { head: '资源', docs: '文档', architecture: '架构', examples: '示例', showcase: '案例', compare: '对比', frameworksGuide: 'TypeScript 框架选型', blog: '博客', changelog: '更新日志' },
    project: { head: '项目', github: 'GitHub', npm: 'npm', mitLicense: 'MIT 许可证', llmsTxt: 'llms.txt', rss: 'RSS' },
    resourcesEnterprise: '企业服务',
    legal: { about: '关于', contact: '联系', privacy: '隐私', terms: '条款' },
    mitLicensed: 'MIT 许可 · @open-multi-agent',
    // 维护方署名：自定义页页脚右下角，以及文档页脚法务链接行的末尾。拆成三段而非
    // 一整句，是因为公司名在中文句子中间（「由 X 维护」）、在英文句子末尾，固定的
    // 「前缀 + 链接」拼法两边都放不下。链接地址不写进字典——两处页脚统一走
    // yuanasiHref(locale, 'footer') 解析。
    maintainedBy: {
      before: '由',
      name: '深圳元定义科技有限公司（YuanASI）',
      after: '维护',
    },
  },

  // /zh/about、/zh/privacy、/zh/terms —— 三个信任页。页面上的每条陈述都可以
  // 对仓库、线上站点或本站 <head> 实际加载的脚本核实，不写愿景式表述。
  // sections[].body 经 set:html 渲染，可内嵌链接。
  legal: {
    lastUpdated: '最后更新',
    about: {
      seo: {
        title: '关于 —— Open Multi-Agent',
        description: 'Open Multi-Agent 由谁开发和维护、项目如何维持运转、以及联系方式。一个 MIT 许可的 TypeScript 多智能体编排框架。',
      },
      eyebrow: '关于',
      title: '关于 Open Multi-Agent。',
      lede: '一个 MIT 许可的 TypeScript 多智能体编排框架，以及维护它的人。',
      sections: [
        {
          h: '这是什么',
          body: [
            'Open Multi-Agent（OMA）是一个 TypeScript 原生的多智能体运行框架。你交给它一个目标或一张显式任务 DAG，协调器完成分解、让多个智能体并行执行，并返回可追溯、可断点续跑的运行结果。它跑在你自己的环境里——云端模型、本地模型，或完全离线。',
            '运行时以 <code>@open-multi-agent/core</code> 发布在 npm，采用 MIT 许可。开发过程在 GitHub 上公开进行：issue、发布记录和完整提交历史都可查。',
          ],
        },
        {
          h: '由谁维护',
          body: [
            'OMA 由深圳元定义科技有限公司（YuanASI）维护，公司创始人 Jack Chen 担任主要维护者，同时接受社区贡献——本页构建时，仓库共有 {contributors} 位贡献者、{stars} 个 star。',
            '项目没有基金会背书，也不是某家风险投资公司的产品线。技术方向通过公开的 GitHub issue 和发布记录确定。',
          ],
        },
        {
          h: '如何维持运转',
          body: [
            '本站没有广告、没有软文位，也不做基于数据的变现。框架在 MIT 许可下免费使用，今后也是如此。',
            '同一家公司为需要按期落地 OMA 的团队提供付费交付、集成与技术支持。这是项目的经济来源——开源项目本身保持非商业化。',
          ],
        },
        {
          h: '联系方式',
          body: [
            '缺陷反馈、功能建议和技术问题，请在 <a href="https://github.com/open-multi-agent/open-multi-agent/issues">GitHub</a> 提 issue 或发起 discussion——这是主要渠道，且回答对所有人可检索。',
            '商业交付与咨询请访问 <a href="https://yuanasi.com">yuanasi.com</a>，也可以直接发邮件至 <a href="mailto:jack@yuanasi.com">jack@yuanasi.com</a>。',
          ],
        },
      ],
    },
    contact: {
      seo: {
        title: '联系 —— Open Multi-Agent',
        description: '如何联系 Open Multi-Agent 的维护者：缺陷提 GitHub issue，使用问题去 Discussions，安全问题与商业交付走邮件。',
      },
      eyebrow: '联系',
      title: '联系我们。',
      lede: '什么问题走什么渠道，以及发出之后会发生什么。',
      sections: [
        {
          h: '缺陷与功能建议',
          body: [
            '请在 <a href="https://github.com/open-multi-agent/open-multi-agent/issues">GitHub</a> 提 issue。附上 OMA 版本、你使用的模型供应商，以及能复现问题的最小代码片段——这通常决定了问题是被直接修复，还是要先来回澄清好几轮。',
            '缺陷处理在公开渠道进行，队列公开可见，你可以看到自己的报告前面还排着哪些工作。开源项目本身不提供支持 SLA。',
          ],
        },
        {
          h: '使用问题',
          body: [
            '请到 <a href="https://github.com/open-multi-agent/open-multi-agent/discussions">GitHub Discussions</a> 提问，而不是发邮件——那里的回答对下一个遇到同样问题的人是可检索的。',
            '大部分内容文档里已经写了：<a href="/zh/getting-started/introduction/">介绍</a>讲清运行模型，<a href="/zh/getting-started/quick-start/">快速开始</a>跑通第一次运行，<a href="/zh/reference/cli/">CLI 参考</a>说明 <code>oma</code> 命令，<a href="/zh/examples/">示例</a>提供可直接运行的配方。',
          ],
        },
        {
          h: '安全问题',
          body: [
            '如果你认为发现了运行时的安全漏洞，请发邮件至 <a href="mailto:jack@yuanasi.com">jack@yuanasi.com</a>，主题中注明 <code>security</code>，不要直接开公开 issue——这样可以在细节公开之前先把修复发出去。',
          ],
        },
        {
          h: '商业交付与支持',
          body: [
            '付费实施、集成与技术支持由维护 OMA 的深圳元定义科技有限公司（YuanASI）承接——见 <a href="https://yuanasi.com">yuanasi.com</a>，直接发邮件至 <a href="mailto:jack@yuanasi.com">jack@yuanasi.com</a>，或通过 <a href="https://wa.me/8613760249135">WhatsApp</a> 联系；站内「企业服务」入口中也附有微信二维码。无论是否走商业渠道，框架本身都保持 MIT 许可、免费使用。',
          ],
        },
        {
          h: '其他',
          body: [
            '媒体采访、分享邀约，以及不属于以上任何一类的事情：<a href="mailto:jack@yuanasi.com">jack@yuanasi.com</a>。项目没有工单系统——GitHub、这个邮箱，以及商务咨询用的 WhatsApp 就是全部入口。',
          ],
        },
      ],
    },
    privacy: {
      seo: {
        title: '隐私 —— Open Multi-Agent',
        description: 'open-multi-agent.com 收集什么、不收集什么：自托管的无 Cookie 分析、面向中国大陆读者的百度统计，无账号体系，无广告网络。',
      },
      eyebrow: '隐私',
      title: '隐私说明。',
      lede: '本站统计了什么、没有统计什么，以及哪些第三方会接触到数据。',
      sections: [
        {
          h: '简要结论',
          body: [
            '这是一个静态文档站点。没有账号、没有登录、没有表单，也没有邮件订阅。你在此处的浏览行为不与任何身份关联，数据不出售、不提供给数据经纪商。',
            '页面上运行三套分析工具，包括其中会设置 Cookie 的那一套，均列明如下。',
          ],
        },
        {
          h: '第一方分析',
          body: [
            '页面访问量由 <a href="https://github.com/benvinegar/counterscale">Counterscale</a> 统计，由我们自托管在 <code>insights.open-multi-agent.com</code>。它不使用 Cookie，只保存聚合数据——页面路径、来源、国家/地区、浏览器、设备类型，以及首页某个行动按钮被点击时的名称。不设置 Cookie，不在多次访问间保留标识符，也不会跨站点追踪你。',
          ],
        },
        {
          h: 'A7s（试用中）',
          body: [
            '在与 Counterscale 对比期间，页面访问也会由 <a href="https://a7s.ai/">A7s</a> 统计。A7s 是新加坡 RAPHAEL AI PTE. LTD. 运营的托管分析服务，在本站以无 Cookie 模式运行，不在你的浏览器里保存任何东西。每次访问会发送页面地址、来源地址、窗口宽度、浏览器是否自报为自动化程序，以及首页某个行动按钮被点击时的名称；你点击外部链接时会记录该链接地址，离开页面时会记录你向下滚动到的位置和页面可见的时长。国家/地区、浏览器和设备由 A7s 在服务端判断；你的 IP 地址只被短暂用于区分同一天内的访客，不会保存。数据保存在 A7s 位于美国的服务器上，适用 <a href="https://a7s.ai/privacy">A7s 的隐私政策</a>。',
            '若不希望被统计，可在浏览器或广告/追踪拦截工具中屏蔽 <code>a7s.ai</code>——本站在没有它的情况下功能不受影响。',
          ],
        },
        {
          h: '百度统计',
          body: [
            '页面同时加载百度统计（<code>hm.baidu.com</code>），用于衡量中国大陆读者的触达情况——第一方统计脚本在该网络环境下往往无法访问。与 Counterscale 不同，百度统计<strong>会设置 Cookie</strong>，访问数据在百度的基础设施上处理，适用<a href="https://www.baidu.com/duty/">百度自身的隐私条款</a>。',
            '若不希望被统计，可在浏览器或广告/追踪拦截工具中屏蔽 <code>hm.baidu.com</code>——本站在没有它的情况下功能不受影响。',
          ],
        },
        {
          h: '托管与服务器日志',
          body: [
            '本站由 Cloudflare Pages 提供服务。与任何 CDN 一样，Cloudflare 会处理请求元数据——IP 地址、User-Agent、时间戳——用于分发页面和防范滥用。该处理行为适用 <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare 的隐私政策</a>。',
          ],
        },
        {
          h: '本站不做的事',
          body: [
            '不接入广告网络，不使用重定向广告像素，不做会话录制或热力图，不引用第三方字体或脚本 CDN（网页字体自托管，从本域名分发），不做跨站画像。',
          ],
        },
        {
          h: '疑问反馈',
          body: [
            '隐私相关问题可通过 <a href="https://github.com/open-multi-agent/open-multi-agent/issues">GitHub issue</a> 提出。若本页描述与站点实际加载的内容不再一致，这属于缺陷，欢迎反馈。',
          ],
        },
      ],
    },
    terms: {
      seo: {
        title: '条款 —— Open Multi-Agent',
        description: 'open-multi-agent.com 使用条款：软件采用 MIT 许可，文档按现状提供，对比页面涉及的第三方名称归各自所有者。',
      },
      eyebrow: '条款',
      title: '使用条款。',
      lede: '此处包含两件相互独立的事：软件的许可，以及本网站的使用条款。',
      sections: [
        {
          h: '关于软件',
          body: [
            'Open Multi-Agent 运行时及仓库发布的所有包均采用 MIT 许可。以<a href="https://github.com/open-multi-agent/open-multi-agent/blob/main/LICENSE">仓库中的 LICENSE 文件</a>为准，本页内容不对其作出修改、限缩或补充。',
          ],
        },
        {
          h: '关于本网站',
          body: [
            '本站的文档、博客、对比页面和示例供参考使用。你可以引用和转述其中内容（包括在 AI 生成的回答中），请附上原页面链接。',
          ],
        },
        {
          h: '按现状提供',
          body: [
            '本站内容不附带任何形式的担保。版本号、基准数据、能力对照表和竞品对比反映的是特定时间点的情况，可能随上游项目演进而过时。任何作为关键依据的信息，请在投入生产前对当前源头复核。',
          ],
        },
        {
          h: '第三方',
          body: [
            '对比页面和集成页面会提及其他项目和产品。相关名称与商标归各自所有者，引用不意味着任何方向上的关联或背书。对于从本站链出的外部站点内容，我们不承担责任。',
          ],
        },
        {
          h: '条款变更',
          body: [
            '本站跟随一个持续开发中的项目，内容与本条款都会调整。以本页当前展示的版本为准。',
          ],
        },
      ],
    },
  },

  enterpriseCta: {
    eyebrow: '企业服务',
    title: '要把它用到生产环境？',
    body: 'open-multi-agent 采用 MIT 许可、可自行免费运行。当你需要在期限内交付、集成，或获得支持时，元定义科技（YuanASI）提供商业交付与支持。',
    button: '企业服务',
  },

  taskStatus: {
    done: '完成',
    running: '运行中',
    queued: '排队',
    failed: '失败',
    skipped: '跳过',
    statusPrefix: '状态：',
    badge: { stable: '稳定', live: '运行', error: '报错' },
  },

  landing: {
    seo: {
      title: 'Open Multi-Agent：开源 TypeScript 多智能体框架',
      description: '自托管的 TypeScript 多智能体运行时：关键操作要等一条持久化、防篡改的审批，每次运行都留下一份可离线逐字节核验的记录。',
    },
    hero: {
      eyebrow: '开源自托管的 TypeScript Agent 运行时',
      h1: 'Agent 的所有权、审批权与审计权，',
      h1Accent: '归于使用它的组织。',
      subtitle: '关键操作要等一条持久化、防篡改的审批，每次运行留下一份可离线逐字节核验的记录。',
      meta: ['端云模型混用', 'MIT 许可'],
      trust: { stars: 'GitHub Star', contributors: '贡献者', releases: '发布次数', license: '许可证' },
      fullScript: '完整脚本',
      decomposesInto: '拆解为',
      parallel: '并行',
      afterDeps: '{count} 个完成后',
      runReal: '真实运行',
      runTasks: '个任务',
      runIdLabel: 'run',
      replay: '重放',
    },
    copy: '复制',
    copied: '✓ 已复制',
    copyFailed: '复制失败，请手动选择并复制。',
    sectionWhy: {
      eyebrow: '为什么选 OMA',
      title: '掌控这次运行，并留下证据。',
      sub: '让高影响操作等一条持久化的决定，用运行自己的事件回头核验它，声明它必须经过的角色——而这一切都跑在你自己的基础设施上。',
    },
    why: [
      {
        tag: '审批 → 挂起',
        title: '让高影响操作等一条持久化的决定。',
        desc: '在各自的边界为计划、就绪任务或高影响工具调用设闸。返回 { action: \'suspend\' }，请求就与检查点一同持久化，并绑定到审阅者所见内容的哈希，直到另一个进程作出决定。',
        proof: "onPlanReady · onToolCall · { action: 'suspend' } · decideApproval · restore",
        ref: '/reference/durable-approvals/',
        refLabel: '打开持久化审批',
      },
      {
        tag: '记录 → 核验',
        title: '用运行自己的事件回头核验它。',
        desc: '开启运行事件日志后，模型看到的每个块、每次工具调用与结果、每次上下文重写都会被记录。verifyRun() 冷读、离线地把它读回来，核对每个块是否仍能从它指名的源事件逐字节复现；已被淘汰的窗口报告为 inconclusive，而不是失败。',
        proof: 'RunJournal · verifyRun · inconclusive · EvalSet',
        ref: '/reference/run-journal/',
        refLabel: '打开运行事件日志',
      },
      {
        tag: '声明 → 治理',
        title: '指名一次运行必须经过的角色。',
        desc: "用 governanceIntent: 'required' 配 requiredRoles 声明，运行就依据它的 execution receipt 受判定：哪些角色跑了、以什么顺序。这道闸从不读取智能体的答案文本，判定结论也不会改写 result.success——一次运行可以成功，同时报告 unsatisfied。",
        proof: "governanceIntent · requiredRoles · requiredOrder · governanceConclusion",
        ref: '/reference/tool-configuration/',
        refLabel: '打开治理角色声明',
      },
      {
        tag: '你的环境',
        title: '跑在数据所在的地方。',
        desc: '不上报遥测，没有托管控制面：一个没有 OMA 后端、也没有账号的库。云端、本地或气隔模型，用你的凭证，只有三个运行时依赖。工具默认拒绝，出网策略约束内置适配器，Claude Code、Codex 或 Gemini CLI 通过 ACP 加入同一张 DAG。',
        proof: '工具默认拒绝 · egressPolicy · ShellExecutor · ACP',
        ref: '/reference/egress-policy/',
        refLabel: '打开出网策略',
      },
      {
        tag: '规划 → 路由',
        title: '图可以你自己写，也可以让它被规划出来。',
        desc: 'runAgent() 跑单个智能体，runTasks() 执行你写好的任务图。若改为把目标交给 runTeam()，一个可选的协调器会规划出可审阅的任务 DAG；下游任务在依赖一完成就派发，没有轮次屏障。',
        proof: 'runAgent · runTasks · runTeam · onTaskDispatch · requires',
        ref: '/reference/execution-routing/',
        refLabel: '查看执行路由',
      },
      {
        tag: '恢复 → 修订',
        title: '从最近的安全边界恢复，修订尚未执行的部分。',
        desc: 'restore 从最近的安全边界恢复，回放已提交的工具结果而不是重跑。开启可修复模式后，经校验的 PlanPatch 会修订图中尚未执行的部分。',
        proof: "checkpoint · toolCallId · recovery.mode: 'repairable' · PlanPatch · maxCostBudget",
        ref: '/reference/adaptive-recovery/',
        refLabel: '打开自适应恢复',
      },
    ],
    whyViewer: {
      eyebrow: '运行证据',
      title: '把整次运行离线读回来。',
      body: '离线 Run Viewer 把一次已完成的运行变成可复查的证据，全程不涉及任何托管的 OMA 服务。开启运行事件日志后，verifyRun() 还能仅凭日志里的事件逐字节再核一遍同一次运行——对已被淘汰的窗口，它报告 inconclusive，而不是报告通过。',
      points: ['任务 DAG 与承担者', '模型、提供方、token 与成本汇总', '工具调用、状态与安全证据详情', '记录日志的运行：每一次适配器调用与模型看到的每一块内容'],
      link: '打开可观测性参考',
    },
    dashboard: {
      caption: '而当真的出岔子时，离线 Run Viewer 可以回放已完成的运行：任务 DAG，以及每个任务的承担者、模型与提供方、token 与成本汇总、工具调用次数和安全证据详情。',
      obsLink: '可观测性',
      imgAlt: '离线 Run Viewer 正在回放一次已完成的团队运行，展示任务 DAG，以及每个任务的承担者、模型、提供方、token、成本、工具调用与状态详情。',
    },
    sectionEvidence: {
      eyebrow: '场景 · 技术栈 · 采用证据',
      title: '它适合哪些场景，又有谁在用。',
      sub: '从工作流出发，确认它能嵌入你的后端，再直接查看实时采用数据和开源生态项目。',
      fullShowcase: '浏览完整案例',
    },
    sectionBuild: {
      eyebrow: '应用场景',
      title: '三个工作流，三种编排选择。',
      sub: '选定结果，打开示例，直接运行。',
      seeCode: '查看代码',
      viewAll: '浏览全部示例',
    },
    builds: {
      'adaptive-customer-support': { primitive: '目标驱动 · runTeam()', scenario: '客服 · 升级处理', title: '自适应客服', desc: '协调器为物流或账单升级问题挑选所需的专职智能体，再综合它们的证据。', outcome: '一份围绕实际目标、有依据的回复。' },
      'contract-review-dag': { primitive: '显式 DAG · runTasks()', scenario: '法务运营 · 审查', title: '合同审查', desc: '条款只提取一次，合规检查与摘要并行，完成后再生成通知。', outcome: '一份支持步骤级重试的完整 Markdown 审查。' },
      'incident-postmortem-dag': { primitive: '显式 DAG · runTasks()', scenario: 'SRE · 运维', title: '事故复盘', desc: '三项调查并行开始，再汇入根因假设与复盘报告。', outcome: '一份可追溯、带时长与 token 成本的 Markdown 报告。' },
    },
    sectionProof: {
      eyebrow: '采用情况',
      title: '开源，数字实时来自仓库。',
      sub: '仓库数字与三个真实项目，每一项都可核验。',
      liveTag: '实时 · 同步自 registry',
      watchMention: '观看提及片段',
      stats: { stars: 'Star', forks: 'Fork', contributors: '贡献者', latestRelease: '最新版本', license: '许可证' },
    },
    sectionFaq: {
      eyebrow: '常见问题',
      title: 'TypeScript 运行时如何表现。',
      sub: '最常被问到的问题，直接回答。完整参考在文档里。',
      viewAll: '查看全部问题',
    },
    faqs: [
      // 开篇位：可核验的记录是上游 #604 主推三支柱之二，此前 FAQ 里完全没有。
      // 每条声称都对照 /reference/run-journal/ 核过：逐字节复现（:182）、
      // 被淘汰窗口报 inconclusive 而非通过/失败（:200、:219）、
      // 「验证的是窗口而不是整次运行」（:224）。
      { q: '怎样证明智能体到底做了什么？', a: '开启运行事件日志：它以仅追加的方式记录模型看到的每个块、每次工具调用与结果，以及每次上下文重写。verifyRun() 随后冷读、离线地把这份日志读回来，核对每个块所指名的那个事件是否真的能逐字节复现它。若某个块指名的事件落在可读窗口之外，会被报告为 inconclusive，而不是算作通过或失败。它审计的是可读窗口内的来源链路，而不是整次运行；execution receipt 与离线 Run Viewer 则从拓扑层面覆盖同一次运行。' },
      { q: '怎样防止一次多智能体运行失控？', a: '分层控制，全部可选开启。onPlanReady 为计划设闸，onTaskDispatch 为一个就绪任务设闸（或用 onApproval 保留旧式整轮审批），onToolCall 可要求确认一次高影响操作。声明式治理会在执行后验证必要角色与顺序；runConsensus 与循环检测再补上结果和行为检查。这些闸门中的任何一个都可以返回 { action: \'suspend\' }，把请求持久化，改在另一个进程里做决定。' },
      { q: '协调器如何把目标变成 DAG？', a: '先规划，再执行。协调器把目标拆成任务、推断依赖，产出一张有向无环图。独立任务并行运行，有依赖的任务等待输入。传入 planOnly 可以先审阅这张图。' },
      { q: '同一个团队里的智能体能用不同的模型提供方吗？', a: '可以。每个智能体声明自己的模型，一个团队可以混用云端模型、自托管端点和本地 Ollama 实例。协调器把任务路由给智能体，模型随之确定。' },
      { q: '工具是如何暴露给智能体的？', a: '默认拒绝。智能体只拥有它在 tools 数组里显式列出的工具，其余一律不可用。外部系统通过 MCP 服务器接入，遵循同样的按需授权约定。' },
      { q: '某个节点失败了会怎样？', a: '错误可能是暂时的就重试，否则标为 FAILED。预算耗尽、输入格式错误、主动取消和不可重试的客户端错误会跳过重试。FAILED 节点会挂起它的下游，独立分支继续运行。开启 recovery.mode: \'repairable\' 后，Replanner 可以修订尚未执行的部分，而不是原样带着往下走。' },
      { q: '怎样给一次运行的成本设上限？', a: '用 maxCostBudget 配合你自己的 estimateCost 价格表。OMA 在整次运行中累计估算成本，越过上限就停止后续调用。检查发生在回合与任务边界，最多多出一个模型回合。maxTokenBudget 以同样方式限制 token，modelRouting 可以让叶子任务用更便宜的模型。' },
      { q: '它是流式的，还是只在最后返回？', a: '都支持。你可以在 DAG 逐步填充时流式输出 token 和节点状态变化，也可以直接 await runTeam()，在图解析完成后拿到一个带类型、经 schema 校验的结果对象。' },
      { q: 'open-multi-agent 和 Claude Code 的动态工作流是什么关系？', a: '两者押的是同一个赌注：让模型在运行时规划工作，而不是你去接一张固定的图。Claude 的动态工作流跑在 Claude Code 内部，Claude 自己写编排脚本，在一次会话里扇出并行的子智能体。open-multi-agent 把同样的目标到任务 DAG 的思路嵌进你自己的 Node.js 后端，作为一个 MIT 库运行在任意提供方上，并把计划保留为可检视、可重放的数据。两者也能组合：通过 ACP，一个 open-multi-agent 团队甚至可以把 Claude Code 本身当作它的一个智能体来运行。' },
      { q: '我们没有技术团队，怎么把它用到生产环境？', a: '由元定义科技（YuanASI）替你交付。我们界定用例、在 OMA 之上搭建智能体团队、对接你的系统，并在上线后提供支持。框架本身保持 MIT 许可，可以免费自行运行。联系方式：yuanasi.com、邮箱或 WhatsApp。' },
    ],
    endorse: {
      eyebrow: '被提及',
      quote: 'A brilliant TypeScript-native multi-agent orchestration framework.',
      cite: 'GithubAwesome · 58K subscribers · GitHub Trending Monthly #6',
      imgAlt: '在 YouTube 观看 GithubAwesome 的 GitHub Trending Monthly #6，画面停在 open-multi-agent 的 GitHub 仓库（6k stars）。',
    },
    ctaFinal: {
      eyebrow: '开始上手',
      title1: '第一支团队，一条命令。',
      title2: '本地运行，无需注册。',
      quickStart: '快速开始',
      aiSdk: '在用 Vercel AI SDK？OMA 可直接驱动 60+ AI SDK 提供方',
    },
  },

  examples: {
    seo: {
      title: '示例 — Open Multi-Agent',
      description: '按目标浏览全部 Open Multi-Agent 示例：从这里开始、场景实例、编排、生产控制、技术栈集成，以及紧凑的模型 / 提供方目录。',
    },
    hero: {
      eyebrow: '示例',
      title: '用 OMA 能搭出什么。',
      lede: '直接来自仓库、可直接运行的实例——每一个都围绕它解决的问题来组织。按你想搭的东西浏览，然后打开源码。',
    },
    openExample: '打开示例',
    moreInGoal: '这个目标下的更多示例',
    advancedComposition: '进阶组合',
    goalNav: { label: '按目标浏览', examples: '个示例' },
    formats: { script: '脚本', 'multi-file': '多文件', app: '应用' },
    levels: { beginner: '入门', intermediate: '进阶', advanced: '高级' },
    goals: {
      'start-here': {
        eyebrow: '从这里开始',
        title: '先掌握三种运行方式。',
        sub: '掌握单个 Agent、协调器规划的团队和显式任务 DAG，再进阶组合混合模型池。',
      },
      'use-case-recipes': {
        eyebrow: '场景实例',
        title: '从你要解决的问题出发。',
        sub: '覆盖客服、运营、研究、会议、安全等具体结果的完整工作流。',
      },
      orchestration: {
        eyebrow: '编排',
        title: '选择工作应该如何流动。',
        sub: '可复用的协调模式：并行处理、任务交接、共识、依赖，以及跨模型推理。',
      },
      'production-controls': {
        eyebrow: '生产控制',
        title: '给一次运行加上边界。',
        sub: '在工作流进入生产前加入 schema、重试、评估、预算、工具闸门、计划重放与可观测性。',
      },
      'connect-your-stack': {
        eyebrow: '连接你的技术栈',
        title: '把 OMA 嵌进你已经在用的系统。',
        sub: '连接服务器、MCP 工具、记忆、AI SDK 应用、外部编码 Agent 与链路追踪设施。',
      },
    },
    modelsProviders: {
      eyebrow: '模型 / 提供方',
      title: '让同一支团队运行在你的模型栈上。',
      sub: '来自 catalog 的紧凑目录，覆盖 provider adapter、OpenAI 兼容端点与本地模型配置。',
      local: '本地',
      compatible: '兼容',
    },
    unavailable: {
      title: '同步 catalog 暂时不可用。',
      desc: '已提交的 snapshot 未通过校验，因此页面不会静默显示一份残缺或手工维护的列表。',
    },
    footPre: '由已校验的 catalog 在固定的 ',
    footCode: 'Framework commit',
    footPost: ' 上生成；每条 catalog entry 都恰好出现一次。',
    browseAll: '在 GitHub 上浏览全部',
    // 单个实例详情页（/zh/examples/<slug>/）。仅壳文案——实例标题、描述、源码、
    // 运行命令在所有语言下都保持英文（从上游文件解析，和索引 blurb 一致）。
    detail: {
      backToIndex: '← 全部示例',
      goals: {
        'start-here': '从这里开始',
        'use-case-recipes': '场景实例',
        orchestration: '编排',
        'production-controls': '生产控制',
        'connect-your-stack': '连接你的技术栈',
      },
      exampleLabel: '示例',
      apisUsed: 'OMA API',
      linesLabel: '行',
      runTitle: '运行',
      runNote: '在仓库的克隆里运行这个文件：',
      prereqsTitle: '前置条件',
      providerNote: 'OMA 与 provider 无关——这个示例按上面的 key 编写，但你也可以用 OpenAI、Gemini、Groq 等任意 provider 运行。',
      providerLink: '全部 provider',
      sourceTitle: '完整源码',
      sourceNote: '完整示例，从固定的 Framework commit 同步。',
      viewOnGithub: '在 GitHub 查看 / 编辑',
      relatedTitle: '相关示例',
      relatedNote: '同一目标下的更多示例。',
      learnTitle: '学习相关概念',
      learnQuickStart: '快速开始',
      learnDocs: '文档',
      browseAll: '全部示例',
      seoTitleSuffix: ' — Open Multi-Agent 示例',
      // 按 slug 的中文覆盖：标题 + 描述。代码、API 名、运行命令、源码保持英文；
      // 未列出的例子回退到英文（en 源）。忠实翻译上游描述，不曲解例子行为。
      recipes: {
        'express-customer-support': {
          title: 'Express 客服 API',
          intent: '一条 Express REST API 把 OMA 的显式 runTasks() DAG 放在 POST /tickets 后面；每次请求依次完成分类、回复起草与 QA 复核，并返回结构化 JSON。',
        },
        'contract-review-dag': {
          title: '合同审查 DAG（步骤级重试）',
          intent: '用 runTasks() 演示 DAG 任务编排 + 步骤级重试。场景：由 4 个任务组成 DAG 的合同审查流水线。',
        },
        'competitive-monitoring': {
          title: '竞品监控（多源聚合 + 矛盾检测）',
          intent: '三个并行的来源智能体从本地 JSON fixtures 抽取数据、各自处理带 { claim, date, source_url, confidence } 的论断；聚合器跨来源交叉核对、识别重复、标记矛盾，输出结构化 Markdown 报告；并计时校验并行执行须低于串行总和的 70%。',
        },
        'meeting-summarizer': {
          title: '会议纪要生成器（并行后处理）',
          intent: '三个专职智能体对同一份会议转录做 fan-out；用 Zod schema 产出结构化的待办项与情绪；计时对比并行墙钟时间 vs 各智能体耗时之和；聚合器合并成单份 Markdown 报告。',
        },
        'incident-postmortem-dag': {
          title: '事故复盘 DAG（并行 fan-out）',
          intent: '演示 DAG 任务编排：三个独立的根任务从 t=0 起并行 fan-out，最后汇总成一份事故复盘文档。',
        },
        'structured-output': {
          title: '结构化输出',
          intent: '演示 AgentConfig 上的 outputSchema：智能体的回复会被自动解析为 JSON 并按 Zod schema 校验；校验失败时框架带着错误反馈重试一次。',
        },
        'personalized-interview-simulator': {
          title: '个性化面试模拟器（面试官 + 观察者）',
          intent: '有状态的面试官智能体用 Agent.prompt() 跨轮对话；无状态的观察者智能体在每轮之间读取完整转录上下文；在 runTeam() / runTasks() 之外手动注入 SharedMemory 与 prompt；用 readline 在应用层处理人工输入；面试循环结束时用 Zod 产出结构化复盘。',
        },
        'multi-model-team': {
          title: '多模型团队（自定义工具）',
          intent: '在同一个团队里混用 Anthropic 与 OpenAI 模型；用 defineTool() + Zod schema 定义自定义工具；用自定义 ToolRegistry 构建能使用这些工具的智能体；运行一个用到这些工具的团队目标。',
        },
        'fan-out-aggregate': {
          title: 'Fan-Out / 聚合（MapReduce）模式',
          intent: 'fan-out：把同一个问题并行发给 N 个「分析师」智能体；聚合：一个「综合者」智能体读取所有分析结果、产出平衡的最终报告；用 AgentPool + runParallel() 做并发 fan-out；无需工具——纯 LLM 推理以聚焦模式本身。',
        },
        'narrative-puzzle-hint-arbitration': {
          title: '叙事解谜提示仲裁（多源冲突消解 + 安全否决）',
          intent: '多源提示仲裁，配一个位于生成循环之外的外部安全否决。',
        },
        'research-aggregation': {
          title: '多源研究聚合',
          intent: '用 runTasks() 演示显式依赖链：三个分析师智能体并行、各自独立研究同一主题；通过 dependsOn 建立依赖链，综合者等所有分析师完成；自动共享记忆——智能体输出经框架流向下游智能体。',
        },
        'translation-backtranslation': {
          title: '翻译 + 回译质量校验（跨模型）',
          intent: '智能体 A 用 Claude 把英文译成目标语言；智能体 B 用另一家 provider 回译成英文；智能体 C 比对原文与回译、标记语义漂移；用 Zod schema 产出结构化结果。',
        },
        'paper-replication-triage': {
          title: '论文复现分诊（多源证据调和）',
          intent: '各来源专属智能体审查不同的证据快照、而非同一份 PDF；runTasks() DAG：并行来源审查 → 依赖它们的复现规划器；共享记忆 / 依赖上下文把上游 JSON 带进规划器；预置的冲突迫使规划器调和论文论断与产物；mock 的来源快照会被标记，SOURCE_MODE=live 则走 Asta + GitHub。',
        },
        'cost-tiered-pipeline': {
          title: '成本分层流水线',
          intent: '把同一条四阶段 runTasks() 流水线跑两次；在一条流水线内给每个智能体分配不同模型；通过 onTrace 采集各模型的 token 用量；按各 provider 的模型定价估算美元成本。',
        },
        'plan-replay': {
          title: '固定并回放协调器计划',
          intent: '演示 planOnly + createPlanArtifact + runFromPlan：让协调器把目标分解一次、序列化成可 diff 的 JSON 产物，之后无需再调用协调器就能回放完全相同的任务图。任务 id、依赖、指派、描述与执行配置（memoryScope、重试设置）都被保留，所以回放的图与评审过的一致，而不是被 LLM 重新分解。',
        },
        'multi-perspective-code-review': {
          title: '多视角代码评审',
          intent: '依赖链：生成器产出代码，三个评审者依赖它；并行执行：安全、性能、风格三个评审者并发运行；结构化输出：综合者返回经 Zod 校验的问题清单；共享记忆：每个智能体的输出由框架自动存储并注入下游智能体的 prompt。',
        },
        'agent-handoff': {
          title: '通过 delegate_to_agent 的同步智能体交接',
          intent: '在 runTeam / runTasks 期间，池中的智能体注册内置的 delegate_to_agent 工具，让一个专家智能体能在同一轮对话里对另一个在册智能体跑子 prompt 并读取答复。',
        },
        'single-agent': {
          title: '单智能体',
          intent: '最简单的用法：一个带 bash 与文件工具的智能体执行编码任务；随后演示直接用 Agent 类做流式输出。',
        },
        'task-retry': {
          title: '任务重试（指数退避）',
          intent: '演示任务配置上的 maxRetries、retryDelayMs 与 retryBackoff：任务失败时框架按指数退避自动重试；onProgress 回调会收到 task_retry 事件，便于实时记录重试。',
        },
        'team-collaboration': {
          title: '多智能体团队协作',
          intent: '三个专职智能体（架构师、开发、评审）围绕一个共同目标协作。OpenMultiAgent 编排器把目标拆成任务、分派给合适的智能体，并收集结果。',
        },
        'consensus': {
          title: '提议者 / 评判者共识模式',
          intent: '演示 runConsensus()：提议者智能体起草答案，一组评判者智能体尝试反驳；若足够多的评判者接受（达到法定数），答案即被判为通过；若异议超出预算，提议者修订、循环最多重复 maxRounds 轮。',
        },
        'task-pipeline': {
          title: '带依赖的显式任务流水线',
          intent: '演示如何用显式依赖链定义任务。',
        },
        'rare-disease-information-triage': {
          title: '罕见病信息分诊（来源隔离的证据审查 + 安全仲裁）',
          intent: '五个来源隔离的智能体分别读取不同的 MOCK fixtures，对患者自述症状、公益科普、官方指南 / 专家共识类内容、基因-表型证据、以及网络 / 论坛 / 商业论断做来源隔离的证据审查；下游仲裁者只接收结构化的审查输出；运行时检测各来源证据之间的冲突；安全策略禁止诊断、治疗、剂量或商业推荐；用 Zod 校验结构化输出并做简单的运行时断言。',
        },
        'cross-provider-reasoning': {
          title: '通过 preserveReasoningAsText 跨 provider 保留推理',
          intent: '通过 preserveReasoningAsText 跨 provider 保留推理模型的思维流。',
        },
      } as Record<string, { title: string; intent: string }>,
    },
    // /examples 索引卡片/行的中文覆盖（短标题 + blurb）。代码标识符、产品专名
    // （Engram、Vercel AI SDK 等）保留英文；未列出的条目回退英文。
    entries: {
      // cookbook
      'adaptive-customer-support': { title: '自适应客服', blurb: '协调器根据物流或账单升级问题动态选择专职 Agent，再综合各自证据，形成一份有依据的回复。' },
      'competitive-monitoring': { title: '竞品监控', blurb: '并行监控多个来源（Twitter/Reddit/News）、检测矛盾，并聚合成情报报告。' },
      'contract-review-dag': { title: '合同审查 DAG', blurb: '4 个任务的 DAG（extract → compliance-check + summary → notify）+ 步骤级重试。正常运行，或用 FORCE_FAIL=task2 触发重试。' },
      'incident-postmortem-dag': { title: '事故复盘 DAG', blurb: '5 个任务的 DAG：三个并行的根任务（日志模式 + 部署关联 + 影响范围）汇入根因假设与最终复盘综合。' },
      'meeting-summarizer': { title: '会议纪要生成器', blurb: '对转录做 fan-out 后处理，产出摘要、结构化待办项与情绪。' },
      'narrative-puzzle-hint-arbitration': { title: '叙事解谜提示仲裁', blurb: '多源提示仲裁，配一个位于生成循环之外的外部安全否决。' },
      'paper-replication-triage': { title: '论文复现分诊', blurb: '多源论文复现分诊，含产物发现、预置冲突，以及结构化的 go/no-go 计划。' },
      'personalized-interview-simulator': { title: '个性化面试模拟器', blurb: '交互式面试官循环，带观察者标记、共享记忆与结构化复盘。' },
      'rare-disease-information-triage': { title: '罕见病信息分诊', blurb: '来源隔离的罕见病信息分诊，含 mock fixtures、预置的错误信息 / 冲突检测，以及安全边界仲裁。' },
      'translation-backtranslation': { title: '翻译回译', blurb: '翻译 → 用另一家 provider 回译 → 标记语义漂移（跨模型）。' },
      // reference（API、协议与产品专名保留；标题的人类可读部分和 blurb 中文化）
      'external-agent-acp': { title: 'ACP 外部 Agent', blurb: '通过 ACP（Agent Client Protocol）接入外部编码智能体。' },
      'external-agent-process': { title: '外部 Agent 进程', blurb: '无需模型 API Key，把确定性的本地子进程作为外部 Agent 运行。' },
      'mcp-bilig-workpaper': { title: 'Bilig WorkPaper MCP', blurb: 'Bilig WorkPaper 的 MCP 工具：公式回读、重算，以及持久化的 workbook JSON。' },
      'mcp-github': { title: 'GitHub MCP', blurb: '通过 connectMCPTools() 把一个 MCP 服务器的工具暴露给智能体。' },
      'mcp-open-design': { title: 'Open Design MCP', blurb: '对一个 MCP 服务器的异步任务做批量 fan-out：通过 runTasks() 并行生成 N 次 Open Design run，每次用代码驱动编排轮询 get_run 至完成。' },
      'trace-observability': { title: 'Trace 可观测性', blurb: '对 LLM 调用、工具与任务的 onTrace span。' },
      // apps
      'express-customer-support': { title: 'Express 客服', blurb: 'Express REST API：POST /tickets 背后跑 runTasks()、每个智能体独立 Zod schema、可切换的 provider 环境变量、HTTP 错误映射（400/502/504）。' },
      'with-vercel-ai-sdk': { title: 'Vercel AI SDK 集成', blurb: 'Next.js：OMA runTeam() 搭配 AI SDK useChat 流式输出。' },
      // vendor（产品专名保留，补充中文用途）
      'with-engram': { title: 'Engram 记忆', blurb: 'Engram 记忆后端。' },
      'with-tencentdb-memory': { title: 'TencentDB Agent Memory 集成', blurb: '通过 Hermes Gateway sidecar 接入 TencentDB-Agent-Memory 长期记忆（L0→L3 流水线）。' },
      // basics（name 是 slug，保留；只译 blurb）
      'multi-model-team': { blurb: '一个团队里每个智能体用不同的模型。' },
      'single-agent': { blurb: '一个带 bash + 文件工具的智能体，随后用 Agent 类做流式输出。' },
      'task-pipeline': { blurb: '带显式任务 DAG 与依赖的 runTasks()。' },
      'team-collaboration': { blurb: 'runTeam() 协调器模式——目标进，结果出。' },
      // patterns（API 与产品名保留；04「生产控制」的展示标题中文化）
      'agent-handoff': { blurb: '通过 delegate_to_agent 的同步子智能体委派。' },
      'consensus': { blurb: '通过 runConsensus() 的提议者→评判者反驳循环：默认评判 prompt 与每个评判者的 judgePrompt 函数。' },
      'cost-tiered-pipeline': { title: '成本分层流水线', blurb: '把同一条四阶段流水线跑两次，对比旗舰模型 vs 分层模型的成本。' },
      'cross-provider-reasoning': { blurb: '通过 preserveReasoningAsText 跨 provider 保留推理模型的思维流。' },
      'eval-offline-regression': { title: '离线评估回归', blurb: '对两个 Target 运行无需 API Key 的 EvalSet 回归，结合规则评分器、Judge 评分器和 Gate 给出结果。' },
      'eval-online-sampling': { title: '在线评估采样', blurb: '对线上运行进行采样，在持久化 FileEvalStore 中异步评分，并显式关闭评估管线。' },
      'fan-out-aggregate': { blurb: '通过 AgentPool.runParallel() 的 MapReduce 式 fan-out。' },
      'multi-perspective-code-review': { blurb: '多个评审智能体并行，然后综合。' },
      'observability-v2': { title: '可观测性 v2', blurb: '无需 API Key 的示例，覆盖批处理、TraceStore、OpenTelemetry、生命周期处理和离线 Run Viewer。' },
      'plan-replay': { title: '计划回放', blurb: '用 createPlanArtifact 固定协调器计划，再用 runFromPlan 回放，不重跑协调器。' },
      'research-aggregation': { blurb: '多源研究，由一个综合智能体汇整。' },
      'risk-gated-bash': { title: '风险门控 Bash', blurb: '将工具授权与逐次调用 Gate 组合，对 bash 命令执行放行、人工复核或拦截。' },
      'structured-output': { title: '结构化输出', blurb: '智能体产出经 Zod 校验的 JSON。' },
      'task-retry': { title: '任务重试', blurb: '每个任务的指数退避重试。' },
    } as Record<string, { title?: string; blurb: string }>,
  },

  showcase: {
    seo: {
      title: '案例 — Open Multi-Agent',
      description: '用 Open Multi-Agent 构建的开源项目，以及与之集成的工具——从一个生产级的 WordPress 安全平台，到 PR 审查、智能体记忆和可观测性。',
    },
    hero: {
      eyebrow: '案例',
      title: '基于 Open Multi-Agent 构建。',
      subPre: '用这个框架构建的开源项目与集成——来自生态，且均可公开验证。在用 OMA 做东西？',
      discuss: '发起一个讨论',
      subPost: ' 就能被收录。',
    },
    builtWith: { eyebrow: '用 OMA 构建', title: 'OMA 作为内核。', sub: '在 Open Multi-Agent 上运行智能体团队的应用。' },
    integrates: { eyebrow: '与 OMA 集成', title: '为运行中的团队扩展能力。', sub: '即插即用的工具，为 Open Multi-Agent 增添新能力。' },
    spotlight: { eyebrow: '聚焦', heading: '完全离线，跑在生产环境。', cta: '查看主页' },
    entries: {
      'Mark Galyan': {
        desc: '完全离线运行 OMA：使用纯本地量化模型，不联网、无需 API key。靠协调器和上下文压缩，在紧张显存下维持自主智能体循环不中断。',
        tag: '离线 · 本地模型',
        status: '框架第一个月起的贡献者，涉及上下文压缩、采样、工具调用解析。',
      },
      'temodar-agent': { desc: 'WordPress 安全分析平台。在 Docker 里运行 OMA 内置的 bash、文件与 grep 工具。', tag: '安全', status: '已上架 Docker Hub' },
      'PR-Copilot': { desc: 'AI 拉取请求审查器。一个协调器加若干限定范围的审查智能体，配自定义工具与按 token 感知的 diff 压缩。', tag: '代码审查', status: '基于 OMA 构建' },
      'StuFlow': { desc: '终端编码助手。用自定义协调器通过 runAgent、runTasks、runTeam 驱动 OMA 团队，搭配 DeepSeek。', tag: '编码智能体', status: '基于 OMA 构建' },
      'Engram': { desc: '「AI 记忆的 Git」：跨智能体的共享记忆，带冲突检测，基于 OMA 的 MemoryStore + ToolRegistry 工具包。', tag: '记忆', status: '工具包' },
      '@agentsonar/oma': { desc: '一个 sidecar，检测跨运行的委派环路、重复和速率突发。', tag: '可观测性', status: '集成' },
      'CodingScaffold': { desc: '一个智能体编码脚手架，把 OMA 列为可选的编排后端，附带一个 runTeam 工作流模板。', tag: '脚手架', status: '可选后端' },
      'Reports to Charts Studio': { desc: '把文档和研究表格变成可直接进幻灯片的图表。分段、规划、抽取、校验、整理五个角色组成的抽取委员会，各自通过 runAgent 运行，输出经 schema 校验的结构化结果。', tag: '数据抽取', status: '用 OMA 构建' },
      'Bilig WorkPaper': { desc: '公式工作簿 MCP 服务器。OMA 智能体通过 connectMCPTools() 接入，编辑输入、重算公式、核对回读并持久化 WorkPaper JSON，不用驱动电子表格界面。', tag: 'MCP · 电子表格', status: 'MCP 服务器' },
      'baize-oma': { desc: 'HTTP 适配器，把 OMA 的 runAgent() 与 runTeam() 暴露为 Baize slot 能力，让 Baize 主控跨进程调用一个 OMA 团队。', tag: 'HTTP 适配器', status: '适配器' },
    },
  },

  architecture: {
    seo: {
      title: 'OMA 工作原理 — 架构与 runTeam() 流程',
      description: 'Open Multi-Agent 的架构与 runTeam() 执行流程图解：协调器把目标拆解成任务 DAG，让智能体在共享的 MessageBus 上并行扇出，并综合出结果。',
    },
    hero: {
      eyebrow: '工作原理',
      title: 'OMA 的工作原理。',
      ledeHtml: '两张图，一套系统。一张是<b>架构</b>——OMA 的结构，也就是它<i>是什么</i>；另一张是<b>流程</b>——调用 <code>runTeam()</code> 时，按时间顺序发生了什么。',
    },
    structure: {
      eyebrow: '结构',
      title: '架构。',
      sub: '自上而下五层：编排器；拓扑、治理与规划；并发和事件调度；Agent；以及模型循环与工具接口。图中表达的是已发布运行时边界，而不是一个托管产品控制面。',
      imgAlt: 'OMA 架构。OpenMultiAgent 让运行经过团队协调与治理，从依赖图中调度就绪任务，通过模型与工具闸门执行 Agent，并产出任务结果和证据。',
    },
    structureLegend: [
      { k: '强调色描边', d: '用户入口——你实例化的那个类。每张图里有且仅有一个。' },
      { k: '实线', d: '具体类型——只有一种实现的类：Team、AgentPool、TaskQueue、Agent、AgentRunner。' },
      { k: '虚线', d: '有多种实现的接口——LLMAdapter 提供方、ToolRegistry 工具。' },
      { k: '箭头', d: '拥有 / 包含——源端实例化或拥有目标端。自上而下读。' },
    ],
    control: {
      eyebrow: '控制与证据',
      title: '一次运行，是一串显式边界。',
      sub: '运行时把拓扑、派发、策略与证据分开，让应用可以分别控制，而不必接管整个运行时。',
      items: [
        { tag: '路由', title: '选择单智能体或团队', body: '使用显式 mode、声明式治理，或自定义 ExecutionRouter。', href: '/reference/execution-routing/' },
        { tag: '调度', title: '派发就绪工作', body: '事件驱动调度器会在依赖完成后逐个释放符合条件的任务。', href: '/reference/task-scheduling/' },
        { tag: '治理', title: '为计划与动作设闸', body: '审批整份计划、每个任务派发，或一次高影响工具调用。', href: '/guides/orchestration-controls/' },
        { tag: '证据', title: '检查实际执行', body: '任务结果、路由决策、trace、receipt 与治理结论形成闭环。', href: '/reference/observability/' },
      ],
    },
    execution: {
      eyebrow: '执行',
      titleHtml: '一次 <code>runTeam()</code> 调用。',
      sub: '目标进，结果与凭证出。运行时选择拓扑、生成或接收任务 DAG，在依赖完成后派发就绪工作，并保存任务级证据。从左往右读——横轴是时间。',
      imgAlt: 'runTeam 流程。一个目标被路由为单智能体或团队拓扑，再规划为任务 DAG、按依赖就绪状态派发，最后返回任务结果、路由证据、角色、依赖边和用量。',
    },
    flowRead: [
      { k: '纵向 = 哪个智能体', d: '每个智能体有自己的一条水平轨道，像乐谱里的一个声部。' },
      { k: '横向 = 什么时候', d: '对齐在同一个 x 上的轨道，在同一逻辑时刻运行；更早结束的轨道先完成。' },
      { k: 'reviewer 等待', d: 'reviewer 向右偏移——它在 TaskQueue 里依赖 architect 和两个 developer。' },
      { k: 'message bus', d: '那条翠绿色虚线带，是任何智能体在执行期间都能发布和订阅的通道。' },
    ],
    next: {
      eyebrow: '深入了解',
      title: '从图到代码。',
      threeWays: 'runAgent · runTeam · runTasks',
      quickStart: '快速开始',
    },
  },

  capabilitiesPage: {
    seo: {
      title: '能力 — Open Multi-Agent',
      description: 'Open Multi-Agent 已发布的运行时能力：执行路由、事件驱动任务调度、治理、审批、恢复、证据、评估、模型、工具、MCP 与外部智能体。',
    },
    hero: {
      eyebrow: (r) => `能力 · ${r.tag}`,
      title: ['从一个目标，', '到一次受治理的运行。'],
      lede: '同一套 TypeScript 运行时，同时承载目标驱动团队与显式任务 DAG。选择执行拓扑、调度就绪工作、为高影响操作设闸，并把证据留在你自己的环境里。',
      release: (r) => `已发布 · @open-multi-agent/core@${r.version}`,
      quickStart: '运行零 Key Demo',
      releaseNotes: (r) => `${r.minor} Release Notes`,
    },
    flow: [
      { n: '01', tag: '输入', title: '目标或 DAG', body: '通过 runTeam() 从结果出发，或通过 runTasks() 直接提供任务图。' },
      { n: '02', tag: '路由', title: '单智能体或团队', body: '显式 mode、治理策略或 ExecutionRouter 选择执行拓扑。' },
      { n: '03', tag: '调度', title: '就绪工作立即移动', body: '事件驱动调度器在依赖完成后立即启动下游任务。' },
      { n: '04', tag: '治理', title: '策略为派发设闸', body: '在正确的边界分别审批计划、每个就绪任务与高影响工具调用——也可以挂起其中一个，交由进程外做决定。' },
      { n: '05', tag: '证据', title: '以运行凭证收口', body: '路由、任务结果、trace、用量与治理结论都可以检查。' },
    ],
    section: {
      eyebrow: '运行时能力面',
      title: '六层能力，一份执行契约。',
      lede: '以下能力都已经进入公开 npm 包；每一层都链接到与发布版本一致的 Reference 或指南。',
    },
    groups: [
      {
        tag: '规划 · 路由',
        title: '选择执行拓扑。',
        body: '从目标生成可审阅的任务 DAG，执行你定义的图，或把适合的工作直接交给一个智能体。显式 mode 与治理声明优先；自定义路由器保持建议性质，并能安全回退。开启 hybrid 路由后，只有在确定性路由本会选择单智能体的位置才会做一次语义评估——做决定的仍是确定性策略。',
        proof: 'runTeam · runTasks · mode · ExecutionRouter · TaskProfiler · routingDecision',
        link: '执行路由',
      },
      {
        tag: '调度 · 派发',
        title: '依赖一就绪，工作就移动。',
        body: '事件驱动执行去掉无关的轮次屏障。可选择 dependency-first、round-robin、least-busy、capability-match 或 composite 指派，并使用硬性任务要求与任务级结果。',
        proof: 'onTaskDispatch · requires · taskResults · dependencyPayload',
        link: '任务调度',
      },
      {
        tag: '控制 · 治理',
        title: '把策略放在正确的边界。',
        body: '声明必需或偏好的角色、有序审阅路径与预算感知降级。分别为计划、就绪任务和高影响工具设闸，再显式检查 governanceConclusion，而不是靠推断判断合规。关卡还可以挂起：待决请求与审阅者的决定与检查点一同持久化，因此决定发生在回调之外，运行随后从完全相同的受审内容恢复。',
        proof: 'governance · onPlanReady · onTaskDispatch · onToolCall · decideApproval',
        link: '编排控制',
      },
      {
        tag: '约束 · 恢复 · 修订',
        title: '停止新工作，安全收尾，修订尚未执行的部分。',
        body: '重试、模型 fallback、超时、循环检测以及 token 或预估成本预算共同约束执行。检查点除了已完成的任务，也持久化运行器的安全边界，因此 restore 既能跳过已完成的工作，也会回放一个已提交的工具结果，而不是把那个工具再跑一次。开启 repairable 恢复后，一次运行可以修订任务图中尚未执行的部分——每个补丁都先经校验与审批，再在任何原有下游任务启动之前原子应用。',
        proof: 'fallbacks · budgets · checkpoint · restore · toolCallId · PlanPatch · onPlanPatch',
        link: '自适应恢复',
      },
      {
        tag: '检查 · 评估',
        title: '把一次运行变成可复查证据。',
        body: '稳定运行标识、execution receipt、TraceStore、离线 Run Viewer 与可选 OpenTelemetry 让运行可检查。可选开启的运行事件日志补上遥测给不了的那份记录——每一次适配器调用，以及模型看到的每个块的来源——而 verifyRun() 可以对一份已完成的日志做冷校验。EvalSet、Scorer、报告与 Gate 再把证据变成回归检查。',
        proof: 'receipt · TraceStore · renderRunViewer · RunJournal · verifyRun · EvalSet',
        link: '可观测性与评估',
      },
      {
        tag: '模型 · 工具',
        title: '带上你已经使用的环境。',
        body: '在同一团队混用云端与本地模型，把 MCP 服务器作为按需工具接入，并通过 ACP 或进程后端运行外部编码智能体。可以把既有对话轮次与图像作为结构化输入交给智能体，从工具取回图像与文件，把框架自有的模型流量限制在回环地址或一份源允许清单内，并决定内置 bash 在哪里运行。Core 始终是可嵌入的库，而不是托管服务。',
        proof: 'providers · MCP · ACP · modelOutput · egressPolicy · ShellExecutor',
        link: '集成',
      },
    ],
    boundary: {
      eyebrow: '事实边界',
      title: '这套运行时做什么，也明确不声称什么。',
      body: '官网跟随同时发布到 GitHub 与 npm 的最新包。只存在于 main 的开发功能，在正式发布前不会进入已交付能力面。',
      items: [
        { label: '已发布', value: '路由、治理、事件驱动调度、派发审批、可挂起的持久化审批、运行凭证、结构化 handoff、模型 fallback、出网策略、可插拔的 shell 执行、可选开启的运行事件日志、可选开启的权威运行记录（含执行租约）、计划修订与混合语义路由，都在已发布的包里。' },
        { label: '恢复', value: '检查点从运行器的安全边界恢复，并回放已提交的工具结果而不是重跑它们；但进程与 ACP 这类外部后端仍是任务粒度的，而一个已经运行、结果却没能写入存储的工具会再跑一次——请把暴露出来的 toolCallId 当作幂等键使用。快照始终是恢复的锚点，运行事件日志只是延长它。可选开启的运行记录（run store）会补上一份权威的生命周期记录、一份执行租约和一个 fencing token，使同一时刻只有一个 worker 推进该运行；但它不会让外部副作用变成 exactly-once，也只在你明确声明后端具备跨进程原子性时才作此声称。计划修订只向前：它追加替代任务，不会撤销某个任务已经产生的外部副作用。' },
        { label: '产品层', value: 'OMA 是自托管运行时库，不声称拥有托管的租户、项目、Thread、席位或 RBAC 控制面。' },
      ],
    },
    cta: {
      eyebrow: '从证据开始',
      title: '先运行本地 Demo，再检查整套运行时。',
      quickStart: '运行零 Key Demo',
      architecture: '查看架构',
    },
  },

  blog: {
    seo: {
      title: '多智能体应用方案、一线观察与框架选型',
      description:
        '面向 TypeScript 团队：完整走一遍工作流并附可运行示例，沉淀构建过程中的模式，以及标注来源的框架对比。',
    },
    eyebrow: '博客',
    title: '哪些工作流值得交给一支智能体团队。',
    lede: '每篇文章都从一个工作流讲起：输入是什么、哪一段交给哪个智能体，以及这套做法从哪里开始不再划算。',
    sections: {
      application: {
        index: '01',
        eyebrow: '应用方案',
        title: '一个工作流，从头走到尾。',
        lede: '完整拆解一个场景，并附一个可以边读边跑的示例。',
      },
      fieldNote: {
        index: '02',
        eyebrow: '一线观察',
        title: '真跑起来是什么样。',
        lede: 'Token 花了多少、在哪里变慢、卡在什么地方，以及跑得够多之后才浮现的边界。',
      },
      decisionGuide: {
        index: '03',
        eyebrow: '选型评测',
        title: '哪个框架适合哪种工作流。',
        lede: '标注来源的对比，说明每个选项适合谁，也包括 open-multi-agent 并不合适的工作流。',
      },
      archive: {
        index: '04',
        eyebrow: '工程与发布',
        title: '运行时如何工作，以及每个版本改了什么。',
        lede: '机制拆解，以及各版本发布的内容。',
      },
    },
    contentTypes: {
      application: '应用方案',
      fieldNote: '一线观察',
      decisionGuide: '选型评测',
      engineering: '工程',
      release: '发布',
    },
    evidence: {
      label: '证据',
      kinds: {
        runnableDemo: '可运行 Demo',
        verifiedRun: '已验证运行',
        publicProject: '公开项目',
        fieldObservation: '工作流观察',
        sourceBackedComparison: '有来源对比',
        technicalAnalysis: '技术分析',
        releaseNote: '版本说明',
      },
    },
    related: {
      eyebrow: '继续深入',
      title: '从场景走到实现。',
      lede: '这篇文章背后的方案页、可运行示例与相关集成。',
      solutions: '解决方案',
      examples: '可运行示例',
      integrations: '集成',
      comparisons: '框架对比',
      open: '打开',
    },
    // 文章带 updatedDate 时显示在发布日期之后。
    updated: '更新于',
    minRead: '分钟阅读',
    allPosts: '← 所有文章',
    originallyOn: '最初发表于',
    translatedFrom: '阅读英文原文',
  },

  // 页面外壳中文化；发布说明正文由框架仓库以英文发布，与包名、API 标识符同类，
  // 在本站按原文保留，由 upstreamNote 向读者说明。
  changelog: {
    seo: {
      title: '更新日志 — open-multi-agent 全部版本',
      description:
        '@open-multi-agent/core 的发布说明：每个版本新增了什么、改了什么、有哪些破坏性变更，以及随之发布的包版本。',
    },
    eyebrow: '更新日志',
    title: '每个版本，改了什么。',
    lede: 'open-multi-agent 的完整发布历史，按时间倒序 —— 新增能力、破坏性变更、发布的包版本，以及配套的升级说明。',
    upstreamNote: '发布说明由框架仓库以英文发布，本页按原文保留。',
    jumpTo: '版本',
    latest: '最新',
    prerelease: '预发布',
    releaseCount: '共 {count} 个版本',
    viewOnGitHub: '在 GitHub 上查看本版本',
    sourceLink: '在 GitHub 上查看全部版本',
  },

  compare: {
    seo: {
      title: 'open-multi-agent 对比 LangGraph、CrewAI、Mastra 等',
      description: '把 open-multi-agent 与主流多智能体框架做可溯源的对比，覆盖编排、确定性控制、恢复、预算、可观测性与适用场景。',
    },
    hero: {
      eyebrow: '对比',
      title: 'open-multi-agent 怎么比。',
      lede: '比较真实的运行时能力，而不是一句分类标签。每一页都说明系统如何编排工作、OMA 提供哪些控制，以及各自适合什么场景。',
    },
    baseline: {
      eyebrow: '先看基线',
      title: '先知道 OMA 已经交付什么，再谈竞品。',
      body: 'OMA 在你的后端里选择执行拓扑、逐个派发就绪任务、管控高影响操作，并留下可检查的运行证据。',
      cta: '查看全部能力',
    },
    hub: {
      pickThem: '选 {name}，如果',
      pickUs: '选 open-multi-agent，如果',
      view: '完整对比',
      moreTitle: '更多对比',
      moreLede: '同样规格的完整对比，覆盖其余框架与相邻工具，包括单智能体工具包、RAG 栈与云厂商 SDK。',
      guide: {
        label: '选型指南',
        name: '2026 年最好的 TypeScript 多智能体框架',
        blurb: 'LangGraph、Mastra、Vercel AI SDK、OpenAI Agents、AgentKit 与 open-multi-agent 放在一起：哪个匹配你手上的工作流。',
        cta: '阅读指南',
      },
    },
    page: {
      eyebrow: '对比',
      vsTitle: 'open-multi-agent 对比 {name}',
      seoTitle: 'open-multi-agent 对比 {name}：一份可溯源的评测',
      matrix: { eyebrow: '速览', title: '并排来看。', dimension: '维度', oma: 'open-multi-agent' },
      capabilities: {
        eyebrow: '真实能力',
        title: 'open-multi-agent 实际包含什么。',
        lede: 'OMA 不只是目标拆解与少量依赖。以下均为项目 README 已记录的当前框架能力。',
      },
      howDiffer: { eyebrow: '机制', title: '它们差在哪。' },
      whenThemTitle: '{name} 适合什么',
      whenUsTitle: 'open-multi-agent 适合什么',
      repoLink: '{name} 的 GitHub',
      seeAlso: '对比另一个框架',
      guideLink: '2026 年最好的 TypeScript 多智能体框架',
      backToHub: '全部对比',
    },
  },

  // /compare/claude-dynamic-workflows —— 独立页（不是 COMPARISONS 条目），承接
  // "claude dynamic workflows" 搜索意图并引导到 OMA。框架同上游 README 的
  // "vs. Claude Code's dynamic workflows" 段落：同一个赌注（模型在运行时规划
  // 工作），不同形态。护栏：不把 OMA 说成动态工作流的"替代品"（那个词留给
  // LangGraph/Mastra，见 seeAlso）；不争"谁更 dynamic"（两者都是模型驱动）；
  // 不断言动态工作流"缺"什么——每个"Claude 动态工作流"格子只陈述官方帖子说它
  // 做什么。
  dynamicWorkflows: {
    seo: {
      title: 'Claude 动态工作流，自托管 —— open-multi-agent',
      description:
        '同一个赌注——让模型在运行时规划工作。差别在于：当这套编排跑进你自己的产品，你能拥有什么、审批什么、事后又能证明什么。',
    },
    hero: {
      eyebrow: '背景',
      backToHub: '全部对比',
      h1: 'Claude 动态工作流，与 open-multi-agent',
      lede: '2026 年 5 月，Anthropic 在 Claude Code 里推出了动态工作流（dynamic workflows）：由模型在运行时自己规划、编排工作。open-multi-agent 押的是同一个赌注——而由于它跑在你自己的后端里，它还必须回答：一次高影响操作由谁批准，以及这次运行事后你能证明什么。',
    },
    cards: {
      dwLabel: 'Claude 动态工作流',
      dwBody:
        'Claude Code 内部的模型驱动编排。Claude 自己写编排脚本，在一次会话里扇出数十到数百个并行子智能体，并在结果交到你手上之前自行检查。',
      dwLink: '阅读官方公告',
      omaLabel: 'open-multi-agent',
      omaBody:
        '一个 MIT 许可、装进你自己后端的 TypeScript 库。这里同样可以让模型在运行时规划工作——而高影响操作会等一条持久化的审批，每次运行还会留下一份你能离线核验的记录。',
      omaLink: '快速开始',
    },
    bet: {
      eyebrow: '共同的赌注',
      title: '同一个赌注：让模型来规划工作。',
      body: '两者都是模型驱动的。你不必事先接好一张固定的图——你交出一个目标，模型在运行时规划工作，把它拆成可并行的步骤再把结果汇拢。Claude 的动态工作流在 Claude Code 内部这么做；open-multi-agent 的协调器在你的后端这么做。思路相同——所以这一页不会去争谁<em>更 dynamic</em>。真正有用的问题，是这套编排成为你要交付的产品的一部分之后才出现的那个：你要为它负什么责？',
    },
    form: {
      eyebrow: '差别',
      title: '差别在于你要为什么负责。',
      intro: '它们不是同一类东西。Claude 动态工作流是 Claude Code 内部的一项能力，编排的是 Claude 子智能体。open-multi-agent 是一个你装进 TypeScript 后端、指向任意模型提供方的库。下面把两者并排来看。',
      th: { dimension: '维度', dw: 'Claude 动态工作流', oma: 'open-multi-agent' },
      rows: [
        { k: '在哪里运行', dw: 'Claude Code 内部——CLI、桌面端与 IDE', oma: '你自己的 Node.js 后端——用 npm 安装，无需迁移到托管服务' },
        { k: '它是什么', dw: 'Claude Code 的一项能力', oma: '一个你嵌入的开源（MIT）库' },
        { k: '模型', dw: 'Claude 子智能体', oma: '任意提供方——OpenAI、Anthropic、Gemini、Bedrock，或任意本地 / OpenAI 兼容模型' },
        { k: '计划', dw: 'Claude 在会话里写下并运行的编排脚本，返回前自行检查', oma: '一张可作为数据检视与重放的任务 DAG——planOnly、createPlanArtifact、runFromPlan' },
        { k: '高影响操作之前', dw: 'Claude 在结果交到你手上之前自行检查', oma: "关卡可以返回 { action: 'suspend' }：请求与检查点一同持久化，绑定到审阅者所见内容的 SHA-256 哈希，决定是原子的、先到先得" },
        { k: '事后', dw: '编排在一次 Claude Code 会话中运行', oma: 'verifyRun() 冷读、离线地重读日志，核对每个块是否仍能从它指名的源事件复现——而治理关卡依据的是 execution receipt，从不依据智能体的答案文本' },
      ],
    },
    compose: {
      eyebrow: '可组合',
      title: '可组合，不只是并行。',
      body: '两者并不互斥。open-multi-agent 讲 Agent Client Protocol（ACP），所以一个 OMA 团队可以把外部编码智能体——包括 Claude Code 本身——当作团队里的一个智能体来驱动。你在 Claude Code 里得到的模型规划式编排，可以成为一次更大的、由你端到端掌控、且中立于提供方的运行中的一个节点。依赖它之前值得先读一读权限边界：ACP 子进程运行在 OMA 的逐次工具关卡、文件系统沙箱与出网策略之外。',
      cta: '查看 ACP 集成与权限边界',
    },
    fit: {
      eyebrow: 'OMA 适合什么',
      title: 'open-multi-agent 适合什么。',
      body: '当编排必须活在你自己的产品内部、而你又必须为它负责时，选 open-multi-agent。它是一个你 <code>npm install</code> 进 Node.js 后端的 MIT 库，运行在任意提供方上——云端、本地或气隙环境。用 <code>governanceIntent: \'required\'</code> 配 <code>requiredRoles</code> 声明，这次运行便依据它的 execution receipt 受判定：哪些角色跑了、以什么顺序。那道关卡从不读取智能体的答案文本，因此模型无法靠在输出里写下"审阅者已批准"来满足它。框架自身不发起任何分析、许可证、更新或回传请求。',
      cta: '快速开始',
    },
    limits: {
      eyebrow: '仍然要你自己建的',
      title: '框架不会给你什么。',
      body: '挂起/决定/恢复的 API 与那条持久化记录是存在的；审阅者 UI、通知与升级路径并不存在——那些是你的。这里没有身份认证、没有 RBAC、也没有租户模型。运行事件日志是一条审计线索，不是防篡改存储：它没有哈希链、没有签名、也没有 WORM 后端，而 <code>verifyRun()</code> 校验的是它仍能读到的那个窗口，而不是整次运行。随包提供的只有内存与单文件存储；任何具备跨进程保证的实现都要你自己写。',
      cta: '阅读自托管边界',
    },
    seeAlso: {
      eyebrow: '在对比框架？',
      title: '想找一个框架替代品？',
      body: '把各个编排库互相掂量是另一个问题。看看 open-multi-agent 与 LangGraph、Mastra 以及其他框架的对比。',
      cta: '全部框架对比',
    },
    hubCard: {
      label: '背景',
      name: 'open-multi-agent 与 Claude 动态工作流',
      blurb: '同一个赌注——让模型规划工作。差别在于它跑进你的产品之后，你能拥有、审批和审计什么。',
      cta: '阅读',
    },
  },

  solutions: {
    seo: {
      title: '应用场景 —— TypeScript 多智能体编排',
      description: '用 open-multi-agent 能构建什么：并行 LLM 调用、目标驱动的任务 DAG、混编模型团队、本地智能体、持久共享状态，以及在 Vercel AI SDK 之上做编排。',
    },
    hero: {
      eyebrow: '应用场景',
      title: '你能构建什么。',
      lede: 'TypeScript 里多智能体工作的几种常见形态——每种都讲清机制、何时合适，并配一篇带可运行代码的完整走查。',
    },
    hub: { view: '看怎么做' },
    page: {
      eyebrow: '应用场景',
      backToHub: '全部场景',
      problemEyebrow: '问题',
      problemTitle: '问题在哪。',
      approachEyebrow: '做法',
      approachTitle: 'open-multi-agent 怎么做。',
      whenEyebrow: '适用',
      whenTitle: '何时合适。',
      walkthroughEyebrow: '走查',
      walkthroughCta: '读完整走查，含可运行代码',
      relatedCompare: '相关对比',
      seeAlso: '更多场景',
    },
  },

  // 集成页。仅 chrome——每个集成的文案与代码在 src/lib/integrations.ts。
  integrations: {
    seo: {
      title: '集成 —— 模型、OpenTelemetry 与运行时适配器',
      description: '把 open-multi-agent 接入 OpenTelemetry、Anthropic、OpenAI、Gemini、DeepSeek、AWS Bedrock、Azure OpenAI、Ollama，以及任意兼容 OpenAI 的端点。',
    },
    hero: {
      eyebrow: '集成',
      title: '把运行时接进来。',
      lede: '先为编排核心接入可观测性或外部执行能力，再选择智能体调用模型的位置。',
    },
    hub: {
      runtimeEyebrow: '运行时能力',
      runtimeTitle: '扩展运行时。',
      runtimeLede: '接入横切整个运行过程的能力，核心的目标到任务 DAG 编排保持不变。',
      runtimeCount: '个集成',
      providersEyebrow: '模型接入',
      providersTitle: '选择模型提供方。',
      providersLede: '整个团队可以共用一个提供方，也可以按智能体混用模型，编排契约保持一致。',
      providersCount: '个提供方',
    },
    page: {
      eyebrow: '集成',
      backToHub: '全部集成',
      setupEyebrow: '配置',
      setupTitle: '一份最小配置。',
      howEyebrow: '怎么契合',
      howTitle: '它怎么契合。',
      mixCta: '在一个团队里混用提供方',
      allProviders: '全部提供方与环境变量',
      seeAlso: '其它集成',
    },
  },
};
