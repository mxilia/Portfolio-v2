export interface Project {
  name: string;
  assetsDir?: string;
  tags?: string[];
  description: string;
  visitUrl?: string;
  githubUrl?: string;
}

export const PROJECTS: Project[] = [
  {
    name: "Quonet - Post Forum Website",
    assetsDir: "/project/quonet",
    tags: [
      "Go",
      "Fiber v2",
      "GORM",
      "Next.js",
      "Typescript",
      "Supabase",
      "Redis",
      "PostgreSQL",
      "AWS",
      "GitHub Actions",
      "Docker",
    ],
    description:
      "A full-stack forum application enabling users to create, read, like, and\
        delete posts, customize their profiles, and view randomized feeds, with\
        built-in moderation tools and a comprehensive admin dashboard.",
    visitUrl: "https://www.quonet.dev",
    githubUrl: "https://github.com/mxilia/Quonet-backend",
  },
  {
    name: "Next.js team template",
    // assetsDir: "/project/quonet",
    tags: ["Next.js", "husky", "feature-based", "Typescript"],
    description:
      "A Next.js template with feature-based architecture and pre-configured tools for team development.",
    githubUrl: "https://github.com/mxilia/Nextjs-team-template",
  },
];
