export interface ProjectItem {
  id: string;
  number: string;
  category: string;
  bannerTitleLines: string[];
  bannerSubtitle: string;
  title: string;
  description: string;
  statValue: string;
  statNumber: number;
  statSuffix: string;
  statLabel: string;
  tags: string[];
  theme: "teal" | "sage" | "terracotta";
  featured?: boolean;
  highlights: string[];
  year: string;
  role: string;
  websiteUrl?: string;
  githubUrl?: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface AchievementItem {
  value: string;
  label: string;
  countTarget?: number;
  countSuffix?: string;
}

export interface EducationItem {
  level: string;
  institution: string;
  board: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  distinction?: string;
}

export interface CodingProfileItem {
  id: "github" | "linkedin" | "leetcode" | "hackerrank" | "credly";
  platform: string;
  handle: string;
  href: string;
}

export const portfolio = {
  brand: "Shriyan Thopu.",
  name: "Shriyan Thopu",
  role: "Software Developer",
  location: "Hyderabad, India",
  heroEyebrow: "SOFTWARE DEVELOPER  /  HYDERABAD, INDIA",
  heroHeadingLines: ["Hi, I’m", "Shriyan Thopu."],
  heroDescription:
    "A Computer Science Engineering student passionate about building full-stack applications and AI-powered solutions.",
  socials: {
    github: "https://github.com/shriyanthopu03",
    linkedin: "https://www.linkedin.com/in/shriyan-thopu/",
    resume: "https://resume.shriyanthopu.tech",
  },
  navItems: [
    { id: "home", label: "Home", href: "#top" },
    { id: "about", label: "Education", href: "#about" },
    { id: "skills", label: "Skills", href: "#skills" },
    { id: "work", label: "Projects", href: "#work" },
    { id: "experience", label: "Experience", href: "#experience" },
    { id: "achievements", label: "Achievements", href: "#achievements" },
    { id: "certifications", label: "Certifications", href: "#certifications" },
    { id: "contact", label: "Contact", href: "#contact" },
  ],
  projects: [
    {
      id: "agritrade",
      number: "01",
      category: "MERN + AI CAPSTONE",
      bannerTitleLines: ["AgriTrade"],
      bannerSubtitle: "Farm Produce Procurement & Supply Chain",
      title: "AgriTrade — Farm Produce Procurement & Supply Chain",
      description:
        "An AI-enabled MERN capstone connecting farmers, quality inspectors, buyers, logistics coordinators, and admins with AI chat, crop grading, voice assistance, and English/Telugu/Hindi support.",
      statValue: "5",
      statNumber: 5,
      statSuffix: "",
      statLabel: "Platform roles",
      tags: ["React.js", "Node.js", "Express.js", "MongoDB", "AI + Voice"],
      theme: "terracotta",
      featured: true,
      year: "2026",
      role: "Full-Stack & AI Capstone Developer",
      websiteUrl: "https://agri.shriyanthopu.tech",
      githubUrl: "https://github.com/shriyanthopu03/AgriSevak",
      highlights: [
        "Farmer Dashboard: Farmers register farmland and submit produce/land for quality inspection.",
        "Quality Inspection: Inspectors evaluate registered farmland and record quality/grade assessments.",
        "Buyer Dashboard: Buyers browse farmer, land, and inspection details and purchase verified crops.",
        "Logistics Coordinator: Coordinates handoffs between farmers, buyers, and transportation.",
        "Platform Admin: Oversees users, inspections, orders, and overall platform operations.",
        "AI Features: Integrated AI chat, crop recommendations, automated grading, and voice assistance.",
        "Multilingual Support: Accessible across English, Telugu, and Hindi.",
      ],
    },
    {
      id: "aromi",
      number: "02",
      category: "FULL STACK + AI",
      bannerTitleLines: ["AROMI"],
      bannerSubtitle: "AI Health Agent",
      title: "AROMI — AI Health Agent",
      description:
        "A healthcare assistant for health guidance, prescription analysis, and food image analysis with nutrition estimates.",
      statValue: "12+",
      statNumber: 12,
      statSuffix: "+",
      statLabel: "REST API endpoints",
      tags: ["React", "FastAPI", "MongoDB", "Groq API"],
      theme: "teal",
      year: "2026",
      role: "Full-Stack & AI Engineer",
      websiteUrl: "https://aromi.shriyanthopu.tech",
      githubUrl: "https://github.com/shriyanthopu03/AroMi-AI-Agent",
      highlights: [
        "Built 12+ asynchronous FastAPI endpoints powering chat guidance, prescription OCR extraction, and meal nutrition analysis.",
        "Integrated Groq API low-latency LLM inference for fast, contextual healthcare summaries and dietary breakdowns.",
        "Persisted patient history, saved prescriptions, and meal logs securely in MongoDB with responsive React dashboards.",
      ],
    },
    {
      id: "blog-app",
      number: "03",
      category: "FULL-STACK WEB APP",
      bannerTitleLines: ["Blog"],
      bannerSubtitle: "Application",
      title: "Blog Application",
      description:
        "A publishing platform with separate roles for readers, authors, and admins, supporting article creation, comments, and user management.",
      statValue: "3",
      statNumber: 3,
      statSuffix: "",
      statLabel: "User roles",
      tags: ["React", "Express.js", "MongoDB", "Tailwind CSS"],
      theme: "sage",
      year: "2025",
      role: "Full-Stack Developer",
      websiteUrl: "https://blogapp.shriyanthopu.tech",
      githubUrl: "https://github.com/shriyanthopu03/blog-application_project",
      highlights: [
        "Implemented granular role-based access control (Reader, Author, Admin) across protected Express.js routes.",
        "Designed clean editorial authoring workflows with article publishing, nested comments, and moderation tools.",
        "Crafted a responsive Tailwind CSS frontend backed by indexed MongoDB schemas for fast article discovery.",
      ],
    },
  ] as ProjectItem[],
  experience: [
    {
      company: "Wise Acad",
      role: "Full-Stack MERN Intern",
      period: "Feb–Jun 2026",
      location: "Hyderabad, India",
      bullets: [
        "Built a MERN application and responsive interfaces with React and Tailwind CSS.",
        "Developed authenticated REST endpoints and MongoDB CRUD workflows.",
        "Deployed frontend and backend services with Vercel and Render.",
      ],
    },
    {
      company: "SmartBridge",
      role: "Virtual Internship Program",
      period: "Virtual Internship",
      location: "Remote",
      bullets: [
        "Completed guided hands-on project training through the SmartBridge Virtual Internship Program.",
        "Applied full-stack development concepts and structured problem solving to real-world workflows.",
        "Built and documented project deliverables following industry-aligned practices.",
      ],
    },
  ] as ExperienceItem[],
  about: {
    headingLines: ["Computer Science", "Engineering"],
    degree: "B.Tech, Anurag University",
    period: "2024–2028",
    bio: "Hi, I’m Shriyan Thopu, a Computer Science Engineering student passionate about building full-stack applications and AI-powered solutions.",
  },
  summary: [
    "I am a Computer Science and Engineering undergraduate passionate about software development, full-stack engineering, and artificial intelligence. I enjoy building real-world applications using technologies such as React.js, Node.js, Express.js, Python, and MongoDB.",
    "I have developed multiple projects involving AI-powered applications, agricultural technology platforms, real-time communication systems, and role-based web applications. I am particularly interested in solving complex problems, learning emerging technologies, and building scalable software solutions.",
    "My goal is to become a skilled Software Development Engineer and contribute to impactful technology products while continuously improving my technical and problem-solving abilities.",
  ],
  education: [
    {
      level: "B.Tech, Anurag University · 2024–2028",
      institution: "Computer Science\nEngineering",
      board: "",
    },
    {
      level: "Class 12th · Telangana State Intermediate Board of Education · 2024",
      institution: "Sri Chaitanya Junior Kalasala",
      board: "",
    },
    {
      level: "Class 10th · Council for the Indian School Certificate Examinations · 2022",
      institution: "Johnson Grammar School",
      board: "",
    },
  ] as EducationItem[],
  skillGroups: [
    {
      title: "Frontend",
      skills: ["React.js", "HTML5", "CSS", "Tailwind CSS", "Three.js"],
    },
    {
      title: "Backend",
      skills: ["Python", "Node.js", "Express.js", "REST APIs"],
    },
    {
      title: "Languages",
      skills: ["Python", "Java", "C", "JavaScript"],
    },
    {
      title: "Databases",
      skills: ["MongoDB", "MySQL"],
    },
    {
      title: "AI / ML",
      skills: ["FastAPI"],
    },
    {
      title: "Tools & CS",
      skills: ["Git", "GitHub", "Postman", "VS Code", "Docker", "Figma", "OOP", "DSA", "Full Stack"],
    },
  ] as SkillGroup[],
  achievements: [
    {
      value: "First prize",
      label: "Won first prize at the 2026 GenAI Forge Hackathon. Recognized for building an innovative AI-powered solution under competitive hackathon timelines.",
    },
    {
      value: "200+",
      label: "Solved 200+ data structures and algorithms problems across core computer science topics. Focused on strong logic, optimization, and consistent problem solving.",
      countTarget: 200,
      countSuffix: "+",
    },
    {
      value: "AIR 14,875",
      label: "Achieved AIR 14,875 in the All India Naukri Campus Aptitude Test (AINCAT), a nationwide aptitude assessment. Demonstrated strong analytical and quantitative reasoning among candidates across India.",
    },
  ] as AchievementItem[],
  certifications: [
    {
      title: "Programming in Java",
      issuer: "NPTEL",
      distinction: "Elite + Silver",
    },
    {
      title: "Fundamental Algorithms: Design and Analysis",
      issuer: "NPTEL",
      distinction: "Elite",
    },
    {
      title: "Diploma in Web Development",
      issuer: "Upskillist",
      distinction: "With Distinction",
    },
    {
      title: "Problem Solving (Basic)",
      issuer: "HackerRank",
    },
    {
      title: "Frontend Developer (React)",
      issuer: "HackerRank",
    },
    {
      title: "Introduction to Artificial Intelligence (AI)",
      issuer: "IBM via Coursera",
    },
  ] as CertificationItem[],
  codingProfiles: [
    {
      id: "github",
      platform: "GitHub",
      handle: "@shriyanthopu03",
      href: "https://github.com/shriyanthopu03",
    },
    {
      id: "linkedin",
      platform: "LinkedIn",
      handle: "shriyan-thopu",
      href: "https://www.linkedin.com/in/shriyan-thopu/",
    },
    {
      id: "leetcode",
      platform: "LeetCode",
      handle: "200+ Problems Solved",
      href: "https://leetcode.com/u/5XppTCF9L8/",
    },
    {
      id: "hackerrank",
      platform: "HackerRank",
      handle: "Verified Certificates",
      href: "https://www.hackerrank.com/profile/24eg105h52",
    },
    {
      id: "credly",
      platform: "Credly",
      handle: "Digital Badges",
      href: "https://www.credly.com/users/shriyan-thopu",
    },
  ] as CodingProfileItem[],
  contact: {
    eyebrow: "07  /  CONTACT",
    heading: "Let’s get in touch.",
    subtitle: "Reach out about software engineering roles, internships, or projects.",
    email: "shriyanthopu03@gmail.com",
  },
} as const;
