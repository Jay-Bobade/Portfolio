export interface FeaturedProject {
  id: string;
  title: string;
  category: "Data Analytics" | "Generative AI" | "Web & Real-Time" | "IoT & PBL";
  problem: string;
  approach: string;
  outcome: string;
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
    problem:
      "Raw Olist e-commerce records span 7 disconnected CSV tables (orders, items, products, translations, payments, reviews, customers), making multi-table revenue and late-delivery root-cause analysis error-prone.",
    approach:
      "Modeled DuckDB SQL fact tables (item_facts, order_facts) with parameterized filters (date, state, category, payment), ZSTD Parquet startup (6.87 MB), seller/freight views, and a custom CSV column mapper.",
    outcome:
      "Analyzed 96,203 delivered orders (13.18M BRL revenue); showed late deliveries drop average reviews from 4.30 to 2.57 stars (52.9% bad reviews vs. 9.1%) and freight varies from 13.9% (SP) to 26.2% (MA).",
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
    problem:
      "Drafting tailored outreach, follow-up, and professional emails repeatedly from scratch slows down everyday communication workflows.",
    approach:
      "Integrated the Google Gemini API with structured prompt inputs, input validation, and formatted draft rendering in a web interface.",
    outcome:
      "Deployed live on Vercel with public GitHub source so users can generate context-aware email drafts from short prompts.",
    stack: ["Python", "TypeScript", "Google Gemini API", "Streamlit"],
    repoName: "Smart-Mail-Generator",
    githubUrl: "https://github.com/Jay-Bobade/Smart-Mail-Generator",
    liveUrl: "https://smart-mail-generator-five.vercel.app",
  },
  {
    id: "project-discuss-app",
    title: "Real-Time Discussion & Chat App",
    category: "Web & Real-Time",
    problem:
      "Standard request-response web forms introduce noticeable lag during active group discussions.",
    approach:
      "Implemented bidirectional WebSocket event channels with Node.js and Socket.io paired with an HTML, CSS, and JavaScript chat UI.",
    outcome:
      "Enabled instant room messaging and real-time client updates, with source published on GitHub.",
    stack: ["Node.js", "Socket.io", "HTML", "CSS", "JavaScript"],
    repoName: "Project-Discuss-Application",
    githubUrl: "https://github.com/Jay-Bobade/Project-Discuss-Application",
  },
  {
    id: "ai-study-assistant",
    title: "AI Study Assistant Chatbot",
    category: "Generative AI",
    problem:
      "Students switching between static reading notes and separate quiz tools lose study history between sessions.",
    approach:
      "Connected the Google Gemini API with an interactive quiz toggle and browser localStorage conversation persistence.",
    outcome:
      "Provided structured academic Q&A and instant self-testing inside a single lightweight web interface.",
    stack: ["Python", "Google Gemini API", "HTML", "CSS", "JavaScript"],
  },
  {
    id: "smart-irrigation-pbl",
    title: "Smart Irrigation System",
    category: "IoT & PBL",
    badge: "2nd Rank (PBL)",
    problem:
      "Manual watering schedules waste water when soil moisture levels vary across conditions.",
    approach:
      "Built an automated sensor-driven Project-Based Learning irrigation prototype for college evaluation.",
    outcome:
      "Awarded 2nd Rank in the Project-Based Learning showcase.",
    stack: ["IoT", "Embedded Sensors", "Automation"],
  },
  {
    id: "smart-parking-gate",
    title: "Smart Parking Gate System",
    category: "IoT & PBL",
    problem:
      "Drivers entering small lots lack instant visibility into whether a gate or bay is open or closed.",
    approach:
      "Built an IoT automated parking gate prototype with an integrated status display.",
    outcome:
      "Delivered clear real-time open and closed gate signaling for small-lot automation.",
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
