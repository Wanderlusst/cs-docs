export type ArchNodeType =
  | "root"
  | "cms"
  | "pages"
  | "data"
  | "deploy"
  | "analytics"
  | "folder"
  | "api";

export type ArchNode = {
  id: string;
  label: string;
  path?: string;
  summary: string;
  details: string[];
  flow?: string;
  x: number;
  y: number;
  type: ArchNodeType;
};

export type ArchEdge = {
  from: string;
  to: string;
  label?: string;
};

export const ARCH_VIEW_W = 480;
export const ARCH_VIEW_H = 780;

export const CARESTACK_BLOGS_NODES: ArchNode[] = [
  {
    id: "root",
    label: "cs-blogs",
    path: "carestack-website-resources/",
    summary: "Next.js 14 marketing resources site — articles, case studies, ebooks, webinars & more.",
    details: [
      "Pages Router + SSG via getStaticProps / getStaticPaths",
      "Locales: en, en-GB, en-AU",
      "Build ~4 min on Vercel",
    ],
    flow: "Entry point — routes requests to pages or API",
    x: 240,
    y: 44,
    type: "root",
  },
  {
    id: "sanity",
    label: "Sanity CMS",
    path: "sanity.config.ts",
    summary: "Headless CMS — all content authored here, fetched at build time.",
    details: [
      "Studio at /studio",
      "i18n plugin for en / en-GB / en-AU",
      "Custom SetAndPublishAction",
    ],
    flow: "Content source → GROQ queries pull data",
    x: 95,
    y: 128,
    type: "cms",
  },
  {
    id: "schemas",
    label: "schemas/",
    path: "src/schemas/",
    summary: "Content models — post, author, tag, category, homeSettings, etc.",
    details: [
      "post schema handles all content types via contentType field",
      "dynamicComponent blocks inside portable text",
      "blockContent for rich text body",
    ],
    flow: "Defines document shape in Sanity",
    x: 55,
    y: 238,
    type: "folder",
  },
  {
    id: "groq",
    label: "GROQ queries",
    path: "src/lib/sanity.queries.ts",
    summary: "~1900 lines of GROQ — single data layer for all pages.",
    details: [
      "articleSlugsQuery → getStaticPaths",
      "getArticle, getCaseStudy, getHomeSettings…",
      "tocFragment extracts H2 headings",
    ],
    flow: "Sanity → GROQ → page props",
    x: 95,
    y: 348,
    type: "data",
  },
  {
    id: "studio",
    label: "/studio",
    path: "src/pages/studio/",
    summary: "Embedded Sanity Studio for editors.",
    details: [
      "Vision plugin for GROQ testing",
      "Iframe preview via /api/draft",
      "Publish replaces default Sanity action",
    ],
    flow: "Editors write content → stored in Sanity dataset",
    x: 55,
    y: 458,
    type: "cms",
  },
  {
    id: "pages",
    label: "[locale]/",
    path: "src/pages/[locale]/",
    summary: "All localized routes — article, case-study, ebook, webinar, browse, topic…",
    details: [
      "getStaticPaths fetches slugs per locale",
      "fallback: blocking for new CMS content",
      "Legacy rewrites in next.config.mjs",
    ],
    flow: "URL → getStaticProps → render template",
    x: 240,
    y: 128,
    type: "pages",
  },
  {
    id: "templates",
    label: "Templates",
    path: "article/, case-study/, ebook/…",
    summary: "Detail + listing pages per content type.",
    details: [
      "SEOHead + Layout wrapper on every page",
      "Portable text body via sanityBlockEditor",
      "TOC on articles, case studies, benchmark reports",
    ],
    flow: "Props → Layout → PortableText → HTML",
    x: 240,
    y: 238,
    type: "pages",
  },
  {
    id: "components",
    label: "components/",
    path: "src/components/",
    summary: "UI blocks, portable text renderer, dynamic components.",
    details: [
      "sanityBlockEditor.tsx — rich text + embeds",
      "DynamicComponent.tsx — testimonial, demo banner, forms",
      "BookDemoProvider context for CTAs",
    ],
    flow: "CMS blocks → React components",
    x: 325,
    y: 238,
    type: "folder",
  },
  {
    id: "layout",
    label: "layout/",
    path: "src/layout/",
    summary: "Header, Footer, Wrapper, SEO shells.",
    details: [
      "SeoHead + customHead for meta/OG/JSON-LD",
      "generateJSONLD for structured data",
      "Shared chrome across all locales",
    ],
    flow: "Wraps every page with nav + SEO",
    x: 240,
    y: 348,
    type: "folder",
  },
  {
    id: "api",
    label: "API routes",
    path: "src/pages/api/",
    summary: "Serverless endpoints — draft mode, sitemap, tracking, HubSpot.",
    details: [
      "/api/draft — Sanity preview mode",
      "/api/sitemap — dynamic sitemap.xml",
      "/api/track — cs-tracker events",
      "/api/subscribe, /api/hs, /api/geo",
    ],
    flow: "Client/server hooks outside SSG pages",
    x: 385,
    y: 128,
    type: "api",
  },
  {
    id: "vercel",
    label: "Vercel",
    summary: "Hosting + deploy hooks + env vars.",
    details: [
      "Static generation at build time",
      "vercel env pull for local dev",
      "Prod + dev deploy hooks in Doc Hub",
    ],
    flow: "git push → build → CDN",
    x: 385,
    y: 238,
    type: "deploy",
  },
  {
    id: "analytics",
    label: "Analytics",
    path: "src/utils/tracker/",
    summary: "GTM, GA, and custom cs-tracker with Supabase.",
    details: [
      "GTM-MQ2V4P9 + G-6EL3X5EWF8 in _app.tsx",
      "cs-tracker: session, cookies, scroll observer",
      "Events POST to /api/track",
    ],
    flow: "Page views & events → GTM + Supabase",
    x: 385,
    y: 348,
    type: "analytics",
  },
  {
    id: "config",
    label: "siteConfig",
    path: "config/siteConfig.ts",
    summary: "Locales, pagination, URL keys, placeholders.",
    details: [
      "locales: en, en-GB, en-AU",
      "pagination: 8 home / 12 child pages",
      "pageURLs map content types to paths",
    ],
    flow: "Shared config imported by pages + queries",
    x: 385,
    y: 458,
    type: "folder",
  },
];

export const CARESTACK_BLOGS_EDGES: ArchEdge[] = [
  { from: "root", to: "sanity", label: "content" },
  { from: "root", to: "pages", label: "routes" },
  { from: "root", to: "api" },
  { from: "root", to: "vercel", label: "deploy" },
  { from: "sanity", to: "schemas" },
  { from: "sanity", to: "groq", label: "GROQ" },
  { from: "sanity", to: "studio" },
  { from: "pages", to: "templates" },
  { from: "pages", to: "components" },
  { from: "pages", to: "layout" },
  { from: "groq", to: "templates", label: "data" },
  { from: "groq", to: "pages", label: "fetch" },
  { from: "components", to: "templates" },
  { from: "layout", to: "templates" },
  { from: "api", to: "sanity", label: "draft" },
  { from: "pages", to: "analytics" },
  { from: "config", to: "pages" },
  { from: "config", to: "groq" },
  { from: "vercel", to: "analytics" },
];

export function getNodeById(id: string): ArchNode | undefined {
  return CARESTACK_BLOGS_NODES.find((n) => n.id === id);
}

export function getConnectedEdges(nodeId: string): ArchEdge[] {
  return CARESTACK_BLOGS_EDGES.filter(
    (e) => e.from === nodeId || e.to === nodeId
  );
}
