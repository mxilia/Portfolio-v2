export interface Work {
  logo: string;
  company: string;
  role: string;
  time: string;
  description?: string;
  bullets?: string[];
}

export const WORK: Work[] = [
  {
    logo: "/logo/work/innovasive_logo.jpeg",
    company: "Innovasive",
    role: "Frontend Developer Intern",
    time: " 17 May 2026 - 31 July 2026",
    bullets: [
      "Developed and implemented user stories using React with AI workflow.",
      "Participated in daily team meetings, project meetings, sprint meetings to stay aligned with the team.",
      "Coordinated and communicated with other teams to ensure smooth and eﬃcient development.",
      "Managed and tracked product backlog items using Plane and collaborated with designers through Figma.",
    ],
  },
];
