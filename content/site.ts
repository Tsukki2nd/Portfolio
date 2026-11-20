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
  name: "John Rogelio Talatala",
  title: "IT Specialist / Vibe Coder",
  description: "Portfolio of John Rogelio Talatala: selected work, experience and contact details.",

  available: true,
  availableText: "Available for work",

  headlineStart: "Engineering solutions for daily operational ",
  headlineHighlight: "friction.",
  intro:
    "an IT Specialist who keeps daily operations running smoothly and builds custom workflows for fast-moving teams. Unlike standard tech support, I bridge hands-on infrastructure management with practical code to automate repetitive busywork away.",

  stack: ["Next.js", "TypeScript", "Chrome Extensions API", "n8n", "Google Apps Script"],

  email: "work.jrtalatala@gmail.com",
  city: "Dasmariñas Cavite",
  resumeUrl: "/resume.pdf", // put your resume.pdf in the public folder

  socials: [
    { label: "GitHub", href: "https://github.com/Tsukki2nd" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/john-rogelio-talatala-7362a7116/" },
    { label: "Instagram", href: "https://instagram.com/lei.misse.rav" },
  ],
};

export const projects: Project[] = [
  {
    title: "Leading our New Center's Construction",
    outcome: "From office layout to setting up network infrastructure, I'm in charge",
    tags: ["Project Management", " Network & Hardware Infrastructure Management"],
    image: undefined,
    href: undefined,
  },
  {
    title: "Browser Extention Tools",
    outcome: "Solving everyday bottlenecks through smart automation.",
    tags: ["JavaScript", "Manifest V3", "Chrome Extensions API", "Google Apps Script", "HTML/CSS"],
  },
/*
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
  */
];

export const experience: ExperienceItem[] = [
  {
    company: "Talkstation - Cavite",
    role: "IT Specialist",
    dates: "March 2025 - Present",
    type: "Full-time",
    summary:
      "Sole IT administrator for two branches in Cavite, managing core server and network infrastructure while providing advanced technical support across the entire technology stack",
    bullets: [
      "Led the establishment of the New Branch from construction planning, office lay-out, electrical and network plan to setting up office infrastructures.",
      "Established and implemented local NAS back-up system, Roles, and File System Auditing.",
      "I built custom automation scripts and Chrome extensions that streamline staff workflows and eliminate repetitive manual tasks."
    ],
    tags: ["Network Infrastructure", "ipTIME NAS & Backup Systems", "Access Control & Auditing", "IT Buildouts", "System Administration"],
    images: [
      { caption: "[Main image: team, office or project]" },
      { caption: "[Image 2]" },
      { caption: "[Image 3]" },
    ],
  },
  {
    company: "Aclan Group of Companies",
    role: "Graphic Artist",
    dates: "September 2024 - February 2025",
    type: "Full-time",
    summary: "Created brand logos, web UI/UX designs, print tarpaulins, promotional videos, and SEO visual assets, while managing social media content and digital presence across all 12 company subsidiaries.",
    bullets: [
      "Design logo, Publication Materials, Tarpaulin, Web UI/UX design, and SEO assets.",
      "Promoted as Social Media Manager to manage social media of all 12 subsidiaries of the Company"
    ],
    tags: ["Figma", "Adobe Illustrator", "Canva", "UI/UX Design", "Graphic Design", "Video Editing", "SEO", "Social Media Management"],
    images: [{ caption: "[Main image]" }, { caption: "[Image 2]" }],
  },
  {
    company: "Project With Linet",
    role: "[Freelance or contract work]",
    dates: "[Start] to [End]",
    type: "Freelance",
    summary: "[Two or three sentences about this work.]",
    bullets: [
      "Academic System Administration: Managed network access controls and security policies via Omada, alongside technical operations and data flow for the Registrar, Student, and Applicant modules.",
      "Network Management: Maintained core network infrastructure to ensure secure, uninterrupted connectivity.",
      ""
    ],
    tags: ["[Tool or skill]"],
    images: [{ caption: "[Main image]" }, { caption: "[Image 2]" }],
  },
  {
    company: "EARIST - Cavite",
    role: "Student Assistant/OJT",
    dates: "January 2023 - August 2024",
    type: "Education",
    summary: "Administered institutional academic systems—managing data flow across Registrar, Student, and Applicant modules—while maintaining Omada network security policies, core connectivity, and rapid hardware/software support to minimize downtime.",
    bullets: [
      "Academic System Administration: Managed network access controls and security policies via Omada, alongside technical operations and data flow for the Registrar, Student, and Applicant modules.",
      "Network Management: Maintained core network infrastructure to ensure secure, uninterrupted connectivity.",
      "IT Support: Maintained IT infrastructures and resolved hardware and software issues rapidly to minimize organizational downtime."
    ],
    tags: ["TP-Link Omada", "Academic Information Systems", "Network Security", "Access Control", "IT Support"],
    images: [{ caption: "[Main image]" }, { caption: "[Image 2]" }],
  },
  {
    company: "Eulogio 'Amang' Rodriguez Institute of Sciene and Technology - Cavite Campus",
    role: "Bachelor of Science in Information Technologuy",
    dates: "October 2020 - August 2024",
    type: "Education",
    summary: "A progressive student leader who gained executive governance and strategic leadership experience as a member of the Board of Trustees.",
    bullets: [
      "Outstanding Student Leader of the Year(2024",
      "Service Awardee (2024)",
      "Online Institute Accreditation for AACCUP (2024)",
      "EARIST Student Trustee/Regent (2023)"
    ],
    tags: [],
    images: [{ caption: "[Main image]" }],
  },
];

export const about = {
  bio: "Highly capable IT Administrator specializing in multi-branch network infrastructure, end-to-end IT support, and enterprise system administration. Proven ability to secure networks, enforce access controls, and leverage expertise in OS deployment, database management, and remote troubleshooting to maximize system reliability and minimize downtime.",
  skills: ["Network Management & Security", "Storage & Data Protection", "Facility & IT Buildouts", "Academic & Enterprise Systems", "Technical Support", "Browser Extension Development", "Web & App Development", "Scripting & Cloud Integration"],
  photo: undefined as string | undefined, // e.g. "/images/me.jpg"
};
