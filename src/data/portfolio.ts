export const portfolio = {
  candidate: {
    name: "Kapil Kumar Arya",
    role: "AI/ML Engineer · Backend Developer",
    about: "Computer Science & Engineering student specializing in AI & ML at VIT Bhopal University, focused on Generative AI, RAG, backend systems, and practical AI-powered applications.",
    email: "kk40956094@gmail.com",
    phone: "+91 9368092490",
    location: "Bhopal, India",
    socials: {
      github: "https://github.com/Kapilkumararya",
      linkedin: "https://linkedin.com/in/kapil-kumar-arya",
      codeforces: "https://codeforces.com/profile/Kapilarya"
    }
  },
  education: [
    {
      institution: "VIT Bhopal University",
      degree: "Bachelor of Technology in Computer Science & Engineering (AI & ML)",
      period: "06/2023 - 06/2027",
      score: "CGPA: 9.08/10",
      location: "Bhopal"
    },
    {
      institution: "Jawahar Navodaya Vidyalaya",
      degree: "Class 12th CBSE Board",
      period: "Completed",
      score: "91%",
      location: "Bulandshahr"
    },
    {
      institution: "Jawahar Navodaya Vidyalaya",
      degree: "Class 10th CBSE Board",
      period: "Completed",
      score: "95%",
      location: "Bulandshahr"
    }
  ],
  skills: [
    {
      category: "LANGUAGES",
      items: ["C++", "Python", "JavaScript", "SQL"],
      description: "Core programming languages for systems, AI, and full-stack development."
    },
    {
      category: "AI / ML",
      items: ["Generative AI", "RAG", "NLP", "PyTorch", "TensorFlow"],
      description: "Building intelligent systems with modern AI frameworks and architectures."
    },
    {
      category: "BACKEND & SYSTEMS",
      items: ["FastAPI", "Node.js", "Express.js", "REST APIs", "WebRTC"],
      description: "Designing scalable backend architectures and real-time communication systems."
    },
    {
      category: "DATABASES",
      items: ["PostgreSQL", "MySQL", "MongoDB"],
      description: "Managing relational and NoSQL data stores for robust applications."
    },
    {
      category: "FRONTEND",
      items: ["React.js", "React Native", "HTML", "CSS"],
      description: "Creating responsive web and mobile interfaces for complex systems."
    },
    {
      category: "CLOUD & TOOLS",
      items: ["AWS (EC2, S3)", "Git", "Postman", "Docker", "Linux"],
      description: "Deploying and maintaining production-ready software."
    },
    {
      category: "CS FUNDAMENTALS",
      items: ["Data Structures & Algorithms", "Object-Oriented Programming", "DBMS", "Operating Systems", "Computer Networks"],
      description: "Strong theoretical foundation for problem-solving."
    }
  ],
  projects: [
    {
      id: "veristream",
      title: "VeriStream",
      subtitle: "AI-Powered Evidence-Based Investigation Platform",
      period: "04/2026 - 08/2026",
      description: "Designed a multimodal investigation pipeline for video, audio, image, and text processing with automated factual claim extraction and domain classification.",
      technologies: ["FastAPI", "Python", "LangGraph", "React Native", "OpenAI Whisper", "FFmpeg", "Qdrant"],
      architecture: [
        "MEDIA", "CLAIM EXTRACTION", "DOMAIN CLASSIFICATION", 
        "EVIDENCE RETRIEVAL", "QUANTITATIVE ANALYSIS", "SOURCE VALIDATION", 
        "CONFIDENCE SCORING", "EXPLAINABLE VERDICT"
      ],
      metrics: [
        { label: "Pipeline", value: "Multimodal" },
        { label: "Domains", value: "Health, Environment, History" }
      ],
      bullets: [
        "Architected asynchronous LangGraph workflows for evidence retrieval, quantitative analysis, source validation, confidence scoring, and explainable verdict generation.",
        "Integrated Whisper and FFmpeg for media processing with RAG-based evidence retrieval, enabling citation-backed investigation reports across health, environmental, and historical domains."
      ],
      featured: true,
      githubUrl: "#",
      demoUrl: "#"
    },
    {
      id: "cook-with-me",
      title: "Cook With Me",
      subtitle: "Intelligent Cooking Companion",
      period: "01/2026 - 04/2026",
      description: "Developed YOLOv8-based ingredient detection and a hybrid recommendation engine, achieving 85% recipe recommendation accuracy.",
      technologies: ["FastAPI", "React Native", "YOLOv8", "GenAI", "MongoDB", "WebRTC"],
      metrics: [
        { label: "Recipe Accuracy", value: "85%" },
        { label: "Incorrect Suggestions", value: "-35%" },
        { label: "WebRTC Latency", value: "<300ms" },
        { label: "Concurrent Users", value: "10+" }
      ],
      bullets: [
        "Integrated a context-aware GenAI chatbot with session memory, reducing incorrect user suggestions by 35%.",
        "Implemented a collaborative WebRTC live-streaming platform, achieving sub-300ms latency for 10+ concurrent users."
      ],
      featured: true,
      githubUrl: "#",
      demoUrl: "#"
    },
    {
      id: "expense-checker",
      title: "Expense Checker",
      subtitle: "AI Expense Manager",
      period: "09/2025 - 01/2026",
      description: "Built a full-stack expense management platform with voice-driven data capture and analytics, reducing manual entry time by 40%.",
      technologies: ["FastAPI", "React", "PostgreSQL", "GenAI", "Recharts", "JWT"],
      metrics: [
        { label: "Manual Entry Time", value: "-40%" },
        { label: "Potential Savings", value: "15%" },
        { label: "Reconciliation Efficiency", value: "+60%" }
      ],
      bullets: [
        "Integrated a GenAI chatbot for personalized spending analysis, identifying up to 15% in potential user savings.",
        "Orchestrated multi-user debt settlement workflows with UPI integration, improving payment reconciliation efficiency by 60%."
      ],
      featured: true,
      githubUrl: "#",
      demoUrl: "#"
    }
  ],
  achievements: [
    {
      category: "Competitive Programming",
      title: "Codeforces Pupil & Problem Solver",
      description: "Attained Pupil Rank (1200+) on Codeforces, solved 300+ DSA problems (LeetCode/GeeksforGeeks), and secured Top 5% among 900+ participants in a university Codeathon."
    },
    {
      category: "Impact & Leadership",
      title: "Infosys Opportunity & VITERA Tech Lead",
      description: "Secured an Infosys internship via HackWithInfy and served as Tech Core Member for VITERA, contributing to the architecture of an event platform for 500+ concurrent users."
    },
    {
      category: "Certifications",
      title: "NPTEL & Industry Certifications",
      description: "Introduction to IoT (Elite + Gold, 96/100) & Cloud Computing (NPTEL, IIT Kharagpur); OCI Data Science Professional (Oracle); Applied Data Science with Python (Coursera)."
    }
  ],
  journey: [
    {
      year: "2023",
      title: "Started B.Tech CSE (AI & ML)",
      description: "Began engineering journey at VIT Bhopal University."
    },
    {
      year: "2024",
      title: "VITERA Tech Core Member",
      description: "Contributed to event platform architecture supporting 500+ concurrent users."
    },
    {
      year: "2025",
      title: "AI/ML & Backend Projects",
      description: "Built Expense Checker and started focusing on practical AI integration."
    },
    {
      year: "2026",
      title: "Advanced Systems & Industry Recognition",
      description: "Developed VeriStream & Cook With Me. Secured Infosys internship opportunity via HackWithInfy."
    },
    {
      year: "2027",
      title: "Expected Graduation",
      description: "Ready to join the industry as a strong AI/ML and Backend Engineer."
    }
  ]
};
