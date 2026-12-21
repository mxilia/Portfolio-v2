export interface Activity {
  logo?: string;
  event: string;
  role: string;
  time: string;
  description: string;
  bullets?: string[];
}

export const IT_RELATED_ACTIVITIES: Activity[] = [
  {
    logo: "/logo/uni/intaniamusicfest2027_logo.png",
    event: "Intania Music Fest 2027",
    role: "Project Manager",
    time: "Dec 2026 - Present",
    description: "",
    bullets: [],
  },
  {
    event: "FECamp 20th",
    role: "Senior Backend Developer",
    time: "Dec 2026 - Present",
    description: "",
    bullets: [],
  },
  {
    logo: "/logo/uni/comengolympics2027_logo.png",
    event: "ComEng Olympics 2027",
    role: "Backend Developer",
    time: "Dec 2026 - Present",
    description: "",
    bullets: [],
  },
  {
    logo: "/logo/uni/opencomcu2026_logo.png",
    event: "OpenCom CU 2026",
    role: "Backend Developer",
    time: "Nov 2026 - Dec 2026",
    description: "",
    bullets: [],
  },
  {
    logo: "/logo/uni/intaniajobfair2026_logo.png",
    event: "Intania Job Fair 2026",
    role: "Product Manager",
    time: "Sep 2026 - Oct 2026",
    description: "",
    bullets: [],
  },
  {
    logo: "/logo/uni/vishnu24_logo.png",
    event: "Vishnu 24th",
    role: "Frontend Developer",
    time: "June 2026 - July 2026",
    description: "",
    bullets: [],
  },
  {
    logo: "/logo/uni/fecamp19_logo.png",
    event: "FECamp 19",
    role: "Junior Frontend Developer",
    time: "Oct 2025 - May 2026",
    description: "",
    bullets: [
      "Contributed to the development and helped maintain frontend features using Next.js, Tailwind CSS and ShadCN.",
      "Learned about collaboration and agile development process.",
      "Learned about GitHub workflow and project management.",
    ],
  },
];

export const EXTRACURRICULAR_ACTIVITIES: Activity[] = [
  {
    logo: "/logo/uni/comengolympics2027_logo.png",
    event: "ComEng Olympics 2027",
    role: "Sports Department",
    time: "Dec 2026 - Present",
    description: "",
  },
  {
    logo: "",
    event: "Intania Museum 2026",
    role: "Story Department",
    time: "Sep 2026 - Oct 2026",
    description: "",
  },
  {
    event: "Hello Computer Programming 53",
    role: "Activity Department",
    time: "July 2026 - Aug 2026",
    description: "",
  },
];
