export type TechnologyCategory =
  | "languages"
  | "frontend"
  | "backend"
  | "databases"
  | "cloud"
  | "devops"
  | "tools"
  | "design";

export interface TechnologyProviderMetadata {
  gitoraFilename?: string;
  skillIconsSlug?: string;
  shieldsSlug?: string;
}

export interface TechnologyItem {
  id: string;
  name: string;
  category: TechnologyCategory;
  color: string;
  aliases: string[];
  keywords: string[];
  providerMetadata: TechnologyProviderMetadata;
}

export const TECHNOLOGY_CATEGORIES: { id: TechnologyCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "languages", label: "Languages" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "databases", label: "Databases" },
  { id: "cloud", label: "Cloud" },
  { id: "devops", label: "DevOps" },
  { id: "tools", label: "Tools" },
  { id: "design", label: "Design" },
];

export const TECHNOLOGY_CATALOG: TechnologyItem[] = [
  // Languages
  {
    id: "typescript",
    name: "TypeScript",
    category: "languages",
    color: "3178C6",
    aliases: ["ts"],
    keywords: ["js", "typed"],
    providerMetadata: { gitoraFilename: "typescript.svg", skillIconsSlug: "ts", shieldsSlug: "typescript" },
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "languages",
    color: "F7DF1E",
    aliases: ["js"],
    keywords: ["web"],
    providerMetadata: { gitoraFilename: "javascript.svg", skillIconsSlug: "js", shieldsSlug: "javascript" },
  },
  {
    id: "python",
    name: "Python",
    category: "languages",
    color: "3776AB",
    aliases: ["py"],
    keywords: ["ai", "data"],
    providerMetadata: { gitoraFilename: "python.svg", skillIconsSlug: "py", shieldsSlug: "python" },
  },
  {
    id: "go",
    name: "Go",
    category: "languages",
    color: "00ADD8",
    aliases: ["golang"],
    keywords: ["backend", "system"],
    providerMetadata: { gitoraFilename: "go.svg", skillIconsSlug: "go", shieldsSlug: "go" },
  },
  {
    id: "rust",
    name: "Rust",
    category: "languages",
    color: "000000",
    aliases: ["rs"],
    keywords: ["systems", "wasm"],
    providerMetadata: { gitoraFilename: "rust.svg", skillIconsSlug: "rust", shieldsSlug: "rust" },
  },
  {
    id: "java",
    name: "Java",
    category: "languages",
    color: "ED8B00",
    aliases: [],
    keywords: ["jvm", "enterprise"],
    providerMetadata: { gitoraFilename: "java.svg", skillIconsSlug: "java", shieldsSlug: "java" },
  },
  {
    id: "cplusplus",
    name: "C++",
    category: "languages",
    color: "00599C",
    aliases: ["cpp"],
    keywords: ["systems"],
    providerMetadata: { gitoraFilename: "cplusplus.svg", skillIconsSlug: "cpp", shieldsSlug: "cplusplus" },
  },

  // Frontend
  {
    id: "react",
    name: "React",
    category: "frontend",
    color: "61DAFB",
    aliases: ["reactjs"],
    keywords: ["ui", "library"],
    providerMetadata: { gitoraFilename: "react.svg", skillIconsSlug: "react", shieldsSlug: "react" },
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "frontend",
    color: "000000",
    aliases: ["next"],
    keywords: ["react", "ssr"],
    providerMetadata: { gitoraFilename: "nextjs.svg", skillIconsSlug: "nextjs", shieldsSlug: "nextdotjs" },
  },
  {
    id: "vue",
    name: "Vue.js",
    category: "frontend",
    color: "4FC08D",
    aliases: ["vuejs"],
    keywords: ["ui", "framework"],
    providerMetadata: { gitoraFilename: "vue.svg", skillIconsSlug: "vue", shieldsSlug: "vuedotjs" },
  },
  {
    id: "angular",
    name: "Angular",
    category: "frontend",
    color: "DD0031",
    aliases: ["ng"],
    keywords: ["spa"],
    providerMetadata: { gitoraFilename: "angular.svg", skillIconsSlug: "angular", shieldsSlug: "angular" },
  },
  {
    id: "tailwindcss",
    name: "Tailwind CSS",
    category: "frontend",
    color: "06B6D4",
    aliases: ["tailwind"],
    keywords: ["css", "styling"],
    providerMetadata: { gitoraFilename: "tailwindcss.svg", skillIconsSlug: "tailwind", shieldsSlug: "tailwindcss" },
  },
  {
    id: "html5",
    name: "HTML5",
    category: "frontend",
    color: "E34F26",
    aliases: ["html"],
    keywords: ["web"],
    providerMetadata: { gitoraFilename: "html5.svg", skillIconsSlug: "html", shieldsSlug: "html5" },
  },
  {
    id: "css3",
    name: "CSS3",
    category: "frontend",
    color: "1572B6",
    aliases: ["css"],
    keywords: ["web", "styling"],
    providerMetadata: { gitoraFilename: "css3.svg", skillIconsSlug: "css", shieldsSlug: "css3" },
  },

  // Backend
  {
    id: "nodejs",
    name: "Node.js",
    category: "backend",
    color: "5FA04E",
    aliases: ["node"],
    keywords: ["runtime", "js"],
    providerMetadata: { gitoraFilename: "nodejs.svg", skillIconsSlug: "nodejs", shieldsSlug: "nodedotjs" },
  },
  {
    id: "express",
    name: "Express",
    category: "backend",
    color: "000000",
    aliases: ["expressjs"],
    keywords: ["node", "api"],
    providerMetadata: { gitoraFilename: "express.svg", skillIconsSlug: "express", shieldsSlug: "express" },
  },
  {
    id: "fastapi",
    name: "FastAPI",
    category: "backend",
    color: "009688",
    aliases: [],
    keywords: ["python", "api"],
    providerMetadata: { gitoraFilename: "fastapi.svg", skillIconsSlug: "fastapi", shieldsSlug: "fastapi" },
  },
  {
    id: "graphql",
    name: "GraphQL",
    category: "backend",
    color: "E10098",
    aliases: ["gql"],
    keywords: ["api", "query"],
    providerMetadata: { gitoraFilename: "graphql.svg", skillIconsSlug: "graphql", shieldsSlug: "graphql" },
  },
  {
    id: "nest",
    name: "NestJS",
    category: "backend",
    color: "E0234E",
    aliases: ["nestjs"],
    keywords: ["backend", "typescript"],
    providerMetadata: { gitoraFilename: "nest.svg", skillIconsSlug: "nestjs", shieldsSlug: "nestjs" },
  },

  // Databases
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "databases",
    color: "4169E1",
    aliases: ["postgres"],
    keywords: ["sql", "db"],
    providerMetadata: { gitoraFilename: "postgresql.svg", skillIconsSlug: "postgres", shieldsSlug: "postgresql" },
  },
  {
    id: "mongodb",
    name: "MongoDB",
    category: "databases",
    color: "47A248",
    aliases: ["mongo"],
    keywords: ["nosql", "db"],
    providerMetadata: { gitoraFilename: "mongodb.svg", skillIconsSlug: "mongodb", shieldsSlug: "mongodb" },
  },
  {
    id: "redis",
    name: "Redis",
    category: "databases",
    color: "FF4438",
    aliases: [],
    keywords: ["cache", "db"],
    providerMetadata: { gitoraFilename: "redis.svg", skillIconsSlug: "redis", shieldsSlug: "redis" },
  },
  {
    id: "sqlite",
    name: "SQLite",
    category: "databases",
    color: "003B57",
    aliases: [],
    keywords: ["sql", "embedded"],
    providerMetadata: { gitoraFilename: "sqlite.svg", skillIconsSlug: "sqlite", shieldsSlug: "sqlite" },
  },

  // Cloud
  {
    id: "aws",
    name: "AWS",
    category: "cloud",
    color: "232F3E",
    aliases: ["amazon"],
    keywords: ["cloud", "hosting"],
    providerMetadata: { gitoraFilename: "aws.svg", skillIconsSlug: "aws", shieldsSlug: "amazonwebservices" },
  },
  {
    id: "gcp",
    name: "Google Cloud",
    category: "cloud",
    color: "4285F4",
    aliases: ["google-cloud"],
    keywords: ["cloud"],
    providerMetadata: { gitoraFilename: "gcp.svg", skillIconsSlug: "gcp", shieldsSlug: "googlecloud" },
  },
  {
    id: "vercel",
    name: "Vercel",
    category: "cloud",
    color: "000000",
    aliases: [],
    keywords: ["deployment", "hosting"],
    providerMetadata: { gitoraFilename: "vercel.svg", skillIconsSlug: "vercel", shieldsSlug: "vercel" },
  },

  // DevOps
  {
    id: "docker",
    name: "Docker",
    category: "devops",
    color: "2496ED",
    aliases: [],
    keywords: ["containers"],
    providerMetadata: { gitoraFilename: "docker.svg", skillIconsSlug: "docker", shieldsSlug: "docker" },
  },
  {
    id: "kubernetes",
    name: "Kubernetes",
    category: "devops",
    color: "326CE5",
    aliases: ["k8s"],
    keywords: ["orchestration"],
    providerMetadata: { gitoraFilename: "kubernetes.svg", skillIconsSlug: "kubernetes", shieldsSlug: "kubernetes" },
  },
  {
    id: "githubactions",
    name: "GitHub Actions",
    category: "devops",
    color: "2088FF",
    aliases: ["gh-actions"],
    keywords: ["cicd"],
    providerMetadata: { gitoraFilename: "githubactions.svg", skillIconsSlug: "githubactions", shieldsSlug: "githubactions" },
  },
  {
    id: "git",
    name: "Git",
    category: "devops",
    color: "F05032",
    aliases: [],
    keywords: ["vcs", "version-control"],
    providerMetadata: { gitoraFilename: "git.svg", skillIconsSlug: "git", shieldsSlug: "git" },
  },

  // Tools
  {
    id: "vscode",
    name: "VS Code",
    category: "tools",
    color: "007ACC",
    aliases: ["code"],
    keywords: ["editor", "ide"],
    providerMetadata: { gitoraFilename: "vscode.svg", skillIconsSlug: "vscode", shieldsSlug: "visualstudiocode" },
  },
  {
    id: "neovim",
    name: "Neovim",
    category: "tools",
    color: "57A143",
    aliases: ["nvim"],
    keywords: ["editor"],
    providerMetadata: { gitoraFilename: "neovim.svg", skillIconsSlug: "vim", shieldsSlug: "neovim" },
  },
  {
    id: "linux",
    name: "Linux",
    category: "tools",
    color: "FCC624",
    aliases: [],
    keywords: ["os"],
    providerMetadata: { gitoraFilename: "linux.svg", skillIconsSlug: "linux", shieldsSlug: "linux" },
  },

  // Design
  {
    id: "figma",
    name: "Figma",
    category: "design",
    color: "F24E1E",
    aliases: [],
    keywords: ["design", "ui"],
    providerMetadata: { gitoraFilename: "figma.svg", skillIconsSlug: "figma", shieldsSlug: "figma" },
  },
];

export function getTechnologyById(id: string): TechnologyItem | undefined {
  return TECHNOLOGY_CATALOG.find((item) => item.id === id);
}

export function searchTechnologies(query: string, category: string = "all"): TechnologyItem[] {
  let items = TECHNOLOGY_CATALOG;
  if (category !== "all") {
    items = items.filter((item) => item.category === category);
  }

  const q = query.toLowerCase().trim();
  const sortAlpha = (a: TechnologyItem, b: TechnologyItem) => a.name.localeCompare(b.name);

  if (!q) {
    return [...items].sort(sortAlpha);
  }

  const tier1Exact: TechnologyItem[] = [];
  const tier2StartsWith: TechnologyItem[] = [];
  const tier3Alias: TechnologyItem[] = [];
  const tier4Keyword: TechnologyItem[] = [];

  for (const item of items) {
    const nameLower = item.name.toLowerCase();
    const idLower = item.id.toLowerCase();

    if (nameLower === q || idLower === q) {
      tier1Exact.push(item);
    } else if (nameLower.startsWith(q) || idLower.startsWith(q)) {
      tier2StartsWith.push(item);
    } else if (item.aliases.some((a) => a.toLowerCase() === q || a.toLowerCase().startsWith(q))) {
      tier3Alias.push(item);
    } else if (
      nameLower.includes(q) ||
      item.keywords.some((k) => k.toLowerCase().includes(q)) ||
      item.aliases.some((a) => a.toLowerCase().includes(q))
    ) {
      tier4Keyword.push(item);
    }
  }

  return [
    ...tier1Exact.sort(sortAlpha),
    ...tier2StartsWith.sort(sortAlpha),
    ...tier3Alias.sort(sortAlpha),
    ...tier4Keyword.sort(sortAlpha),
  ];
}
