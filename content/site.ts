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
  category: string;  // groups the filter buttons on the Projects page, e.g. "Automation"
  year: string;      // e.g. "2026"
  image?: string;    // e.g. "/images/project-one.jpg"
  href?: string;     // link to the live site, repo or case study (makes the whole card clickable)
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
    "I am an IT Specialist who keeps daily operations running smoothly and builds custom workflows for fast-moving teams. Unlike standard tech support, I bridge hands-on infrastructure management with practical code to automate repetitive busywork away.",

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

// PROJECTS: copy one { ... } block to add a project. Delete a block to remove it.
// The filter buttons on the Projects page are made from the "category" words you use.
// The first 3 projects also appear on the home page.
// The three numbers shown under the hero. Change the numbers and labels freely.
export const stats = [
  { value: 3, suffix: "", label: "Web and Application Projects" },
  { value: 4, suffix: "", label: "Certificates and Webinars" },
  { value: 2, suffix: "", label: "Chrome extensions built to automate daily work" },
];

export const projects: Project[] = [
  {
    title: "Talkstation Class Hub",
    outcome:
      "A Chrome extension that scans the class schedule, verifies NAS video folders and sends counts to Google Sheets, with a progress bar and discrepancy warnings. This solves manual counting and checking of everyday videos.",
    tags: ["Chrome Extensions API", "Manifest V3", "Apps Script"],
    category: "Automation",
    year: "2026",
    image: "/images/tshub.png", 
  },
  {
    title: "TS Launcher Monitor",
    outcome:
      "A companion extension for first-time setup, connection checks and update status of the local scanner, in one small popup. It logs launcher activity and detects errors.",
    tags: ["JavaScript", "HTML/CSS", "Chrome Extensions API"],
    category: "Automation",
    year: "2026",
    image: "/images/tslauncher.png",
  },
  {
    title: "Applicant Tracking System (ATS)",
    outcome:
      "This n8n workflow automates resume screening by archiving incoming PDF applications from IMAP to Google Drive, classifying roles via Gemini (ESL Teacher, IT Specialist, or HR Admin), scoring candidates against Google Docs job descriptions, sending Gmail confirmations, and logging evaluations to Google Sheets (with a fallback branch for unrecognized roles).",
    tags: ["n8n", "Google Gemini", "AI Agent", "IMAP", "Google Workspace", "HR Automation"],
    category: "Automation",
    year: "2026",
    image: "/images/n8n.png",
  },
  {
    title: "Biometric Attendance Parser",
    outcome:
      "This n8n workflow automates monthly payroll attendance by parsing uploaded biometrics Excel logs (Attend. Logs), merging them with employee schedules from Google Sheets, classifying daily statuses (ATTENDED, ABSENT, ABNORMAL, REST DAY) along with late and early-out infractions, and exporting the compiled summary into a new Google Sheets report.",
    tags: ["n8n", "Workflow Automation", "JavaScript", "Google Sheets API", "Data Parsing", "HR & Payroll Tech", "Biometrics Processing"],
    category: "Automation",
    year: "2026",
    image: "/images/attendance.png",
  },
  {
    title: "New center buildout",
    outcome:
      "Led construction planning, office layout, and electrical and network plans for the new branch, then set up its IT infrastructure.",
    tags: ["Project Management", "Network & Hardware", "IT Infrastructure", "Capacity Planning"],
    category: "Infrastructure",
    year: "2025",
    image: "/images/cons1.jpg",
  },
  {
    title: "Branch network and NAS backup",
    outcome:
      "Network infrastructure for the new branch plus a local NAS backup system with roles and file system auditing.",
    tags: ["SMB / Network Storage", "RBAC", "Network Architecture", "File System Auditing", "Disaster Recovery"],
    category: "Infrastructure",
    year: "2025",
    image: "/images/cons2.jpg",
  },
  {
    title: "Housekeeping Aid",
    outcome:
      "A progression-based learning app with interactive mini-games and timed quizzes that unlock lessons as you advance.",
    tags: ["Android SDK", "Java", "SQLite", "Firebase"],
    category: "Web & App",
    year: "2025",
    // image: "/images/housekeeping.jpg",   <- remove the // and add your screenshot
  },
  {
    title: "Aclan brand and social design",
    outcome:
      "Logos, tarpaulins, web UI/UX and SEO assets, plus the social media presence of all 12 company subsidiaries.",
    tags: ["Figma", "Illustrator", "Canva"],
    category: "Design",
    year: "2024",
    // image: "/images/aclan.jpg",
  },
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
  { src: "/images/cons1.jpg", caption: "Office Layout" },
  { src: "/images/cons2.jpg", caption: "Network Infrastructure set up" },
  { src: "/images/cons3.jpg", caption: "Cubicle Settings" },
], },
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
    company: "Housekeeping Aid",
    role: "App Developer and UI/UX Designer",
    dates: "July 2025 - October 2025",
    type: "Freelance",
    summary: "A progression-based learning module app featuring interactive mini-games and assessments required to unlock subsequent lessons.",
    bullets: [
      "Gamified Learning",
      "Progression System",
      "Interactive Quizzes with timer"
    ],
    tags: ["Android SDK", "Java", "XML", "SQLite", "Android Studio", "Firebase"],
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
    role: "Bachelor of Science in Information Technology",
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
  photo: "/images/jrdt.jpg",
};
