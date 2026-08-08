export const heroData = {
  name: "Muhammad Ahmad Khan",
  roles: [
    "Software Engineer",
    "Full-Stack Developer",
    "Python & Java Developer",
  ],
  tagline: "Full-stack software engineer building production systems in Python and Java, with applied AI experience.",
};

export const aboutData = {
  text: "Software engineer with hands-on experience building production applications in both Python (Django) and Java (Spring Boot), for clients across fintech, e-commerce, and logistics. This includes an internal logistics platform that replaced a paid SaaS tool across two companies, several REST APIs and automation tools, and production SaaS applications supporting 100-200+ users. I'm currently completing an MSc in Advanced Computer Science at Cardiff University, researching agentic RAG systems. Outside of code, I follow Formula 1 strategy and enjoy competitive multiplayer games.",
};

export const experienceData = [
  {
    id: 1,
    role: "Full-Stack Software Developer",
    company: "ALTMedia",
    duration: "Jul 2024 - Aug 2025",
    points: [
      "Worked on 5  applications for  clients across fintech, e-commerce, and enterprise domains, working in both Python/Django and Java/Spring Boot depending on project requirements, including budget and expense-tracking and e-commerce platforms.",
      "Built and maintained backend infrastructure for Django-based applications, including a large-scale deployment supporting 100-200+ users, and Java/Spring Boot applications of similar scale using Hibernate, Spring Security, and OAuth2, and designed a secure authentication system combining OAuth2 with a secondary PIN-based verification layer.",
      "Designed 30+ REST APIs following SOLID and Clean Code principles, documented with Swagger/OpenAPI, reducing data retrieval time by 10% through targeted caching and indexing strategies, while managing and extending GraphQL APIs on a separate client project.",
      "Built and integrated dashboards using jQuery for asynchronous data fetching, and developed responsive frontends in React and Angular, including updating legacy Angular code and building new interfaces from design through implementation.",
      "Designed employee scheduling features for an enterprise Workforce Suite platform, and gained hands-on familiarity deploying and maintaining applications in Linux server environments across the full development-to-production lifecycle.",
      "Participated in Agile/Scrum sprints with daily standups, used Jenkins for CI/CD, and held structured client review meetings to gather stakeholder requirements and refine deliverables.",
    ],
  },
  {
    id: 1,
    role: "Project Mangement Intern (Technical)",
    company: "QuickDesk",
    duration: "Jul 2024 - Aug 2025",
    points: [
      "Built an automation pipeline using the Clockify API, Google Apps Script, and Zapier, eliminating manual time-tracking reporting for a 6-person Business Development team.",
      "Built and Delivered system integration for 5 WhatsApp chatbots, using Twilio for live agent chat handoff, along with Zapier and ActiveCampaign for automation, gathering requirements directly from business stakeholders and translating them into technical specifications via Jira.",
      "Built project timelines estimating task and module duration for new projects, feeding directly into cost calculations the sales team used to quote clients.",
    ],
  },
  {
    id: 3,
    role: "IT Engineer & Web Developer",
    company: "United Global Shipping",
    duration: "Jul 2024 - Aug 2025",
    points: [
      "Designed and built an internal logistics and sales management platform used daily by around 50 staff across United Global Shipping and its partner company, with multi-tenant data isolation and role-based data visibility ensuring each company only accessed its own data.",
      "Used jQuery to asynchronously render filtered analytical datasets, and Chart.js for visualizations supporting business reporting and revenue trend analysis.",
      "Built dynamic invoice and payment voucher generation using WeasyPrint, and automated payment reminder emails via Django's core email framework with custom HTML templates.",
      "Used Celery with Redis for background task processing and scheduling, supporting automated, non-blocking workflows across the platform.",
      "Engineered REST API integrations with external shipping platforms to centralize live container tracking and vessel scheduling, eliminating manual lookups for the Sales and Operations teams.",
      "Designed a relational SQL database schema managing thousands of operational and financial records to support daily business operations.",
      "Provided L1/L2 technical support and acted as first responder for infrastructure and application incidents across a 25-machine environment, diagnosing and resolving server, network, and application-layer issues to maintain business continuity.",
    ],
  },

];

export const projectsData = [
  {
    id: 1,
    title: "Bank Ticket Management System",
    category: "Web",
    points:[
        "Built a real-time queue management platform across three role-based interfaces (customer, agent, admin), with a custom skip/no-show/call-next algorithm using a skip-count ordering strategy so skipped tickets fall behind fresh ones without being lost from the queue.",
        "Used Django Channels and a Redis-backed channel layer to broadcast live ticket state changes over WebSockets, so all three interfaces stay in sync without polling.",
        "Secured REST APIs with JWT authentication and custom Django permission classes enforcing role-based access control, and integrated Google Cloud Text-to-Speech (WaveNet) for automated counter-call announcements.",
        "Containerized the full backend with Docker, deployed via a CI-driven pipeline to Render (backend, managed Postgres, managed Redis) and Vercel (frontend), a complete, live deployment.",
    ],
    tech: ["Django REST Framework","PostgreSQL","React", "Redis", "Docker"],
    link: "https://github.com/AhmadKhan1997/bank-ticket-management-system",
  },
  {
    id: 2,
    title: "Cardiff University Admissions RAG Platform (MSc Dissertation)",
    category: "Web",
    points:[
        "Developed an agentic Retrieval-Augmented Generation system using LlamaIndex, Qdrant, and Groq, with an asynchronous ingestion pipeline (Crawl4AI + HuggingFace embeddings) to parse, chunk, and index unstructured web data.",
        "Built a natural language metadata extractor applying deterministic filters to vector search, reducing required context windows by 46% (top_k 15 to 8), cutting token costs and eliminating rate-limit bottlenecks.",
        "Designed a multi-agent routing architecture directing edge-case queries to a larger model, and conducted A/B testing between Llama-3.1-8B and Llama-3.3-70B to balance cost against output quality.",
        "Implemented persistent multi-turn chat memory using a CondensePlusContextChatEngine with a ChatMemoryBuffer.",
    ],
    tech: ["Python","LlamaIndex","Qdrant","Groq"],
    link: "",
  },
  {
    id: 3,
    title: "AI-Assisted Emotion Detection Platform (BSc Final Year Project)",
    category: "Web",
    points:[
        "Built a Django backend integrating a fine-tuned neural network and OpenCV to classify emotional states across timestamped video frames, exposed through REST APIs to a React frontend.",
        "Used Firebase for scalable video storage, and MongoDB for flexible storage and querying of structured analytical results and video metadata.",
        "Implemented JWT-secured clinician authentication and multi-tenant data isolation using role-based access control, keeping video uploads and results fully segregated across concurrent users with zero data crossover.",
    ],
    tech: ["Python","Django","React","OpenCV"],
    link: "",
  },
  {
    id: 4,
    title: "Mobile Accessories E-Commerce Platform",
    category: "Web",
    points:[
        "Architected the platform as two separate applications, a public React storefront and a private, JWT-secured React admin app, allowing customer-facing and internal-operations concerns to scale independently.",
        "Implemented Spring Security with OAuth2 for Google login and stateless JWT authentication on the admin panel, enforcing role-based access to inventory and order management.",
        "Integrated Stripe's sandbox payment mode using tokenized, PCI-conscious checkout, avoiding direct handling of raw card data.",
        "Designed a PostgreSQL schema managing 100+ products using Hibernate, and built automated order-confirmation emails using Spring Boot Starter Mail and JavaMailSender.",
        "Containerized the multi-tier application using Docker Compose to ensure seamless environment parity between local development and production deployments.",
    ],
    tech: ["Java","Spring Boot", "PostgreSQL", "React"],
    link: "",
  },
  {
    id: 5,
    title: "Smart IoT ADAS Cockpit",
    category: "Web",
    points:[
        "Built a distributed edge-to-cloud system linking an Arduino (NFC access, servo-actuated ignition) to a Raspberry Pi running a modular Python master controller coordinating all subsystems.",
        "Integrated a computer vision model (OpenCV, Haar Cascade) for real-time driver-fatigue detection with buzzer and LCD alerts.",
        "Built a gesture-based touchless infotainment control and an ultrasonic parking proximity system with an LED bar indicator.",
        "Configured MQTT-based telemetry (paho-mqtt) streaming to a ThingsBoard dashboard for live monitoring.",
    ],
    tech: ["Python","Arduino","Raspberry Pi", "OpenCV"],
    link: "https://github.com/AhmadKhan1997/smart-iot-adas-cockpit",
  },
  {
    id: 6,
    title: "Formula 1 Strategy Simulation",
    category: "Web",
    points:[
        "Built a Monte Carlo simulation in C# modeling race strategy and outcomes under weather and tire-degradation constraints, processing thousands of simulated scenarios.",
        "A personal project built purely out of interest, combining a love of F1 strategy with probabilistic modeling and simulation design.",
    ],
    tech: ["C#","Monte Carlo Simulation"],
    link: "",
  },
  
];

export const contactData = {
  email: "m.ahmad9117@gmail.com",
  github: "https://github.com/AhmadKhan1997",
  linkedin: "https://linkedin.com/in/muhammad-ahmad-khan-96900a324",
};