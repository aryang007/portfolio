export const PROFILE = {
    name: "Aryan Gupta",
    role: "Software Engineer",
    subRole: "Python & Backend Specialist",
    tagline: "Engineering thoughtful digital systems with Python, APIs, and modern web technologies.",
    email: "contact@aryangupta.dev", // Placeholder, will use generic or #
    github: "https://github.com/aryan-gupta", // Placeholder
    linkedin: "https://linkedin.com/in/aryan-gupta", // Placeholder
    location: "India",
};

export const SKILLS = [
    {
        category: "Languages",
        items: ["Python", "TypeScript", "JavaScript", "SQL", "C++"],
    },
    {
        category: "Backend & Systems",
        items: ["FastAPI", "Django", "Node.js", "PostgreSQL", "Redis", "Docker"],
    },
    {
        category: "Frontend & Design",
        items: ["Next.js 14", "React", "Tailwind CSS", "Framer Motion", "GSAP"],
    },
    {
        category: "AI & Data",
        items: ["LangChain", "OpenAI API", "Pandas", "NumPy", "Vector Databases"],
    },
];

export const PROJECTS = [
    {
        id: "humanoid-ai",
        title: "Humanoid AI Assistant",
        tagline: "Voice-activated AI agent with situational awareness.",
        description:
            "A sophisticated voice assistant capable of maintaining context, executing system commands, and interacting with external APIs. Built to bridge the gap between traditional chatbots and actionable system agents.",
        tech: ["Python", "OpenAI API", "Text-to-Speech", "PyAudio", "System APIs"],
        features: [
            "Real-time voice processing and response",
            "Context-aware conversation management",
            "Local system control and automation",
            "Modular command architecture",
        ],
        links: {
            demo: "#",
            repo: "#",
        },
        image: "/projects/humanoid.jpg", // We will need to generate or place a placeholder
    },
    {
        id: "portfolio-v1",
        title: "Portfolio Website",
        tagline: "High-performance personal brand showcase.",
        description:
            "Built with Next.js 14 and Framer Motion to demonstrate refined frontend engineering capabilities and attention to detail.",
        tech: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
        links: {
            demo: "#",
            repo: "#",
        },
        image: "/projects/portfolio.jpg",
    },
];

export const TIMELINE = [
    {
        year: "2022 - 2026",
        title: "B.Tech in Information Technology",
        institution: "Dr. A.P.J. Abdul Kalam Technical University (AKTU)",
        description:
            "Building a strong foundation in Computer Science, Algorithms, and System Design. Focused on backend development and AI electives.",
    },
    {
        year: "2024",
        title: "Advanced Backend Engineering",
        institution: "Self-Directed Learning",
        description:
            "Mastered Python-based microservices, asynchronous programming with FastAPI, and database optimization techniques.",
    },
    {
        year: "2025",
        title: "AI & LLM Integration",
        institution: "Project Research",
        description:
            "Deep dive into Large Language Models, prompt engineering, and building agentic workflows using Python and LangChain.",
    },
];
