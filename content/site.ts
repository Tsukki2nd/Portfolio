// ============================================================
//  EDIT THIS FILE to change the text on your website.
//  Open it in Notepad++, change the words between the quotes,
//  save, and the site updates.
//
//  Images: put your picture files in the  public/images  folder,
//  then write the path here, for example:  src: "/images/team.jpg"
//  Leave  src  out (or delete the line) to show a placeholder box.
// ============================================================

export type Img = {
  src?: string;      // e.g. "/images/office.jpg"
  alt?: string;      // short description for screen readers
  caption?: string;  // text shown under the image in Gallery view
};

export type Project = {
  title: string;
  outcome: string;
  tags: string[];
  image?: string;    // e.g. "/images/project-one.jpg"
  href?: string;     // link to the live site, repo or case study
};

export type ExperienceItem = {
  company: string;
  role: string;
  dates: string;
  type: string;      // Full-time, Freelance, Education...
  summary: string;
  bullets: string[];
  tags: string[];
  images: Img[];     // add as many as you like, the first one is shown large
};

export const site = {
  name: "[Your Name]",
  title: "Web Designer & Developer",
  description: "Portfolio of [Your Name]: selected work, experience and contact details.",

  available: true,
  availableText: "Available for work",

  headlineStart: "I design and build web experiences that people",
  headlineHighlight: "remember.",
  intro:
    "[One or two sentences about what you do, who you do it for, and what makes your work different.]",

  stack: ["Next.js", "TypeScript", "[Your tool]", "[Your tool]", "[Your tool]"],

  email: "you@example.com",
  city: "[Your city]",
  resumeUrl: "/resume.pdf", // put your resume.pdf in the public folder

  socials: [
    { label: "GitHub", href: "https://github.com/your-username" },
    { label: "LinkedIn", href: "https://linkedin.com/in/your-username" },
    { label: "Instagram", href: "https://instagram.com/your-username" },
  ],
};

export const projects: Project[] = [
  {
    title: "[Project one]",
    outcome: "[One line: what changed because of your work]",
    tags: ["Next.js", "Design"],
    image: undefined,
    href: undefined,
  },
  {
    title: "[Project two]",
    outcome: "[One-line outcome]",
    tags: ["Branding"],
  },
  {
    title: "[Project three]",
    outcome: "[One-line outcome]",
    tags: ["Web"],
  },
  {
    title: "[Project four]",
    outcome: "[One-line outcome]",
    tags: ["Mobile"],
  },
  {
    title: "[Project five]",
    outcome: "[One-line outcome]",
    tags: ["Design"],
  },
];

export const experience: ExperienceItem[] = [
  {
    company: "[Company name]",
    role: "[Current role title]",
    dates: "[Start] to Present",
    type: "Full-time",
    summary:
      "[Two or three sentences about your role, the team and the problem you were hired to solve.]",
    bullets: [
      "[Key responsibility or achievement, ideally with a result]",
      "[Key responsibility or achievement, ideally with a result]",
      "[Key responsibility or achievement, ideally with a result]",
    ],
    tags: ["[Tool or skill]", "[Tool or skill]", "[Tool or skill]"],
    images: [
      { caption: "[Main image: team, office or project]" },
      { caption: "[Image 2]" },
      { caption: "[Image 3]" },
    ],
  },
  {
    company: "[Company name]",
    role: "[Previous role title]",
    dates: "[Start] to [End]",
    type: "Full-time",
    summary: "[Two or three sentences about this role.]",
    bullets: [
      "[Key responsibility or achievement]",
      "[Key responsibility or achievement]",
    ],
    tags: ["[Tool or skill]", "[Tool or skill]"],
    images: [{ caption: "[Main image]" }, { caption: "[Image 2]" }],
  },
  {
    company: "[Studio or client]",
    role: "[Freelance or contract work]",
    dates: "[Start] to [End]",
    type: "Freelance",
    summary: "[Two or three sentences about this work.]",
    bullets: ["[Key responsibility or achievement]"],
    tags: ["[Tool or skill]"],
    images: [{ caption: "[Main image]" }, { caption: "[Image 2]" }],
  },
  {
    company: "[University or school]",
    role: "[Degree or program]",
    dates: "[Start] to [End]",
    type: "Education",
    summary: "[One or two sentences about your studies.]",
    bullets: ["[Highlight, award or thesis]"],
    tags: [],
    images: [{ caption: "[Main image]" }],
  },
];

export const about = {
  bio: "[A short bio in two or three sentences: where you're based, what you care about, and how you like to work with clients or teams.]",
  skills: ["[Skill one]", "[Skill two]", "[Skill three]", "[Skill four]", "[Skill five]"],
  photo: undefined as string | undefined, // e.g. "/images/me.jpg"
};
