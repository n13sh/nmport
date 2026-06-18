export type GithubProject = {
  name: string;
  displayName: string;
  description: string;
  summary: string;
  language: string;
  homepage: string;
  githubUrl: string;
  stack: string[];
  updatedAt: string;
  updatedLabel: string;
};

type GithubApiRepository = {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  pushed_at: string;
};

const githubUsername = "n13sh";

const projectSummaries: Record<string, string> = {
  branch_verse:
    "Fresh full-stack project with a broader technical spread across TypeScript, JavaScript, CSS, and Java, signalling a more ambitious product direction than a simple front-end demo.",
  voice_agent:
    "Voice-focused interactive build combining JavaScript and Python, pushing further into conversational UX, real-time behavior, and AI-adjacent product experimentation.",
  face_recog:
    "Computer-vision oriented project centered on face recognition workflows, showing interest in practical AI applications beyond standard web CRUD patterns.",
  "evolution-prime":
    "Workout helper concept with product-minded UX, live deployment, and a stronger front-end engineering signal than a typical student side project.",
  "vox-agent":
    "Voice agent demo exploring conversational interaction, lightweight interface design, and experimental real-time product experiences.",
  "vox-voice-demo":
    "Compact voice demo focused on communication flow, prototyping speed, and interactive web delivery.",
  "debate_engin11l":
    "Debate engine experiment that leans into interface logic, interactive behavior, and playful problem solving.",
  "deepCoderv1":
    "Experimental coding-oriented project showing curiosity across JavaScript, HTML, CSS, Python, and developer tooling workflows.",
  "deepcoder-old":
    "Earlier iteration of a coding experiment that reflects rapid prototyping and idea evolution in public.",
  "image_generation":
    "Starter repository pointing toward image-generation exploration and creative tooling experiments.",
};

const projectStacks: Record<string, string[]> = {
  branch_verse: ["TypeScript", "JavaScript", "CSS", "Java"],
  voice_agent: ["JavaScript", "Python", "CSS", "HTML"],
  face_recog: ["Python", "Computer Vision", "JavaScript", "HTML"],
  "evolution-prime": ["TypeScript", "JavaScript", "CSS", "Vercel"],
  "vox-agent": ["HTML", "Python", "Voice UX", "Vercel"],
  "vox-voice-demo": ["HTML", "Python", "Voice Demo", "Web UI"],
  "debate_engin11l": ["JavaScript", "HTML", "CSS", "Interactive Logic"],
  "deepCoderv1": ["JavaScript", "Python", "HTML", "CSS"],
  "deepcoder-old": ["Experimentation", "Prototype"],
  "image_generation": ["Creative AI", "Prototype"],
};

const fallbackProjects: GithubProject[] = [
  {
    name: "branch_verse",
    displayName: "Branch Verse",
    description: "",
    summary: projectSummaries.branch_verse,
    language: "TypeScript",
    homepage: "",
    githubUrl: "https://github.com/n13sh/branch_verse",
    stack: projectStacks.branch_verse,
    updatedAt: "2026-04-22T10:50:52Z",
    updatedLabel: "April 2026",
  },
  {
    name: "voice_agent",
    displayName: "Voice Agent",
    description: "",
    summary: projectSummaries.voice_agent,
    language: "JavaScript",
    homepage: "",
    githubUrl: "https://github.com/n13sh/voice_agent",
    stack: projectStacks.voice_agent,
    updatedAt: "2026-04-22T10:43:43Z",
    updatedLabel: "April 2026",
  },
  {
    name: "face_recog",
    displayName: "Face Recog",
    description: "",
    summary: projectSummaries.face_recog,
    language: "Python",
    homepage: "",
    githubUrl: "https://github.com/n13sh/face_recog",
    stack: projectStacks.face_recog,
    updatedAt: "2026-04-22T10:42:25Z",
    updatedLabel: "April 2026",
  },
  {
    name: "evolution-prime",
    displayName: "Evolution Prime",
    description: "All around workout helper",
    summary: projectSummaries["evolution-prime"],
    language: "TypeScript",
    homepage: "https://evolution-prime.vercel.app",
    githubUrl: "https://github.com/n13sh/evolution-prime",
    stack: projectStacks["evolution-prime"],
    updatedAt: "2026-04-06T11:11:12Z",
    updatedLabel: "April 2026",
  },
  {
    name: "vox-agent",
    displayName: "Vox Agent",
    description: "voice agent demo",
    summary: projectSummaries["vox-agent"],
    language: "HTML",
    homepage: "https://vox-agent-six.vercel.app",
    githubUrl: "https://github.com/n13sh/vox-agent",
    stack: projectStacks["vox-agent"],
    updatedAt: "2026-03-12T06:52:54Z",
    updatedLabel: "March 2026",
  },
  {
    name: "vox-voice-demo",
    displayName: "Vox Voice Demo",
    description: "voice agent for demo",
    summary: projectSummaries["vox-voice-demo"],
    language: "HTML",
    homepage: "https://vox-voice-demo.vercel.app",
    githubUrl: "https://github.com/n13sh/vox-voice-demo",
    stack: projectStacks["vox-voice-demo"],
    updatedAt: "2026-03-11T08:09:56Z",
    updatedLabel: "March 2026",
  },
  {
    name: "debate_engin11l",
    displayName: "Debate Engine",
    description: "debate engin",
    summary: projectSummaries["debate_engin11l"],
    language: "JavaScript",
    homepage: "",
    githubUrl: "https://github.com/n13sh/debate_engin11l",
    stack: projectStacks["debate_engin11l"],
    updatedAt: "2026-03-11T08:09:41Z",
    updatedLabel: "March 2026",
  },
  {
    name: "deepCoderv1",
    displayName: "DeepCoder V1",
    description: "",
    summary: projectSummaries["deepCoderv1"],
    language: "JavaScript",
    homepage: "",
    githubUrl: "https://github.com/n13sh/deepCoderv1",
    stack: projectStacks["deepCoderv1"],
    updatedAt: "2026-03-16T03:49:26Z",
    updatedLabel: "March 2026",
  }
];

function titleCaseProject(name: string) {
  return name
    .split(/[-_]/g)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function formatMonthYear(dateString: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
  }).format(new Date(dateString));
}

function normalizeProject(repository: GithubApiRepository): GithubProject {
  return {
    name: repository.name,
    displayName: titleCaseProject(repository.name),
    description: repository.description ?? "",
    summary:
      projectSummaries[repository.name] ??
      repository.description ??
      "Public project from Nimesh U's GitHub profile.",
    language: repository.language ?? "Multi-stack",
    homepage: repository.homepage ?? "",
    githubUrl: repository.html_url,
    stack: projectStacks[repository.name] ?? [repository.language ?? "Web"],
    updatedAt: repository.pushed_at,
    updatedLabel: formatMonthYear(repository.pushed_at),
  };
}

export async function getGithubProjects() {
  try {
    const response = await fetch(
      `https://api.github.com/users/${githubUsername}/repos?per_page=100&sort=updated`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "nimesh-portfolio",
        },
        next: {
          revalidate: 3600,
        },
      },
    );

    if (!response.ok) {
      return fallbackProjects;
    }

    const repositories = (await response.json()) as GithubApiRepository[];

    return repositories
      .filter((repository) => !repository.name.toLowerCase().includes("old"))
      .map(normalizeProject)
      .sort(
        (left, right) =>
          new Date(right.updatedAt).getTime() - new Date(left.updatedAt).getTime(),
      );
  } catch {
    return fallbackProjects;
  }
}

export function getFallbackProjects() {
  return fallbackProjects;
}
