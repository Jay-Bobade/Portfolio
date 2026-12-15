export interface FeaturedProject {
  id: string;
  title: string;
  category: "Data Analytics" | "Generative AI" | "Web & Real-Time" | "IoT & PBL";
  summary: string;
  highlights: string[];
  stack: string[];
  repoName?: string;
  githubUrl?: string;
  liveUrl?: string;
  badge?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  bullets: string[];
}

export interface SkillGroup {
  id: "data" | "ai" | "web";
  label: string;
  items: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  detail?: string;
}

export const PROFILE = {
  name: "Jay Bobade",
  fullName: "Jay Avinash Bobade",
  headline: "Data Analytics, Python & AI Agent Orchestration",
  bio: "Final-year B.Tech Computer Science student (2027) building SQL analytics dashboards, Gemini API apps, and multi-agent SDLC workflows. Currently interning at Bud Ecosystem and open to full-time analyst and engineering roles in Pune.",
  location: "Kolhapur, Maharashtra",
  preferredLocation: "Pune, India",
  availability: "Full-Time Roles (Graduation 2027)",
  email: "jaybobade100@gmail.com",
  phone: "+91-7038998049",
  githubUsername: "Jay-Bobade",
  githubUrl: "https://github.com/Jay-Bobade",
  linkedinUrl: "https://www.linkedin.com/in/jay-bobade-9b9a22293",
  languages: ["English", "Hindi", "Marathi"],
  education: {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "Ashokrao Mane Group of Institutions (AMGOI), Kolhapur",
    university: "DBATU",
    graduationYear: "2027",
    cgpa: "7.1 / 10",
    hsc: "79.33% (2022)",
    ssc: "77.80% (2020)",
    jeeMainsRank: "224133",
  },
};

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "ecommerce-sales-dashboard",
    title: "Ecommerce-sales-dashboard",
    category: "Data Analytics",
    badge: "Live on Streamlit",
    summary:
      "Interactive sales, logistics, and review analytics dashboard built on 7 linked Olist relational tables in DuckDB SQL, with dynamic multi-filtering and custom CSV upload support.",
    highlights: [
      "96,203 delivered orders and 13.18M BRL revenue modeled in DuckDB SQL",
      "Found late deliveries cut avg reviews from 4.30 to 2.57 stars (52.9% bad reviews)",
      "Includes parameterized filters, seller/freight tracking, CSV export, and custom CSV column mapper",
    ],
    stack: ["Python", "DuckDB SQL", "Streamlit", "Plotly", "Pandas", "Parquet"],
    repoName: "Ecommerce-sales-dashboard",
    githubUrl: "https://github.com/Jay-Bobade/Ecommerce-sales-dashboard",
    liveUrl: "https://ecommerce-sales-dashboard-h5hx4esvkjh36pdoptl9zg.streamlit.app/",
  },
  {
    id: "smart-mail-generator",
    title: "Smart Email Generator",
    category: "Generative AI",
    badge: "Live on Vercel",
    summary:
      "Prompt-driven email drafting assistant using Google Gemini API to generate structured outreach, follow-up, and professional email drafts quickly.",
    highlights: [
      "Converts short prompt instructions into tone-appropriate professional emails",
      "Deployed live with interactive web interface and GitHub source",
    ],
    stack: ["Python", "TypeScript", "Google Gemini API", "Streamlit"],
    repoName: "Smart-Mail-Generator",
    githubUrl: "https://github.com/Jay-Bobade/Smart-Mail-Generator",
    liveUrl: "https://smart-mail-generator-five.vercel.app",
  },
  {
    id: "project-discuss-app",
    title: "Real-Time Discussion & Chat App",
    category: "Web & Real-Time",
    summary:
      "Bidirectional web discussion and chat application built for instant room messaging and real-time event updates.",
    highlights: [
      "Implemented WebSocket message broadcasting with Node.js and Socket.io",
      "Designed responsive chat interface in HTML, CSS, and JavaScript",
    ],
    stack: ["Node.js", "Socket.io", "HTML", "CSS", "JavaScript"],
    repoName: "Project-Discuss-Application",
    githubUrl: "https://github.com/Jay-Bobade/Project-Discuss-Application",
  },
  {
    id: "ai-study-assistant",
    title: "AI Study Assistant Chatbot",
    category: "Generative AI",
    summary:
      "Academic Q&A web assistant powered by Google Gemini API with an interactive quiz mode and browser localStorage history.",
    highlights: [
      "Supports interactive study Q&A and quick self-quiz generation",
      "Persists conversation state locally using browser localStorage",
    ],
    stack: ["Python", "Google Gemini API", "HTML", "CSS", "JavaScript"],
  },
  {
    id: "smart-irrigation-pbl",
    title: "Smart Irrigation System",
    category: "IoT & PBL",
    badge: "2nd Rank (PBL)",
    summary:
      "Project-Based Learning automated irrigation prototype that earned 2nd rank in evaluation.",
    highlights: ["Awarded 2nd Rank in college Project-Based Learning showcase"],
    stack: ["IoT", "Embedded Sensors", "Automation"],
  },
  {
    id: "smart-parking-gate",
    title: "Smart Parking Gate System",
    category: "IoT & PBL",
    summary:
      "IoT-based automated parking gate prototype with live open/closed status display.",
    highlights: ["Tracks gate state and displays live open/closed occupancy status"],
    stack: ["IoT", "Status Display"],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "AI Agent Orchestration Intern",
    company: "Bud Ecosystem",
    location: "Bengaluru, India",
    period: "Nov 2026 - Present (3 months)",
    current: true,
    bullets: [
      "Working on AI Agent Orchestration across the Software Development Life Cycle (SDLC), focusing on multi-agent coordination and workflow automation.",
      "Contributed to the AI-SDLC-Factory / Paperclip codebase, including local execution troubleshooting and Gemini adapter onboarding flows.",
    ],
  },
  {
    role: "Web Development Intern",
    company: "LearnFlu",
    location: "Remote",
    period: "Jul 2024 - Sep 2024",
    bullets: [
      "Completed a 3-month technical internship focused on core web development workflows with HTML, CSS, and JavaScript.",
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "data",
    label: "Data & Analytics",
    items: [
      "SQL",
      "DuckDB",
      "Python",
      "Power BI",
      "Tableau",
      "Excel (Pivot Tables, VLOOKUP)",
      "Data Visualization",
      "Google Sheets",
      "Streamlit",
      "Pandas",
      "Plotly",
    ],
  },
  {
    id: "ai",
    label: "Generative AI & Agents",
    items: [
      "AI Agent Orchestration",
      "Multiagent Systems",
      "Google Gemini API",
      "Prompt Engineering",
      "LLM API Integration",
      "SDLC Automation",
    ],
  },
  {
    id: "web",
    label: "Web & Developer Tools",
    items: ["HTML", "CSS", "JavaScript", "Node.js", "Socket.io", "Git", "GitHub", "VS Code"],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Junior Software Developer (SSC/Q0508)",
    issuer: "MSBSVET, Government of Maharashtra",
    detail: "Passed Nov 2025 | Score: 75%",
  },
  {
    title: "Generative AI Foundations",
    issuer: "AWS Academy",
  },
  {
    title: "AI/ML Virtual Internship",
    issuer: "Google for Developers",
  },
  {
    title: "Introduction to Large Language Models",
    issuer: "IBM SkillsBuild",
  },
  {
    title: "Generative AI Mastermind",
    issuer: "Outskill",
  },
  {
    title: "Python Using AI Workshop",
    issuer: "AI for Techies",
  },
];

export const ACHIEVEMENTS: string[] = [
  "Winner, College-Level Coding Competition",
  "2nd Rank, Smart Irrigation System (Project-Based Learning)",
  "Participant, Smart India Hackathon (SIH)",
  "Department Social Media Coordinator (3rd Year)",
];
