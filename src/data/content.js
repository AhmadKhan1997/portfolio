export const PROJECTS = [
  {
    id: 1,
    name: "Bank Ticket Management System",
    description: "Real-time queue management system with live WebSocket sync, JWT auth with RBAC, and Google Cloud Text-to-Speech announcements. Built and deployed solo, fully containerized with Docker.",
    tags: ["Django", "React", "Redis", "PostgreSQL", "WebSockets"],
    liveUrl: "https://bank-ticket-management-system.vercel.app",
    codeUrl: "https://github.com/yourusername/bank-ticket-management-system",
    featured: true,
  },
  {
    id: 2,
    name: "AI-Assisted Emotion Detection Platform",
    description: "BSc Final Year Project: A clinician-facing platform that processes consultation videos with a fine-tuned deep learning model to classify emotional states frame-by-frame, with multi-tenant patient data isolation enforced via JWT and RBAC.",
    tags: ["Python", "Django", "React", "OpenCV", "MongoDB", "FireBase"],
    liveUrl: null,
    codeUrl: null,
    featured: false,
  },
  {
    id: 3,
    name: "Smart IoT ADAS Cockpit",
    description: "Advanced driver assistance system built with multiple sensors, processing real-time data on embedded hardware.",
    tags: ["Python", "C++", "Rasberry Pi", "Arduino", "Sensors"],
    liveUrl: null,
    codeUrl: "https://github.com/AhmadKhan1997/Smart-IoT-ADAS-Cockpit",
    featured: false,
  },
  {
    id: 4,
    name: "Cardiff University RAG Chatbot For Admission Department",
    description: "MSc Dissertaion project: Building a Agentic RAG system using LlamaIndex, Qdrant, and Groq. Built an async ingestion pipeline, a metadata-filtered retrieval system that cut context windows by 46%, and a multi-agent routing architecture for edge-case queries.",
    tags: ["Python", "LlamaIndex", "Qdrant", "Groq"],
    liveUrl: null,
    codeUrl: null,
    featured: false,
  },
  {
    id: 5,
    name: "ROS/Gazebo Path Planning",
    description: "Simulated and compared RRT-Connect, RRT*, and A* pathfinding algorithms for robotic motion planning in a Gazebo environment as part of MSc coursework.",
    tags: ["Python", "ROS", "Gazebo", "Path Planning"],
    liveUrl: null,
    codeUrl: "https://github.com/AhmadKhan1997/ROS-Gazebo-Path-Planning",
    featured: false,
  },
  {
    id: 6,
    name: "Cross The Road: Frog Edition",
    description: "A browser-based arcade game with progressive difficulty, escalating scoring, and a persistent high score. Built with a config-driven difficulty curve and object-oriented entity design (Player/Vehicle) sharing a consistent update/draw interface, so gameplay balance can be tuned without touching game logic.",
    tags: ["JavaScript", "HTML5 Canvas", "OOP"],
    liveUrl: "https://cross-the-road-game-javascript.vercel.app/",
    codeUrl: "https://github.com/AhmadKhan1997/cross-the-road-game-javascript",
    featured: false,
  },
  
];

export const EXPERIENCE = [
  {
    id: 1,
    role: "Full-Stack Software Developer",
    company: "ALTMedia",
    period: "Jul 2024 – Aug 2025",
    location: "Karachi, Pakistan",
    points: [
      "Built and maintained backend infrastructure for 3 SaaS applications, including one large-scale deployment for a multinational client supporting 100-200+ users.",
      "Designed 15+ REST APIs following SOLID principles, reducing data retrieval time by 10%.",
      "Wrote automated tests with Pytest and Jest, catching bugs before deployment.",
    ],
  },
  {
    id: 2,
    role: "Project Management Intern (Technical)",
    company: "ALTMedia",
    period: "Dec 2022 – Mar 2023",
    location: "Kuala Lumpur, Malaysia",
    points: [
      "Replaced a manual time-tracking process with an automation pipeline built on the Clockify API, Zapier, and Google Apps Script.",
      "Engineered 5 WhatsApp chatbot integrations using Twilio and ActiveCampaign.",
    ],
  },
  {
    id: 3,
    role: "IT Engineer & Web Developer",
    company: "United Global Shipping",
    period: "Aug 2019 – Aug 2022",
    location: "Karachi, Pakistan",
    points: [
      "Solo-built an internal logistics platform used daily by ~50 staff across two companies, replacing an earlier manual process and a paid third-party tool.",
      "Built a React logistics portal with RBAC and real-time shipment tracking.",
      "Provided L1/L2 technical support across a 25-machine infrastructure.",
    ],
  },
];

export const SKILLS = [
  { category: "Languages", items: ["Python", "JavaScript", "TypeScript", "Java", "C++", "SQL"] },
  { category: "Backend", items: ["Django", "DRF", "Node.js", "WebSockets", "REST APIs"] },
  { category: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Qdrant"] },
  { category: "AI & Computer Vision", items: ["OpenCV", "TensorFlow", "LlamaIndex", "HuggingFace", "RAG"] },
  { category: "Robotics & Embedded", items: ["Arduino", "Raspberry Pi", "ROS", "Gazebo"] },
  { category: "Tools", items: ["Docker", "Git", "Postman", "CI/CD", "Linux"] },
];

export const PERSONAL_INFO = {
  name: "Muhammad Ahmad Khan",
  tagline: "Full-stack software engineer building real-time systems, REST APIs, and applied AI tools.",
  location: "Cardiff, UK - open to relocation",
  email: "m.ahmad9117@gmail.com",
  githubUrl: "https://github.com/AhmadKhan1997",
  linkedinUrl: "https://www.linkedin.com/in/muhammad-ahmad-khan-96900a324",
};