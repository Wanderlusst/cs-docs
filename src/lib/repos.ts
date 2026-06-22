import reposJson from "../../data/repos.json";

export type RepoCategory =
  | "website"
  | "blogs"
  | "taxonomy"
  | "ai"
  | "api"
  | "infra"
  | "mobile";

export type DiagramNodeType =
  | "service"
  | "api"
  | "db"
  | "queue"
  | "frontend"
  | "auth"
  | "storage"
  | "ai";

export type DiagramNode = {
  id: string;
  label: string;
  description: string;
  type: DiagramNodeType;
  children?: DiagramNode[];
};

export type DeploymentEntry = {
  env: "production" | "staging" | "development";
  url: string;
  type?: "site" | "hook";
  label?: string;
  warning?: string;
  branch?: string;
  status?: "live" | "maintenance";
};

export type MediaItem = {
  type: "image" | "video" | "iframe";
  url: string;
  caption?: string;
  height?: number;
};

export type CredentialField = {
  label: string;
  value: string;
  secret?: boolean;
};

export type CredentialGroup = {
  service: string;
  note?: string;
  fields: CredentialField[];
};

export type ExtraLink = {
  label: string;
  url: string;
};

export type PiperRepo = {
  slug: string;
  name: string;
  category: RepoCategory;
  tagline: string;
  label?: string | null;
  aiSummary: string;
  howItWorks: string;
  productionUrl?: string | null;
  media?: MediaItem[];
  links?: ExtraLink[];
  credentials?: CredentialGroup[];
  diagram: DiagramNode;
  deployments: DeploymentEntry[];
  envSheetUrl: string;
  githubUrl?: string;
  techStack: string[];
  owner?: string;
};

type RepoJson = Omit<PiperRepo, "diagram"> & {
  diagram?: DiagramNode;
};

export const categoryMeta: Record<
  RepoCategory,
  { label: string; description: string; color: string }
> = {
  website: {
    label: "Website",
    description: "Public websites and marketing sites",
    color: "#303134",
  },
  blogs: {
    label: "Blogs",
    description: "Blog and resources sites",
    color: "#35363a",
  },
  taxonomy: {
    label: "Taxonomy",
    description: "Classification and tagging systems",
    color: "#3c4043",
  },
  ai: {
    label: "AI",
    description: "AI and ML services",
    color: "#282a2d",
  },
  api: {
    label: "API",
    description: "Backend APIs and services",
    color: "#383b3d",
  },
  infra: {
    label: "Infra",
    description: "Infrastructure and DevOps",
    color: "#2d2e30",
  },
  mobile: {
    label: "Mobile",
    description: "Mobile applications",
    color: "#414345",
  },
};

function defaultDiagram(repo: RepoJson): DiagramNode {
  const deployChildren: DiagramNode[] = repo.deployments
    .filter((d) => d.type === "site")
    .map((d, i) => ({
      id: `deploy-${i}`,
      label: d.label ?? d.env,
      description: d.url,
      type: "frontend" as const,
    }));

  return {
    id: "root",
    label: repo.name,
    description: repo.aiSummary,
    type: "frontend",
    children:
      deployChildren.length > 0
        ? deployChildren
        : [
            {
              id: "vercel",
              label: "Vercel",
              description: "Hosted on Vercel. Use deployment hooks to redeploy.",
              type: "service",
            },
          ],
  };
}

function normalizeRepo(raw: RepoJson): PiperRepo {
  return {
    ...raw,
    envSheetUrl: raw.envSheetUrl ?? "",
    githubUrl: raw.githubUrl ?? "",
    techStack: raw.techStack ?? ["Vercel"],
    diagram: raw.diagram ?? defaultDiagram(raw),
    deployments: raw.deployments.map((d) => ({
      ...d,
      type: d.type ?? (d.url.includes("api.vercel.com") ? "hook" : "site"),
    })),
  };
}

export const piperRepos: PiperRepo[] = (reposJson as RepoJson[]).map(normalizeRepo);

export function getRepoBySlug(slug: string): PiperRepo | undefined {
  return piperRepos.find((r) => r.slug === slug);
}

export function getReposByCategory(category: RepoCategory): PiperRepo[] {
  return piperRepos.filter((r) => r.category === category);
}

export function getAllCategories(): RepoCategory[] {
  return Array.from(
    new Set(piperRepos.map((r) => r.category))
  ) as RepoCategory[];
}

export function searchRepos(query: string): PiperRepo[] {
  const q = query.toLowerCase();
  return piperRepos.filter(
    (r) =>
      r.name.toLowerCase().includes(q) ||
      r.tagline.toLowerCase().includes(q) ||
      r.aiSummary.toLowerCase().includes(q) ||
      r.category.toLowerCase().includes(q) ||
      (r.label?.toLowerCase().includes(q) ?? false) ||
      r.deployments.some((d) => d.url.toLowerCase().includes(q)) ||
      r.techStack.some((t) => t.toLowerCase().includes(q))
  );
}
