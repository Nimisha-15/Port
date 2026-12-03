// All portfolio content lives here. Edit this file to update the site.
// Replace "#" links with real URLs.

export const profile = {
  name: "Nimisha Kumari",
  initials: "NK",
  role: "Full-Stack Developer",
  tagline:
    "I build fast, accessible web products with Next.js, React, TypeScript and Node.js. B.Tech CSE (AI/ML) student open to Software Developer roles.",
  email: "nimishakum511@gmail.com",
  phone: "+91 89828 49203",
  phoneHref: "+918982849203",
  linkedin: "https://www.linkedin.com/in/nimisha-kumari-571669252",
  github: "https://github.com/Nimisha-15",
  location: "Bhopal, India",
};

export const stats = [
  { value: "30%", label: "Less formatting time for content teams" },
  { value: "90%", label: "Content records under role-based access" },
  { value: "2+", label: "Production apps shipped" },
];

export const about = [
  "I'm a full-stack developer who enjoys turning messy editorial workflows into clean, reliable software. At Sheryians Private Limited I built an admin blogging CMS from end to end, from the rich-text editor to REST APIs and cloud media storage.",
  "I also built MyGPT, an AI chat platform with JWT authentication, OpenAI integration and persistent conversations. I care about clear data models, secure endpoints and interfaces that stay fast as they grow.",
];

export const focus = [
  { title: "Frontend", text: "Next.js, React, TypeScript, responsive layouts" },
  { title: "Backend", text: "Node.js, Express, REST APIs, JWT, RBAC" },
  { title: "Cloud & AI", text: "AWS S3, ImageKit, OpenAI API" },
  { title: "Foundations", text: "Data structures, algorithms, OOP" },
];

export const experience = [
  {
    role: "Full Stack Developer Intern",
    company: "Sheryians Private Limited",
    location: "Bhopal, India",
    period: "Jan 2026 – Mar 2026",
    points: [
      "Built a full-stack admin blogging CMS with Next.js 14, React 18, TypeScript and MongoDB, replacing manual publishing with one platform.",
      "Implemented a BlockNote rich-text editor with slash commands and media uploads, reducing formatting time by 30%.",
      "Developed content lifecycle management (draft, publish, edit, archive, delete) with role-based access control across 90% of content records.",
      "Added slug-based search, status filtering, infinite scroll and pagination, reducing content lookup time.",
      "Designed modular REST APIs and integrated AWS S3 for media storage, decoupling media handling from the application server.",
      "Deployed on Vercel and AWS, handling environment configuration and releases.",
    ],
  },
];

export const projects = [
  {
    title: "Sheryians Blog Platform",
    subtitle: "Admin CMS & public blog",
    stack: ["Next.js", "React", "TypeScript", "Node.js", "MongoDB", "AWS S3"],
    points: [
      "Admin CMS for creating, editing, publishing, archiving and deleting posts.",
      "BlockNote editor with structured blocks, slash commands and media uploads.",
      "Full-text search, status filtering and infinite scrolling.",
    ],
    live: "http://hire.sheryians.com/",
    github: "https://github.com/orgs/test-organization-sheryians/repositories?q=contributed-by%3A%40me",
    accent: "#7c9cff",
  },
  {
    title: "MyGPT",
    subtitle: "Full-stack AI platform",
    stack: ["React", "Node.js", "Express", "MongoDB", "OpenAI API", "ImageKit"],
    points: [
      "Persistent, multi-turn AI conversations with streaming responses.",
      "JWT authentication protecting private chats and API endpoints.",
      "Rate limiting, token handling and ImageKit media offloading.",
    ],
    live: "https://boxto.netlify.app/",
    github: "https://github.com/Nimisha-15/Own-gpt-Frontend",
    accent: "#5eead4",
  },
];

export const skills = [
  { group: "Languages", items: ["JavaScript (ES6+)", "TypeScript", "Python", "SQL", "C", "C++"] },
  { group: "Frontend", items: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "Responsive Design"] },
  { group: "Backend", items: ["Node.js", "Express.js", "REST APIs", "JWT", "RBAC", "CORS"] },
  { group: "Databases", items: ["MongoDB", "Mongoose", "SQL"] },
  { group: "Cloud & AI", items: ["AWS S3", "ImageKit", "OpenAI API", "Claude", "GitHub Copilot"] },
  { group: "Tools", items: ["Git", "GitHub", "Postman", "Vercel", "OOP", "DSA"] },
];

export const education = [
  {
    title: "B.Tech in Computer Science & Engineering",
    detail: "Specialisation in AI & Machine Learning · Oriental College of Technology, Bhopal",
    highlight: "CGPA 7.7",
    period: "2023 – 2027",
  },
  {
    title: "Full Stack Internship Completion Certificate",
    detail: "Sheryians Coding School",
    highlight: "Full Stack",
    period: "Completed",
  },
];
