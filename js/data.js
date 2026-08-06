/* =========================================================================
   PORTFOLIO DATA — JEREMY PATUT
   ========================================================================= */

const PORTFOLIO_DATA = {
  // ---------- IDENTITY ----------
  meta: {
    siteTitle: "Jeremy Patut — Cyber Security Analyst & Web Development",
    monogram: "JP",              // Navbar monogram
    name: "Jeremy Patut",
    heroPhoto: "assets/profile/jeremy.jpeg",               // Hero photo path if available
    role: "Cyber Security Enthusiast & Web Development",
    availability: "Available for Opportunities",
    heroSummary:
      "Informatics student focusing on cybersecurity, web development, and building systems that are both secure and user-friendly.",
    currentFocus: "Cybersecurity, SOC Analysis & Web Development",
    stack: [
      { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
      { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
      { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
      { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
      { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
      { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
      { name: "Linux", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg" },
    ],
  },

  // ---------- ABOUT ----------
  about: {
    intro:
      "I am an Informatics student passionate about Web Development, Cybersecurity, and UI/UX Design. I love exploring how systems work under the hood and discovering innovative ways to make them more secure and efficient.",
    paragraph:
      "Detail-oriented Cyber Security professional with a solid technical foundation in threat detection, log management, and network monitoring. Proficient in analyzing security alerts, identifying system vulnerabilities, and executing incident response protocols to safeguard digital infrastructure.",
    photo: "assets/profile/jeremy-about.png",
    infoCards: [
      { label: "Name", value: "Jeremy Patut" },
      { label: "Email", value: "jeremypatut1@gmail.com" },
      { label: "Location", value: "Cikarang Selatan, Jawa Barat, Indonesia" },
      { label: "Status", value: "Open for Collaborations & Opportunities" },
    ],
  },

  // ---------- SOCIAL & CONTACT ----------
  contact: {
    email: "jeremypatut1@gmail.com",
    phone: "+6282246622588",
    intro:
      "Whether you have a security project, internship opportunity, or want to connect regarding web development and cybersecurity, feel free to reach out. I will respond promptly.",
    formEndpointNote:
      "This form sends a message via your default email application (mailto).",
  },
  social: {
    github: "https://github.com/",
    linkedin: "https://www.linkedin.com/in/jeremy-patut-595a93325/",
    instagram: "https://www.instagram.com/jeremypatut_7?igsh=Z2tkcXE2OWtveTQ0&utm_source=qr",
    whatsapp: "6282246622588",
  },

  // ---------- STATISTICS ----------
  stats: [
    { icon: "code", value: 4, suffix: "", label: "Featured Projects" },
    { icon: "badge", value: 5, suffix: "", label: "Certifications" },
    { icon: "clock", value: 2, suffix: "st", label: "Informatics Degree" },
    { icon: "users", value: 10, suffix: "+", label: "Tech Stack & Tools" },
  ],

  // ---------- SKILLS ----------
  skills: {
    categories: [
      {
        name: "Web Development & Databases",
        items: [
          { tag: "html", name: "HTML5", level: 90, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
          { tag: "css", name: "CSS3", level: 88, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
          { tag: "js", name: "JavaScript", level: 85, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
          { tag: "php", name: "PHP", level: 75, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg" },
          { tag: "py", name: "Python", level: 90, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
          { tag: "sql", name: "MySQL", level: 82, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
        ],
      },
      {
        name: "Cyber Security & Systems",
        items: [
          { tag: "lx", name: "Linux Systems", level: 85, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg" },
          { tag: "sec", name: "Network Security & Monitoring", level: 90, icon: "https://cdn.simpleicons.org/wireshark/38a1db" },
          { tag: "vuln", name: "Vulnerability Assessment", level: 88, icon: "https://cdn.simpleicons.org/burpsuite/f7941d" },
          { tag: "git", name: "GitHub & Git Version Control", level: 88, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
        ],
      },
    ],
  },

  // ---------- PROJECTS ----------
  projects: [
    {
      title: "Kasio",
      category: "web",
      summary:
        "A personal finance management web app to track transactions, budgets, and savings goals in one realtime dashboard.",
      details:
        "Kasio is a full-stack personal finance management application (MVP). Built with React, TypeScript, and Tailwind CSS on the frontend and Node.js/Express with JWT authentication on the backend. Features a realtime dashboard with cash flow charts, a rule-based Financial Health Score, full CRUD transaction management, budget planner, savings goals, and a wishlist tracker.",
      highlights: [
        "Built a realtime dashboard: total balance, monthly cash flow, Financial Health Score, and category breakdown.",
        "Implemented full CRUD transactions with realtime search, filtering, sorting, and automatic account balance updates.",
        "Developed Budget Planner, Savings Goal (Target Tabungan), and Wishlist modules with progress tracking.",
        "Built JWT-based authentication (access + refresh token) and a responsive UI with React Hook Form and toast notifications.",
      ],
      tags: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Express", "Zustand", "Chart.js"],
      demo: "#",
      github: "#",
      accent: "amber",
      glyph: "KS",
      thumbnail: "assets/projects/kasio/landing.png",
      screenshots: [
        { src: "assets/projects/kasio/landing.png", caption: "Landing Page" },
        { src: "assets/projects/kasio/dashboard.png", caption: "Realtime Dashboard & Financial Health Score" },
        { src: "assets/projects/kasio/transaksi.png", caption: "Transaction Management" },
        { src: "assets/projects/kasio/budget-planner.png", caption: "Budget Planner" },
        { src: "assets/projects/kasio/target-tabungan.png", caption: "Savings Goal (Target Tabungan)" },
        { src: "assets/projects/kasio/wishlist.png", caption: "Wishlist Tracker" },
      ],
    },
    {
      title: "ChatYuk",
      category: "web",
      summary:
        "A real-time chat web app — chat, groups, status/story, and voice & video calls, all without a phone number.",
      details:
        "ChatYuk is a full-featured real-time chat web application built with Python and Flask. Integrated Flask-SocketIO to enable instant bi-directional messaging, alongside group chat, 24-hour status/story, voice & video calling, call history, and file/image sharing — all accessible with just a username, no phone number required.",
      highlights: [
        "Built real-time one-on-one & group messaging with read receipts and message delete.",
        "Integrated Flask-SocketIO for real-time communication between users.",
        "Implemented WebRTC-based voice & video calling with call history log.",
        "Added 24-hour Status/Story feature with emoji reactions and replies.",
        "Implemented file, image, and voice-note sharing with user authentication.",
      ],
      tags: ["Python", "Flask", "Flask-SocketIO", "WebRTC", "HTML", "CSS", "JavaScript"],
      demo: "#",
      github: "#",
      accent: "amber",
      glyph: "CY",
      thumbnail: "assets/projects/chatyuk/login-clean.png",
      screenshots: [
        { src: "assets/projects/chatyuk/login-clean.png", caption: "Login — ChatYuk, tanpa nomor telepon" },
        { src: "assets/projects/chatyuk/login.png", caption: "Login Page" },
        { src: "assets/projects/chatyuk/chat.png", caption: "Real-time Chat" },
        { src: "assets/projects/chatyuk/media-message.png", caption: "Voice Note, Sticker & Image Sharing" },
        { src: "assets/projects/chatyuk/status.png", caption: "Status / Story 24 Jam" },
        { src: "assets/projects/chatyuk/status-viewer.png", caption: "Status Viewer with Reactions" },
        { src: "assets/projects/chatyuk/video-call.png", caption: "Video Call" },
        { src: "assets/projects/chatyuk/voice-call.png", caption: "Voice Call" },
        { src: "assets/projects/chatyuk/call-history.png", caption: "Riwayat Panggilan" },
      ],
    },
    {
      title: "Safesight k3",
      category: "ai",
      summary:
        "Developed a web-based Personal Protective Equipment (PPE) detection application powered by Roboflow API.",
      details:
        "Safesight k3 is an AI-powered web application for workplace safety compliance (K3). Integrated the Roboflow API for AI-powered image detection and built a responsive interface for seamless image uploads and instant prediction results.",
      highlights: [
        "Developed a web-based PPE detection application.",
        "Integrated the Roboflow API for AI-powered image detection.",
        "Built a responsive interface for image upload and prediction results.",
      ],
      tags: ["Python", "Flask", "Roboflow API", "HTML", "CSS", "JavaScript"],
      demo: "#",
      github: "#",
      accent: "teal",
      glyph: "SK",
      thumbnail: "assets/projects/safesight/login.png",
      screenshots: [
        { src: "assets/projects/safesight/login.png", caption: "Login — SafeSight K3 Access" },
        { src: "assets/projects/safesight/dashboard.png", caption: "K3 Monitoring Dashboard" },
        { src: "assets/projects/safesight/detection-status.png", caption: "Real-time PPE Detection Status" },
        { src: "assets/projects/safesight/violation-log.png", caption: "Violation Log & Safety Compliance Chart" },
        { src: "assets/projects/safesight/camera-config.png", caption: "Camera Configuration (Superadmin)" },
      ],
    },
    {
      title: "FlowForge",
      category: "web",
      summary:
        "A SaaS-style project management platform with drag-and-drop Kanban boards, workspaces, and a full REST API — built with Laravel 12.",
      details:
        "FlowForge is a full-featured project management application in the style of Trello/Jira, built with Laravel 12, Alpine.js, Tailwind CSS, and MySQL. It covers the full lifecycle of a SaaS product: authentication with email verification, workspace and role management, a dynamic drag-and-drop Kanban board, checklist-based task progress tracking, notifications, global search, a REST API secured with Sanctum, PDF/Excel export, and an admin panel — packaged with Docker for deployment.",
      highlights: [
        "Built multi-tenant Workspace management with Owner/Admin/Member roles, invites, and archiving.",
        "Implemented a real-time drag-and-drop Kanban board (Todo, In Progress, Review, Done) with task checklists and automatic progress calculation.",
        "Designed a REST API using Eloquent API Resources and Laravel Sanctum token authentication for Workspace, Project, Board, and Task resources.",
        "Added PDF/Excel export, internal notifications, global search, and an Admin panel for user and activity monitoring.",
        "Set up Policy-based authorization, CSRF/XSS protection, and Docker/Nginx configuration for deployment.",
      ],
      tags: ["Laravel 12", "PHP", "Alpine.js", "Tailwind CSS", "MySQL", "Sanctum", "REST API", "Docker"],
      demo: "#",
      github: "#",
      accent: "violet",
      glyph: "FF",
      thumbnail: "assets/projects/flowforge/thumbnail.png",
      screenshots: [
        { src: "assets/projects/flowforge/landing.png", caption: "Landing Page" },
        { src: "assets/projects/flowforge/register.png", caption: "Create Account" },
        { src: "assets/projects/flowforge/login.png", caption: "Sign In" },
        { src: "assets/projects/flowforge/dashboard.png", caption: "Dashboard — Workspaces, Projects & Task Summary" },
        { src: "assets/projects/flowforge/dashboard-activity.png", caption: "Task Activity & Recent Activity Log" },
        { src: "assets/projects/flowforge/workspaces.png", caption: "Workspaces" },
        { src: "assets/projects/flowforge/workspace-new.png", caption: "Create New Workspace" },
        { src: "assets/projects/flowforge/projects-empty.png", caption: "Project List (Empty State)" },
        { src: "assets/projects/flowforge/project-new.png", caption: "Create New Project" },
        { src: "assets/projects/flowforge/projects-list.png", caption: "Project List with Progress" },
        { src: "assets/projects/flowforge/kanban-board.png", caption: "Kanban Board — Todo, In Progress, Review, Done" },
        { src: "assets/projects/flowforge/workspace-members.png", caption: "Workspace Members & Invitations" },
      ],
    },
  ],

  // ---------- EXPERIENCE & EDUCATION ----------
  timeline: [
    {
      year: "Aug 2024",
      title: "Informatics Student",
      icon: "🎓",
      type: "education",
      desc: "Started my Informatics degree at President University, focusing on programming, networking, databases, and software engineering fundamentals.",
    },
    {
      year: "2024",
      title: "Web Development",
      icon: "💻",
      type: "skill",
      desc: "Built various responsive websites using HTML, CSS, JavaScript, PHP, and MySQL. Developed full-stack web applications with real-time features.",
    },
    {
      year: "2025",
      title: "Cyber Security Learning",
      icon: "🔐",
      type: "skill",
      desc: "Deep-dived into Linux, digital forensics, networking, penetration testing, and participated in CTF (Capture The Flag) competitions.",
    },
    {
      year: "2026",
      title: "Professional Certifications",
      icon: "🏆",
      type: "achievement",
      desc: "Earned certifications from Cisco Networking Academy (Python Essentials 1), Dicoding Indonesia (Java), IBM SkillsBuild (Web Dev), Google (Gemini Certified Student), and ICP HUB Indonesia (Hackathon 9.0).",
    },
  ],

  // ---------- CERTIFICATIONS ----------
  certificates: [
    {
      title: "Python Essentials 1",
      issuer: "Cisco Networking Academy & Python Institute",
      date: "27 Jul 2026",
      type: "Certification",
      certId: "Cert ID: 90cb72e9-9a3d-4ca7-b8fc-766a58c5af57",
      image: "assets/certificates/cisco-python.png",
      details: "Awarded to Jeremy Patut for successfully completing Python Essentials 1 offered by Networking Academy through the Cisco Networking Academy program.",
    },
    {
      title: "Java Programming Fundamentals",
      issuer: "Dicoding Indonesia",
      date: "21 Jul 2026",
      type: "Certification",
      certId: "Credential ID: 53XE12O29ZRN",
      image: "assets/certificates/dicoding-java.png",
      details: "Certificate of Competency in Java Programming Fundamentals (Memulai Pemrograman Dengan Java) adhering to industry standards.",
    },
    {
      title: "Web Development Basics",
      issuer: "IBM SkillsBuild",
      date: "21 Jul 2026",
      type: "Certification",
      certId: "Course Code: ALM-COURSE_4058937",
      image: "assets/certificates/ibm-skillsbuild.png",
      details: "Completion Certificate presented to Jeremy Patut for completing Web Development Basics under the Adobe Learning Manager system of record.",
    },
    {
      title: "Gemini Certified University Student",
      issuer: "Google for Education",
      date: "2026",
      type: "Certification",
      certId: "Google Certified",
      image: "assets/certificates/google-gemini.png",
      details: "Certified University Student designation awarded by Google for Education.",
    },
    {
      title: "Hackathon 9.0 Participant",
      issuer: "ICP HUB Indonesia / Internet Computer",
      date: "2026",
      type: "Participation",
      certId: "Hackathon 9.0",
      image: "assets/certificates/hackathon-9.png",
      details: "Awarded to Jeremi Patut for participation in Hackathon 9.0 and contributions to Web3 innovation.",
    },
  ],
};
