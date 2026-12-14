export type Locale = "en" | "zh";
export type SheetId = "index" | "works" | "about";
export type ProjectLang = "TypeScript" | "Go" | "JavaScript";

export interface ProjectItem {
  name: string;
  lang: ProjectLang;
  descEn: string;
  descZh: string;
  url: string;
  featured: boolean;
}

export interface StackItem {
  key: string;
  value: string;
}

export interface LocaleDictionary {
  navIndex: string;
  navWorks: string;
  navAbout: string;
  tabIndex: string;
  tabWorks: string;
  tabAbout: string;
  holoHint: string;
  statusText: string;
  btnProjects: string;
  btnCopy: string;
  btnCopied: string;
  nowHead: string;
  nowBuildingPrefix: string;
  nowBuildingSuffix: string;
  nowPlayingPrefix: string;
  nowPlayingHighlight: string;
  nowPlayingSuffix: string;
  selectedHead: string;
  viewAll: string;
  aboutHead: string;
  aboutLine2: string;
  stackHead: string;
  chisaNote: string;
  status: Record<SheetId, string>;
  langBtn: string;
}

export const SITE_CONFIG = {
  domain: "chisa.fyi",
  url: "https://chisa.fyi",
  handle: "ChisaAlter",
  seal: "千咲",
  githubUrl: "https://github.com/ChisaAlter",
  githubHandle: "@ChisaAlter",
  year: "2026",
  nowDate: "2026.12",
  portraitSrc: "/images/chisa-portrait.jpg",
  portraitAlt: "ChisaAlter — Kuchiba Chisa",
  roleLine: "PROGRAMMER · GAMES · ANIME · AI AGENT",
  bioTokens: ["Programmer", "Games", "Anime", "AI Agent"] as const,
  specs: [
    { key: "SITE", value: "chisa.fyi" },
    { key: "CRAFT", value: "AI Agent · Desktop" },
    { key: "INTO", value: "Games · Anime" },
  ] as const,
  stackSummary: "TS · Go · Next.js",
  chisaQuote: '"Just an ordinary student."',
  toolbox: [
    { key: "FRONTEND", value: "TypeScript · React · Next.js · Tailwind" },
    { key: "DESKTOP", value: "Go · MyGo UI · Native Acrylic Clients" },
    { key: "AI AGENT", value: "DeepSeek Harness · ACP · Multi-Agent Orchestration" },
    { key: "EDGE", value: "Cloudflare Workers · GitHub Actions" },
  ] satisfies StackItem[],
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    name: "Wisle",
    lang: "JavaScript",
    descEn: "Open-source desktop workbench for DeepSeek Harness",
    descZh: "DeepSeek Harness 社区桌面端与代码工作台",
    url: "https://github.com/ChisaAlter/Wisle",
    featured: true,
  },
  {
    name: "ChisaBot",
    lang: "TypeScript",
    descEn: "Self-hosted multi-model bot platform with Magpie",
    descZh: "中文自托管多模型 Bot 平台，支持 Magpie 集成",
    url: "https://github.com/ChisaAlter/ChisaBot",
    featured: true,
  },
  {
    name: "ChisaCloudCode",
    lang: "TypeScript",
    descEn: "Windows desktop client & VPS AI coding workspace",
    descZh: "Windows 桌面客户端与 VPS 远程 AI 编码工作空间",
    url: "https://github.com/ChisaAlter/ChisaCloudCode",
    featured: true,
  },
  {
    name: "dsh-acp-agents",
    lang: "TypeScript",
    descEn: "Standalone ACP coding-agent plugin for DSH",
    descZh: "DSH / WhaleIsle 独立 ACP 编码 Agent 调度插件",
    url: "https://github.com/ChisaAlter/dsh-acp-agents",
    featured: true,
  },
  {
    name: "WhaleIsle-MyGo",
    lang: "Go",
    descEn: "Lightweight native Go + MyGo UI desktop client",
    descZh: "鲸屿 MyGo · Go + MyGo UI 轻量原生桌面客户端",
    url: "https://github.com/ChisaAlter/WhaleIsle-MyGo",
    featured: true,
  },
  {
    name: "dsh-pad",
    lang: "TypeScript",
    descEn: "Floating side-dock panel plugin for DeepSeek Harness",
    descZh: "DSH 右侧悬浮面板坞插件，支持对话生成交互面板",
    url: "https://github.com/ChisaAlter/dsh-pad",
    featured: false,
  },
  {
    name: "dsh-plugin-message-edit",
    lang: "TypeScript",
    descEn: "Edit and resend message plugin for DSH",
    descZh: "DeepSeek Harness 消息编辑与重发兼容插件",
    url: "https://github.com/ChisaAlter/dsh-plugin-message-edit",
    featured: false,
  },
  {
    name: "WhaleBridge",
    lang: "Go",
    descEn: "Standalone model gateway built for WhaleIsle & agents",
    descZh: "鲸桥 · 独立模型网关组件，默认接入鲸屿及其他 Agent",
    url: "https://github.com/ChisaAlter/WhaleBridge",
    featured: false,
  },
  {
    name: "antigravity-fleet",
    lang: "Go",
    descEn: "Multi-agent Captain/Crew split desktop workbench",
    descZh: "反重力舰队 · Go + React 多智能体分屏桌面工作台",
    url: "https://github.com/ChisaAlter/antigravity-fleet",
    featured: false,
  },
  {
    name: "Wisle-Cloud",
    lang: "TypeScript",
    descEn: "Cloud control plane, vault & device WSS tunnel",
    descZh: "Wisle 轻量云端控制面、密钥保险库与设备 WSS 隧道",
    url: "https://github.com/ChisaAlter/Wisle-Cloud",
    featured: false,
  },
];

export const I18N: Record<Locale, LocaleDictionary> = {
  en: {
    navIndex: "INDEX",
    navWorks: "PROJECTS",
    navAbout: "ABOUT",
    tabIndex: "01 INDEX",
    tabWorks: "02 PROJECTS",
    tabAbout: "03 ABOUT",
    holoHint: "Tilt for 3D holo · Drag pass to swing",
    statusText: "Online",
    btnProjects: "ALL PROJECTS",
    btnCopy: "COPY CHISA.FYI",
    btnCopied: "COPIED ✓",
    nowHead: "NOW",
    nowBuildingPrefix: "Refining ",
    nowBuildingSuffix: " for smoother multi-agent desktop workflows.",
    nowPlayingPrefix: "Wandering ",
    nowPlayingHighlight: "Wuthering Waves",
    nowPlayingSuffix: " & anime games—treating AI agent engineering like cyber-fishing.",
    selectedHead: "SELECTED PROJECTS",
    viewAll: "ALL 10 →",
    aboutHead: "ABOUT",
    aboutLine2:
      "Building desktop clients and multi-agent tools by day; diving into anime & gacha worlds off the clock.",
    stackHead: "TOOLBOX",
    chisaNote:
      "Named after Kuchiba Chisa (朽叶千咲) from Wuthering Waves — Startorch Academy Department of Engineering.",
    status: {
      index: "SHEET 01 · INDEX",
      works: "SHEET 02 · PROJECTS",
      about: "SHEET 03 · ABOUT",
    },
    langBtn: "中文",
  },
  zh: {
    navIndex: "主页",
    navWorks: "项目",
    navAbout: "关于",
    tabIndex: "01 主页",
    tabWorks: "02 项目",
    tabAbout: "03 关于",
    holoHint: "移动光标触发 3D 差分镭光 · 轻拽工牌可摆动",
    statusText: "在线",
    btnProjects: "全部项目",
    btnCopy: "复制 CHISA.FYI",
    btnCopied: "已复制 ✓",
    nowHead: "NOW · 近况",
    nowBuildingPrefix: "持续打磨 ",
    nowBuildingSuffix: "，优化多 Agent 桌面协作体验。",
    nowPlayingPrefix: "常驻",
    nowPlayingHighlight: "《鸣潮》",
    nowPlayingSuffix: "与各路二次元游戏，把 AI Agent 开发当成电子钓鱼。",
    selectedHead: "SELECTED PROJECTS · 代表项目",
    viewAll: "全部 10 项 →",
    aboutHead: "ABOUT · 关于",
    aboutLine2: "平时写桌面客户端与多 Agent 工具，闲暇玩游戏、看动漫。",
    stackHead: "TOOLBOX · 技术栈",
    chisaNote:
      "站点与代号取自《鸣潮》星炬学院工程系优等生「朽叶千咲（Kuchiba Chisa）」。",
    status: {
      index: "SHEET 01 · 主页",
      works: "SHEET 02 · 项目",
      about: "SHEET 03 · 关于",
    },
    langBtn: "EN",
  },
};
