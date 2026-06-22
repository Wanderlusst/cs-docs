import { piperRepos, categoryMeta, getAllCategories } from "~/lib/repos";

export const siteConfig = {
  name: "Doc Hub",
  shortName: "Doc Hub",
  tagline: "",
  description: "CareStack internal doc hub — repos, deploy hooks, and env sheets.",
  githubUrl: "https://bitbucket.org/cstack-bb/",
  githubEditBase: "https://github.com/piper/dev-hub/edit/main/content/docs",
  version: "1.0.0",
  stats: {
    installations: String(piperRepos.length),
    contributors: "12",
    stars: "—",
  },
};

export type NavItem = {
  title: string;
  href?: string;
  icon?: string;
  items?: NavItem[];
};

const categories = getAllCategories();

export const navigation: NavItem[] = [
  {
    title: "All Repos",
    items: piperRepos.map((r) => ({
      title: r.name,
      href: `/repos/${r.slug}`,
    })),
  },
  ...categories.map((cat) => ({
    title: categoryMeta[cat].label,
    items: piperRepos
      .filter((r) => r.category === cat)
      .map((r) => ({ title: r.name, href: `/repos/${r.slug}` })),
  })),
];

export const popularPages = piperRepos.slice(0, 4).map((r) => ({
  title: r.name,
  href: `/repos/${r.slug}`,
}));

export const features = [
  {
    title: "Repo Browser",
    description: "Every Piper service in one place, organized by category.",
    icon: "zap",
  },
  {
    title: "Architecture Diagrams",
    description: "Click-to-expand visual maps showing how services connect.",
    icon: "code",
  },
  {
    title: "Deploy URLs",
    description: "Production, staging, and dev URLs for every repo.",
    icon: "search",
  },
  {
    title: "Env Sheets",
    description: "Direct links to environment variable docs per service.",
    icon: "smartphone",
  },
];
