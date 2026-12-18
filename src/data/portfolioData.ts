export interface SkillCategory {
  id: string;
  code: string;
  title: string;
  accent: 'gold' | 'blue';
  summary: string;
  skills: string[];
}

export interface ProjectData {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  technology: string[];
  description: string;
  features: string[];
  architectureNotes: string[];
  visualTheme: 'incident' | 'weather' | 'lfsr';
  githubUrl?: string;
}

export interface GitHubRepoProject {
  name: string;
  displayName: string;
  category: 'Web & Supabase' | 'AI & ML' | 'VLSI & HDL' | 'Software';
  language: string;
  description: string;
  githubUrl: string;
  liveUrl?: string;
  highlights: string[];
}

export const HERO_FRAME_COUNT = 48;
export const DIGITAL_WORLD_FRAME_COUNT = 51;

export const getHeroFramePath = (index: number): string => {
  const clamped = Math.max(1, Math.min(HERO_FRAME_COUNT, index));
  return `/assets/hero-frames/frame_${String(clamped).padStart(4, '0')}.jpg`;
};

export const getDigitalWorldFramePath = (index: number): string => {
  const clamped = Math.max(1, Math.min(DIGITAL_WORLD_FRAME_COUNT, index));
  return `/assets/digital-world/frame_${String(clamped).padStart(4, '0')}.jpg`;
};

export const PROFILE = {
  name: 'CALEB SAMRAJ D',
  displayName: 'CALEB SAMRAJ',
  concept: 'INTELLIGENT SYSTEMS • SOFTWARE & AI ENGINEERING',
  role: 'SOFTWARE & AI ENGINEER',
  disciplines: 'PYTHON • ARTIFICIAL INTELLIGENCE • AUTOMATION • DATA ANALYTICS',
  tagline: 'Engineering Ideas. Building Intelligent Digital Experiences.',
  email: 'calebsamraj0@gmail.com',
  phone: '+91 6380193738',
  location: 'Chennai, India',
  linkedin: 'https://www.linkedin.com/in/caleb-samraj-d',
  linkedinDisplay: 'linkedin.com/in/caleb-samraj-d',
  github: 'https://github.com/CalebSamraj14',
  githubDisplay: 'github.com/CalebSamraj14',
  summary:
    'Final-year Electronics and Communication Engineering student with software development internship experience at Larsen & Toubro (L&T), building web applications, AI-powered features, and automated workflows using Python, SQL, Supabase, and Microsoft Power Platform.',
};

export const ABOUT_INTERESTS = [
  {
    code: '01',
    title: 'Software Development',
    detail: 'Designing full-stack web architectures with clean APIs, authentication, and scalable data models.',
  },
  {
    code: '02',
    title: 'Python Programming',
    detail: 'Crafting modular backend services, automation pipelines, and data processing scripts in Python.',
  },
  {
    code: '03',
    title: 'AI-Integrated Applications',
    detail: 'Embedding LLM APIs, prompt engineering patterns, and intelligent classification into real workflows.',
  },
  {
    code: '04',
    title: 'Data Analytics',
    detail: 'Transforming raw datasets into actionable insights using Pandas, NumPy, Matplotlib, SQL, and Excel.',
  },
  {
    code: '05',
    title: 'Workflow Automation',
    detail: 'Eliminating manual bottlenecks with Power Automate, Power Apps, and custom AI automation bots.',
  },
  {
    code: '06',
    title: 'Embedded Systems & IoT',
    detail: 'Bridging physical hardware and digital clouds via Arduino, Embedded C, sensor telemetry, and Verilog/VHDL.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    code: 'NODE 01',
    title: 'PROGRAMMING',
    accent: 'gold',
    summary: 'Core algorithmic, systems, and web languages powering software and hardware interfaces.',
    skills: ['Python', 'C', 'JavaScript', 'SQL', 'HTML5', 'CSS'],
  },
  {
    id: 'analytics',
    code: 'NODE 02',
    title: 'DATA ANALYTICS',
    accent: 'blue',
    summary: 'Structured cleaning, statistical exploration, and visual intelligence pipelines.',
    skills: ['Pandas', 'NumPy', 'Matplotlib', 'Microsoft Excel', 'Data Cleaning', 'Data Visualization'],
  },
  {
    id: 'ai-automation',
    code: 'NODE 03',
    title: 'AI & AUTOMATION',
    accent: 'gold',
    summary: 'Intelligent workflows combining generative AI APIs, prompt systems, and enterprise low-code platforms.',
    skills: [
      'AI API Integration',
      'AI Automation Bots',
      'Prompt Engineering',
      'Generative AI',
      'Power Apps',
      'Power Automate',
    ],
  },
  {
    id: 'database-backend',
    code: 'NODE 04',
    title: 'DATABASE & BACKEND',
    accent: 'blue',
    summary: 'Relational persistence, identity security, and structured service endpoints.',
    skills: ['Supabase', 'SQL', 'REST APIs', 'Authentication', 'CRUD'],
  },
  {
    id: 'embedded',
    code: 'NODE 05',
    title: 'EMBEDDED SYSTEMS',
    accent: 'gold',
    summary: 'Hardware-level firmware, real-time sensor interfacing, and FPGA RTL design.',
    skills: ['Arduino', 'Embedded C', 'Sensor Interfacing', 'Verilog', 'VHDL'],
  },
  {
    id: 'tools',
    code: 'NODE 06',
    title: 'TOOLS',
    accent: 'blue',
    summary: 'Version control, operating environments, and foundational network infrastructure.',
    skills: ['Git', 'GitHub', 'Linux', 'Windows', 'Networking Fundamentals'],
  },
];

export const EXPERIENCE = {
  company: 'LARSEN & TOUBRO (L&T)',
  role: 'Software Developer Intern',
  period: '2025',
  location: 'Enterprise Engineering & Digital Systems',
  summary:
    'Engineered production-oriented internal web tools, AI-assisted services, and automated enterprise workflows while collaborating with mentors and cross-functional teams across the full SDLC.',
  responsibilities: [
    'Developed web application features using HTML, CSS and JavaScript with Python services.',
    'Integrated Supabase authentication and SQL CRUD operations.',
    'Built AI-powered application features using Python and AI APIs.',
    'Developed business applications using Microsoft Power Apps.',
    'Automated workflows using Power Automate.',
    'Built dashboards, reports and search/filter functionality.',
    'Debugged and tested application features.',
  ],
};

export const FLAGSHIP_PROJECTS: ProjectData[] = [
  {
    id: 'it-incident-system',
    number: 'PROJECT 01',
    title: 'AI-POWERED IT INCIDENT MANAGEMENT SYSTEM',
    subtitle: 'ENTERPRISE INTELLIGENT TRIAGE & TRACKING ARCHITECTURE',
    category: 'AI • FULL-STACK • CLOUD DATABASE',
    technology: ['Python', 'Power Apps', 'SQL', 'Supabase', 'JavaScript'],
    description:
      'An end-to-end IT incident tracking system for logging, monitoring and managing incidents, including authentication, search, filtering and automated status updates with AI-assisted incident classification.',
    features: [
      'Authenticated multi-role access via Supabase Auth & row-level SQL security',
      'AI-assisted ticket classification, severity triage, and routing recommendations',
      'Real-time operational dashboard with multi-criteria search, filtering, and status logs',
      'Automated incident status notifications and Power Apps enterprise workflow integration',
    ],
    architectureNotes: [
      'Frontend telemetry dashboard built with responsive JavaScript & Power Apps interfaces',
      'Python AI classification service evaluating ticket descriptions into structured categories',
      'Supabase PostgreSQL backend executing relational CRUD & status transition audits',
    ],
    visualTheme: 'incident',
  },
  {
    id: 'iot-weather-monitor',
    number: 'PROJECT 02',
    title: 'IoT-BASED WEATHER MONITORING SYSTEM',
    subtitle: 'REAL-TIME HARDWARE TELEMETRY & COMPANION CLOUD SUITE',
    category: 'EMBEDDED C • IOT • TELEMETRY',
    technology: [
      'Arduino',
      'Embedded C',
      'Temperature Sensors',
      'Humidity Sensors',
      'IoT',
      'Mobile and Web Application',
    ],
    description:
      'A real-time weather monitoring system using Arduino and temperature and humidity sensors, with a mobile and web companion application for displaying live sensor readings.',
    features: [
      'Continuous real-time acquisition from calibrated temperature and humidity sensors',
      'Low-latency Embedded C firmware with packetized serial/wireless telemetry transmission',
      'Synchronized mobile and web companion interface rendering live environmental curves',
      'Threshold anomaly alerts and historical environmental condition logging',
    ],
    architectureNotes: [
      'Hardware layer: Arduino microcontroller polling environmental sensor arrays in Embedded C',
      'Transport layer: Real-time telemetry bridge streaming structured JSON/serial payloads',
      'Presentation layer: Live companion web & mobile dashboard with responsive gauge metrics',
    ],
    visualTheme: 'weather',
  },
  {
    id: 'lfsr-sequence-generator',
    number: 'PROJECT 03',
    title: 'LFSR-BASED PSEUDO-RANDOM SEQUENCE GENERATOR',
    subtitle: 'FINAL YEAR DIGITAL LOGIC & FPGA VERIFICATION ARCHITECTURE',
    category: 'VERILOG / VHDL • FPGA • DIGITAL LOGIC',
    technology: ['Verilog/VHDL', 'Digital Logic Design', 'FPGA and Simulation Tools'],
    description:
      'Designed and simulated a Linear Feedback Shift Register to generate pseudo-random binary sequences and analyzed feedback polynomial selection to optimize sequence periodicity.',
    features: [
      'RTL hardware description of parameterized n-bit Linear Feedback Shift Register',
      'Primitive feedback polynomial tap analysis for maximal-length (2^n - 1) periodicity',
      'Comprehensive testbench verification with cycle-accurate timing waveform inspection',
      'Deterministic seed initialization and hardware-ready FPGA synthesis compatibility',
    ],
    architectureNotes: [
      'XOR feedback network computing next-state MSB from selected primitive polynomial taps',
      'Synchronous D-flip-flop shift chain verified across clock edges in RTL simulation',
      'Statistical periodicity & bit-distribution evaluation for hardware PRNG reliability',
    ],
    visualTheme: 'lfsr',
  },
];

export const GITHUB_ARCHIVE_REPOS: GitHubRepoProject[] = [
  {
    name: 'dashboard',
    displayName: 'E-Doc Approval System',
    category: 'Web & Supabase',
    language: 'JavaScript',
    description:
      'Interactive document approval & analytics dashboard integrating Supabase backend, Chart.js data visualizations, and client-side jsPDF report generation.',
    githubUrl: 'https://github.com/CalebSamraj14/dashboard',
    liveUrl: 'https://dashboard-eta-wheat-69.vercel.app',
    highlights: ['Supabase Client', 'Chart.js Analytics', 'jsPDF Export'],
  },
  {
    name: 'ml01',
    displayName: 'Loan Approval Prediction ML Pipeline',
    category: 'AI & ML',
    language: 'Python / Jupyter',
    description:
      'End-to-end financial machine learning workflow preprocessing 1,000 applicant records and training a Logistic Regression classifier for automated loan approval.',
    githubUrl: 'https://github.com/CalebSamraj14/ml01',
    highlights: ['Logistic Regression', 'Data Imputation', '1,000-Record Dataset'],
  },
  {
    name: 'samzhy',
    displayName: 'Samzyh Diets — Full-Stack MERN Platform',
    category: 'Web & Supabase',
    language: 'JavaScript / MERN',
    description:
      'Full-stack nutrition & workout recommendation engine with Express/MongoDB API, JWT admin authentication, image uploads, and budget-tiered plan matching.',
    githubUrl: 'https://github.com/CalebSamraj14/samzhy',
    liveUrl: 'https://samzhy.vercel.app',
    highlights: ['React + Vite + MUI', 'Node / Express / MongoDB', 'JWT Admin Auth'],
  },
  {
    name: 'EX-02-Cross-Platform-Prompting',
    displayName: 'Cross-Platform Prompt Engineering Benchmark',
    category: 'AI & ML',
    language: 'Generative AI',
    description:
      'Systematic evaluation comparing zero-shot, few-shot, chain-of-thought, and role-based prompting strategies across ChatGPT, Gemini, Claude, and Copilot.',
    githubUrl:
      'https://github.com/CalebSamraj14/EX-02-Cross-Platform-Prompting-Evaluating-Diverse-Techniques-in-AI-Powered-Text-Summarization',
    highlights: ['Zero/Few-Shot & CoT', 'Multi-LLM Benchmarking', 'Text Summarization'],
  },
  {
    name: 'Traffic-Light-Controller-Using-Verilog-HDL',
    displayName: 'Traffic Light Controller (Verilog HDL)',
    category: 'VLSI & HDL',
    language: 'Verilog HDL',
    description:
      'Finite State Machine traffic junction controller designed in Verilog HDL and verified with testbenches in Xilinx Vivado 2023.1.',
    githubUrl: 'https://github.com/CalebSamraj14/Traffic-Light-Controller-Using-Verilog-HDL',
    highlights: ['Timed FSM States', 'Vivado 2023.1', 'RTL Testbench'],
  },
  {
    name: 'Sequence-Detector',
    displayName: 'Moore & Mealy Sequence Detector (Verilog)',
    category: 'VLSI & HDL',
    language: 'Verilog HDL',
    description:
      'Comparative RTL implementation and simulation of Moore and Mealy state machines for 1011 binary sequence detection in Vivado.',
    githubUrl: 'https://github.com/CalebSamraj14/Sequence-Detector',
    highlights: ['Moore vs Mealy FSM', '1011 Bitstream Detect', 'Waveform Verified'],
  },
  {
    name: 'java-project',
    displayName: 'Student Management System (Java)',
    category: 'Software',
    language: 'Java',
    description:
      'Persistent CRUD console software managing student records, search, reporting, and task tracking across sessions.',
    githubUrl: 'https://github.com/CalebSamraj14/java-project',
    highlights: ['File Persistence', 'Full CRUD & Search', 'Report Generation'],
  },
  {
    name: 'Mindful-Productivity-Dashboard',
    displayName: 'Mindful Productivity Dashboard',
    category: 'Web & Supabase',
    language: 'HTML / CSS / JS',
    description:
      'Focused web productivity environment uniting task tracking and calm interface ergonomics.',
    githubUrl: 'https://github.com/CalebSamraj14/Mindful-Productivity-Dashboard',
    highlights: ['Clean UI', 'Productivity Focus', 'Vanilla Web Stack'],
  },
];

export const EDUCATION_TIMELINE = [
  {
    degree: 'B.E. Electronics and Communication Engineering',
    institution: 'Saveetha Engineering College, Tamil Nadu',
    metric: 'CGPA: 7.45 / 10',
    period: '2022 — Expected Graduation: 2026',
    highlight: true,
    details: 'Bridging core hardware systems, VLSI/FPGA design, IoT architectures, and enterprise software engineering.',
  },
  {
    degree: 'Higher Secondary (HSC) — Computer Science',
    institution: 'Bharathidhasanar Matriculation Hr. Sec. School',
    metric: '80%',
    period: '2022',
    highlight: false,
    details: 'Foundational computer science, structured programming logic, and analytical mathematics.',
  },
  {
    degree: 'Secondary School (SSLC)',
    institution: 'Bharathidhasanar Matriculation Hr. Sec. School',
    metric: '98%',
    period: '2021',
    highlight: false,
    details: 'Distinction academic record with top-percentile performance across sciences and mathematics.',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'NPTEL Internet of Things (IoT)',
    issuer: 'NPTEL / IIT Certification',
    status: 'Completed',
    domain: 'Embedded & Connected Systems',
  },
  {
    title: 'NPTEL Cloud Computing',
    issuer: 'NPTEL / IIT Certification',
    status: 'Completed',
    domain: 'Distributed Cloud Infrastructure',
  },
  {
    title: 'Data Analytics with Data Science',
    issuer: 'TechVedhu Academy',
    status: 'In Progress',
    domain: 'Python, SQL & Excel Modules Completed',
  },
];
