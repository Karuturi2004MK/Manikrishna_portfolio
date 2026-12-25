export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "leadership", label: "Leadership" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
] as const;

export const NAV_IDS = NAV_LINKS.map((l) => l.id);

export const PROFILE = {
  name: "Karuturi Sri Mani Krishna",
  tagline: "Generative AI Developer | Python Developer",
  fullTagline: "Generative AI Developer | Python Developer | RAG & Agentic AI Enthusiast",
  roles: ["GenAI Developer", "RAG & LangGraph Builder", "Python Developer"],
  headline: "Building intelligent, scalable AI applications with LLMs, RAG and agentic workflows.",
  intro:
    "Passionate about developing intelligent applications using Generative AI, Large Language Models, Retrieval-Augmented Generation, and Python. Focused on building AI-powered chatbots, document intelligence systems, and agentic workflows.",
  about:
    "Computer Science and Engineering graduate with a strong focus on Generative AI, Python development, and intelligent application development. Hands-on experience building AI-powered applications using Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), LangChain, LangGraph, and vector databases. Experienced in developing PDF-based question-answering systems, AI chatbots, and modular RAG workflows, along with professional experience in account management and process coordination. Passionate about building scalable AI solutions and continuously exploring emerging Generative AI technologies.",
  email: "srimanikrishna1112@gmail.com",
  phone: "+91 9059940059",
  phoneHref: "tel:+919059940059",
  photo: "/mkphoto.jpeg",
  photoAlt: "Professional profile photo of Karuturi Sri Mani Krishna",
  resume: "/resume.pdf",
  github: "https://github.com/Karuturi2004MK",
};

export type SocialId = "github" | "linkedin" | "x" | "instagram" | "substack" | "facebook" | "quora" | "reddit";

export const SOCIALS: { id: SocialId; label: string; url: string }[] = [
  { id: "github", label: "GitHub", url: "https://github.com/Karuturi2004MK" },
  { id: "linkedin", label: "LinkedIn", url: "https://www.https://www.linkedin.com/in/manikrishna-karuturi-7757122a5/" },
  { id: "x", label: "X", url: "https://x.com/karuturi2004mk" },
  { id: "instagram", label: "Instagram", url: "https://www.instagram.com/karuturisrimanikrishna/" },
  { id: "substack", label: "Substack", url: "https://substack.com/@karuturi2004mk" },
  { id: "facebook", label: "Facebook", url: "https://www.facebook.com/profile.php?id=61597331639495" },
  { id: "quora", label: "Quora", url: "https://www.quora.com/profile/KARUTURI-SRI-MANI-KRISHNA/" },
  { id: "reddit", label: "Reddit", url: "https://www.reddit.com/user/KARUTURI2004MK/" },
];

export const STATS = [
  { value: 8.75, decimals: 2, label: "CGPA" },
  { value: 4, decimals: 0, label: "Internships / Professional Roles" },
  { value: 3, decimals: 0, label: "Academic Projects" },
  { value: 5, decimals: 0, label: "Certifications" },
];

export type SkillIcon = "brain" | "code" | "layers" | "database" | "wrench";
export const SKILL_GROUPS: { title: string; icon: SkillIcon; skills: string[] }[] = [
  {
    title: "Generative AI",
    icon: "brain",
    skills: [
      "Large Language Models (LLMs)", "Prompt Engineering", "Retrieval-Augmented Generation (RAG)", "Advanced RAG",
      "Chunking Strategies", "Embeddings", "Vector Search", "Semantic Search", "Hybrid Search", "Reranking",
      "AI Agents", "Tool Calling", "Agentic Workflows", "LLM Evaluation",
    ],
  },
  { title: "Programming Languages", icon: "code", skills: ["Python", "SQL"] },
  { title: "Frameworks & Libraries", icon: "layers", skills: ["LangChain", "LangGraph", "FastAPI", "Streamlit"] },
  { title: "Databases", icon: "database", skills: ["PostgreSQL", "ChromaDB"] },
  { title: "Tools & Platforms", icon: "wrench", skills: ["Git", "GitHub", "VS Code", "LangSmith", "Groq API"] },
];

export type ExperienceIcon = "sparkles" | "briefcase" | "cpu" | "cloud";
export const EXPERIENCE: { title: string; company: string; period: string; current: boolean; icon: ExperienceIcon; points: string[] }[] = [
  {
    title: "GenAI Developer Intern", company: "Ticker Academy", period: "October 2026 – Present", current: true, icon: "sparkles",
    points: [
      "Developed AI-powered applications using Python, Large Language Models (LLMs), LangChain, and Retrieval-Augmented Generation (RAG).",
      "Integrated AI APIs and vector databases to build intelligent chatbots and context-aware applications.",
      "Implemented advanced RAG techniques, including hybrid search, reranking, and contextual retrieval to improve response relevance and accuracy.",
      "Developed modular and agentic AI workflows with LangGraph, integrating multiple tools and LLM-based decision-making for intelligent task execution.",
    ],
  },
  {
    title: "Assistant School Account Manager", company: "Uprio", period: "May 2026 – September 2026", current: false, icon: "briefcase",
    points: [
      "Managed school partner accounts, including data tracking, reporting, and process documentation.",
      "Collaborated with internal teams to resolve operational issues and improve workflow efficiency.",
    ],
  },
  {
    title: "Artificial Intelligence Intern", company: "Codec Technologies", period: "2025", current: false, icon: "cpu",
    points: [
      "Applied AI and machine learning concepts to real-world problems through model development, training, and evaluation.",
      "Developed and optimized machine learning models using Python and practical AI workflows.",
    ],
  },
  {
    title: "AI & Machine Learning Virtual Intern", company: "AWS Academy", period: "2024", current: false, icon: "cloud",
    points: [
      "Built predictive models using real-world datasets and cloud-based AI tools.",
      "Gained practical experience in data preprocessing, model training, and deployment workflows.",
    ],
  },
];

export type ProjectIcon = "truck" | "pin" | "fuel" | "cpu" | "activity" | "lock" | "video" | "brain";
export const PROJECTS: { title: string; main: ProjectIcon; side: [ProjectIcon, ProjectIcon]; points: string[]; tags: string[] }[] = [
  {
    title: "Fleet Management System Using IoT and GPS with Fuel Monitoring", main: "truck", side: ["pin", "fuel"],
    points: [
      "Built an IoT-based fleet management system with real-time GPS tracking and fuel monitoring.",
      "Integrated IoT sensors and GPS modules to analyze fuel usage and optimize fleet operations.",
    ],
    tags: ["IoT", "GPS", "Sensors", "Fuel Monitoring"],
  },
  {
    title: "Arduino-Based Alcohol Sensing Engine Lock System", main: "cpu", side: ["activity", "lock"],
    points: [
      "Built an embedded safety system using Arduino and an MQ-3 sensor to detect alcohol levels from breath.",
      "Implemented an automated relay-based engine lock to prevent ignition when intoxication is detected.",
    ],
    tags: ["Arduino", "MQ-3 Sensor", "Embedded Systems", "Relay"],
  },
  {
    title: "Real-Time Video Anomaly Detection Using Deep Learning", main: "video", side: ["brain", "activity"],
    points: [
      "Built a deep learning system to detect abnormal activity in live video streams for surveillance and safety use cases.",
      "Trained neural network models to distinguish normal from anomalous behavior patterns.",
    ],
    tags: ["Deep Learning", "Video Analysis", "Neural Networks", "Anomaly Detection"],
  },
];

export const EDUCATION = [
  { degree: "B.Tech. Computer Science and Engineering", school: "Vel Tech Rangarajan Dr. Sagunthala R&D Institute of Science and Technology", place: "Chennai", period: "2022 – 2026", score: "8.75", scoreLabel: "CGPA" },
  { degree: "Intermediate", school: "Aditya Junior College", place: "Amalapuram", period: "2020 – 2022", score: "81%", scoreLabel: "Percentage" },
  { degree: "Secondary School Certificate (10th)", school: "Konaseema Vidyashram", place: "Mukteswaram", period: "2019 – 2020", score: "70%", scoreLabel: "Percentage" },
];

export type LeadershipIcon = "users" | "compass";
export const LEADERSHIP: { role: string; org: string; period: string; icon: LeadershipIcon; points: string[] }[] = [
  {
    role: "Lead Member", org: "Unnat Bharat Abhiyan (UBA) · Vel Tech University", period: "2022 – Present", icon: "users",
    points: [
      "Contribute to rural development initiatives improving education, awareness, and infrastructure.",
      "Organize awareness programs and skill-development workshops for rural youth in partnership with NGOs and community leaders.",
    ],
  },
  {
    role: "College Admissions Consultant", org: "ADMI-TECH", period: "2023 – Present", icon: "compass",
    points: [
      "Guide students in selecting career paths and college programs based on interests and aptitude.",
      "Support planning and development of a digital platform to simplify college counseling and admissions.",
    ],
  },
];

export const CERTIFICATIONS = [
  { title: "Artificial Intelligence Internship", org: "Codec Technologies" },
  { title: "Automation Explorer Training", org: "UiPath Academy" },
  { title: "Data Structures & Algorithms", org: "Infosys Springboard" },
  { title: "Time Management", org: "Infosys Springboard" },
  { title: "AI & Machine Learning Foundations", org: "AWS Academy" },
];
