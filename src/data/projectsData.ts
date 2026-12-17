export type ProjectCategory =
  | 'All'
  | 'Flagship & Full-Stack'
  | 'AI Agents & ML'
  | 'Vision & Drones'
  | 'Hardware & IoT';

export interface AwardEntry {
  rank: number;
  project: string;
  result: string;
  event: string;
  teams: string;
  prize: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  title: string;
  tagline: string;
  duration: string;
  type: string;
  category: Exclude<ProjectCategory, 'All'>;
  techStack: string[];
  award?: string;
  image?: string;
  shortText: string;
  overview: string;
  problem?: string;
  solution?: string;
  keyFeatures: string[];
  whatIBuilt: string[];
  architecture?: string[];
  links?: {
    github?: string;
    live?: string;
  };
  visualType:
    | 'qless-phone'
    | 'shakti-safety'
    | 'trinetra-vision'
    | 'bugsentry-agents'
    | 'nextcampus-ml'
    | 'astron-edge'
    | 'standard';
}

export const AWARDS_GLANCE: AwardEntry[] = [
  {
    rank: 1,
    project: 'Q-Less',
    result: '1st Place',
    event: 'National Level Project Competition, MGM College',
    teams: '100+',
    prize: '₹10,000',
  },
  {
    rank: 2,
    project: 'Shakti',
    result: '1st Place',
    event: 'AGTechathon, Nagpur (Hackathon)',
    teams: '120+',
    prize: '₹15,000',
  },
  {
    rank: 3,
    project: 'Trinetra',
    result: '2nd Place + Selected for DIPEX 2026',
    event: 'TGPCET, Nagpur',
    teams: '60+',
    prize: '₹5,000',
  },
  {
    rank: 4,
    project: 'BugSentry',
    result: 'Certificate of Appreciation',
    event: "HakITxMRDU'26 (24-hour national-level hackathon)",
    teams: '—',
    prize: '—',
  },
  {
    rank: 5,
    project: 'Kavach AI',
    result: 'Submitted for the Grand Finale',
    event: 'iQOO Hackathon 2026',
    teams: '—',
    prize: '—',
  },
  {
    rank: 6,
    project: 'ASTRON / SUTRA',
    result: 'Presented',
    event: 'Avishkar 2026–27 (Sep 2026)',
    teams: '—',
    prize: '—',
  },
  {
    rank: 7,
    project: 'Rakshan',
    result: 'Built at Hackathon',
    event: 'Phaltan AI & Cybersecurity Hackathon (Nov 2026)',
    teams: '—',
    prize: '—',
  },
  {
    rank: 8,
    project: 'Healthcare AI Agents',
    result: 'Built at Hackathon',
    event: 'Hackathon (March 2026)',
    teams: '—',
    prize: '—',
  },
];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'q-less',
    index: '01',
    name: 'Q-Less',
    title: 'Instant Checkout Smart Billing System',
    tagline: 'Scan. Pay. Walk out. No checkout queues.',
    duration: 'Dec 2025 – Jan 2026',
    type: 'Full-stack mobile app (Flutter app + FastAPI backend)',
    category: 'Flagship & Full-Stack',
    techStack: ['Flutter', 'Dart', 'Python', 'FastAPI', 'Firebase Auth', 'Firestore'],
    award: '1st Prize • MGM College National Competition (100+ teams, ₹10,000)',
    shortText:
      'A Scan-and-Go billing app that lets shoppers skip checkout queues. Built with Flutter and FastAPI.',
    overview:
      'Q-Less is a Scan-and-Go billing platform for retail stores. Shoppers scan the barcode of each product with their phone, track what they spend, and check out digitally without standing in a billing queue. It uses an aggregator model designed to work across multiple stores.',
    problem:
      'Long checkout lines are one of the biggest frustrations in supermarkets and retail stores, wasting customer time and creating bottlenecks during peak hours.',
    solution:
      'Customers scan items as they shop while the app maintains a live cart and running total, validates every item against store inventory through the backend, and completes digital checkout.',
    keyFeatures: [
      'Real-time barcode scanning inside the mobile app',
      'Live cart with digital budgeting before checkout',
      'Secure authentication via Firebase Authentication',
      'Server-side inventory validation for every scanned item',
      'Secure checkout workflow with real-time Firestore sync',
    ],
    whatIBuilt: [
      'Architected the full platform (mobile app + backend) using the aggregator model',
      'Built the Flutter app with real-time barcode scanning, budgeting, and Firebase auth',
      'Developed FastAPI microservices for inventory validation and secure checkout for concurrent users',
    ],
    architecture: ['Flutter App', 'FastAPI Microservices', 'Firebase & Firestore'],
    visualType: 'qless-phone',
  },
  {
    id: 'shakti',
    index: '02',
    name: 'Shakti',
    title: 'AI-Driven Personal Safety App',
    tagline: 'One tap to alert, track and get help.',
    duration: 'May 2026 – Jun 2026',
    type: 'Mobile safety application with AI-assisted alerts',
    category: 'Flagship & Full-Stack',
    techStack: ['Flutter', 'Dart', 'Python', 'REST APIs', 'AI Services'],
    award: '1st Prize • AGTechathon Nagpur (120+ teams, ₹15,000)',
    shortText:
      'An AI-driven safety app with one-tap SOS, live GPS tracking, and automatic alerts to emergency contacts.',
    overview:
      'Shakti is a personal safety app built for emergencies. It lets users raise an instant SOS alert, shares live GPS location with trusted contacts, and integrates an AI service to recognize potential distress patterns and trigger alerts automatically.',
    problem:
      'In a threatening situation, a person rarely has time to unlock a phone, dial someone, and explain where they are. Emergency tools must act with minimal effort.',
    solution:
      'A single SOS action dispatches alerts with live GPS coordinates to emergency contacts, backed by an AI pattern-recognition service that helps detect distress scenarios.',
    keyFeatures: [
      'One-tap SOS emergency alerts',
      'Live GPS tracking shared with trusted contacts',
      'Automated notifications to emergency contacts',
      'AI-based distress pattern detection connected to the alert flow',
    ],
    whatIBuilt: [
      'Developed the Flutter application (SOS trigger, live GPS tracking, notifications)',
      'Integrated the AI pattern-recognition service via REST APIs',
      'Connected AI detection outcomes directly to the automated alert workflow',
    ],
    architecture: ['SOS / AI Detection', 'REST API Service', 'Emergency Contacts + Live GPS'],
    visualType: 'shakti-safety',
  },
  {
    id: 'trinetra',
    index: '03',
    name: 'Trinetra',
    title: 'AI Drone Surveillance for Law Enforcement',
    tagline: 'Eyes in the sky for faster emergency response.',
    duration: 'Feb 2026 – Mar 2026',
    type: 'Team project (AI + IoT + drone)',
    category: 'Vision & Drones',
    techStack: ['Python', 'OpenCV', 'Computer Vision', 'Machine Learning', 'IoT'],
    award: '2nd Place • TGPCET Nagpur (60+ teams, ₹5,000) · DIPEX 2026 Selected',
    image: '/images/trinetra-dipex.jpg',
    shortText:
      'An AI drone surveillance system for law enforcement that detects objects in live video in real time.',
    overview:
      'Trinetra is an AI-driven autonomous drone surveillance system designed to help police and emergency teams monitor areas in real time. The drone streams live aerial video while computer vision models analyze frames to detect objects and support situational threat analysis.',
    problem:
      'Monitoring large or hard-to-reach zones with personnel alone is slow and risky. Emergency teams need rapid aerial situational awareness.',
    solution:
      'A drone streams live aerial footage to lightweight computer vision models running in Python and OpenCV, highlighting detected objects in real time alongside IoT telemetry.',
    keyFeatures: [
      'Autonomous drone-based aerial surveillance',
      'Real-time object detection on live video streams',
      'Situational threat awareness for tactical monitoring',
      'IoT hardware integrated with the Python processing pipeline',
    ],
    whatIBuilt: [
      'Co-designed the overall drone + AI surveillance architecture',
      'Implemented lightweight computer vision models in Python and OpenCV for real-time detection',
      'Integrated IoT hardware with the Python processing pipeline',
    ],
    architecture: ['Drone Camera', 'Live Video Stream', 'Python / OpenCV Detection', 'Operator View'],
    visualType: 'trinetra-vision',
  },
  {
    id: 'bugsentry',
    index: '04',
    name: 'BugSentry',
    title: 'Multi-Agent AI DevOps Ecosystem',
    tagline: 'From code vulnerabilities to business risk, in one platform.',
    duration: "HakITxMRDU'26",
    type: "Team project (Samay Powade & Shivam • Team Sion 21 / HT-154)",
    category: 'AI Agents & ML',
    techStack: ['7 AI Agents', 'DevOps', 'Codebase Analysis', 'Dual-Persona UI'],
    award: "Certificate of Appreciation • HakITxMRDU'26 (24-Hr National Hackathon)",
    shortText:
      'A dual-persona platform with 7 specialized AI agents that turns codebase vulnerabilities into executive financial-risk insights.',
    overview:
      'BugSentry is an AI-powered DevOps platform built during the 24-hour HakITxMRDU\'26 national hackathon (Tech Fusion domain). It bridges technical codebase security with executive-level business and financial risk reporting.',
    keyFeatures: [
      '7 specialized AI agents analyzing the codebase collaboratively',
      'Developer persona view with technical fixes and code-safety details',
      'Executive / CEO persona view translating issues into financial-risk and business impact',
    ],
    whatIBuilt: [
      'Built in 24 hours at HakITxMRDU\'26 with Samay Powade (Team Sion 21)',
      'Collaborated on the multi-agent analysis flow and dual-persona risk experience',
    ],
    architecture: ['Codebase Input', '7 Specialized AI Agents', 'Developer View & Executive Risk View'],
    visualType: 'bugsentry-agents',
  },
  {
    id: 'nextcampus-ai',
    index: '05',
    name: 'NextCampus AI',
    title: 'MHT-CET College Admission Predictor',
    tagline: 'Know which engineering colleges you can get, before the CAP round.',
    duration: 'May 2026',
    type: 'Full-stack web application with machine learning',
    category: 'Flagship & Full-Stack',
    techStack: ['React', 'Python', 'FastAPI', 'Scikit-Learn', 'Pandas'],
    shortText:
      'Full-stack web app predicting MHT-CET engineering college cutoffs from historical data and recommending colleges by percentile, category, and branch.',
    overview:
      'NextCampus AI predicts admission cutoffs for Maharashtra engineering colleges using multi-year historical admission datasets. Students enter their percentile, category, and preferred branch to explore realistic college matches.',
    problem:
      'MHT-CET applicants face massive, shifting cutoff PDFs each year that are tedious to filter and compare manually before CAP rounds.',
    solution:
      'Historical cutoff data is cleaned with Pandas, modeled via Scikit-Learn regression, served over FastAPI endpoints, and explored interactively in React.',
    keyFeatures: [
      'Cutoff prediction trained on multi-year historical datasets',
      'Personalized recommendations by percentile, category, and branch',
      'Multi-criteria filtering and branch comparison',
      'Dynamic cutoff visualizations in a responsive React UI',
    ],
    whatIBuilt: [
      'Engineered the full-stack application using React and Python FastAPI',
      'Built modular REST APIs powered by Pandas preprocessing and Scikit-Learn regression models',
      'Developed the responsive interface with multi-criteria filtering, branch comparison, and charts',
    ],
    architecture: ['Historical Data', 'Pandas Cleaning', 'Scikit-Learn Model', 'FastAPI', 'React UI'],
    links: {
      github: 'https://github.com/shivam-kapate/-NextCampus-AI',
    },
    visualType: 'nextcampus-ml',
  },
  {
    id: 'rakshan',
    index: '06',
    name: 'Rakshan',
    title: 'AI Child Safety Application',
    tagline: 'A child safety assistant powered by AI agents.',
    duration: 'Nov 2026',
    type: 'Hackathon project (Phaltan AI & Cybersecurity Hackathon)',
    category: 'AI Agents & ML',
    techStack: ['RAG', 'AI Agents', 'LLMs'],
    award: 'Built at Phaltan AI & Cybersecurity Hackathon (Nov 2026)',
    shortText:
      'A child safety application powered by Retrieval-Augmented Generation (RAG), AI agents, and LLMs.',
    overview:
      'Rakshan is a child safety application developed at the Phaltan AI & Cybersecurity Hackathon using Retrieval-Augmented Generation (RAG), autonomous AI agents, and large language models to support child safety workflows.',
    keyFeatures: [
      'Retrieval-Augmented Generation (RAG) knowledge grounding',
      'AI agent orchestration for safety assistance',
      'LLM-powered contextual guidance and response',
    ],
    whatIBuilt: [
      'Designed and built the RAG + AI agent safety pipeline during the Phaltan AI & Cybersecurity Hackathon',
    ],
    architecture: ['User Input', 'RAG Retrieval + AI Agents', 'LLM', 'Safety Response'],
    visualType: 'standard',
  },
  {
    id: 'kavach-ai',
    index: '07',
    name: 'Kavach AI',
    title: 'Agentic DevSecOps',
    tagline: 'AI-driven risk analysis for DevSecOps.',
    duration: '2026',
    type: 'Hackathon project (iQOO Hackathon 2026)',
    category: 'AI Agents & ML',
    techStack: ['Agentic AI', 'DevSecOps', 'Risk Analysis'],
    award: 'Submitted for Grand Finale • iQOO Hackathon 2026',
    shortText:
      'An agentic DevSecOps tool using AI to analyze software and report security and operational risks.',
    overview:
      'Kavach AI is an agentic DevSecOps risk analysis tool created for the iQOO Hackathon 2026. It applies an agent-driven workflow to inspect software inputs and surface security and operational risks.',
    keyFeatures: [
      'Agentic AI workflow for software risk evaluation',
      'Automated security and operational risk surfacing',
      'Structured DevSecOps risk reporting',
    ],
    whatIBuilt: [
      'Built the agentic risk-analysis workflow submitted for the Grand Finale of iQOO Hackathon 2026',
    ],
    architecture: ['Code / Pipeline Input', 'AI Risk Agents', 'DevSecOps Report'],
    visualType: 'standard',
  },
  {
    id: 'astron-sutra',
    index: '08',
    name: 'ASTRON / SUTRA',
    title: 'Offline Edge-AI Activity Recognition Assistant',
    tagline: 'Human activity recognition without internet, designed for space habitats.',
    duration: 'Sep 2026',
    type: 'Research-style proposal & prototype (Avishkar 2026–27)',
    category: 'Vision & Drones',
    techStack: ['YOLOv8', '3D Human Mesh Recovery', 'Finite State Machines', 'Edge AI'],
    award: 'Presented at Avishkar 2026–27 (Sep 2026)',
    shortText:
      "Offline edge-AI assistant for human activity recognition, proposed for ISRO's Bharatiya Antariksh Station (BAS) experiments.",
    overview:
      "ASTRON / SUTRA is an offline, edge-AI assistant for human activity recognition, proposed for experiments on India's planned Bharatiya Antariksh Station (BAS). Designed to run locally without internet under strict power budgets, it combines YOLOv8 detection, 3D Human Mesh Recovery, and Finite State Machines.",
    problem:
      'Space habitats lack continuous high-bandwidth internet and operate under tight power constraints, requiring local offline edge-AI inference.',
    solution:
      'An on-device vision pipeline detects people with YOLOv8, estimates 3D body pose via Human Mesh Recovery, and tracks temporal activity sequences with Finite State Machines.',
    keyFeatures: [
      '100% offline edge-AI execution without internet dependency',
      'YOLOv8 person detection paired with 3D Human Mesh Recovery',
      'Finite State Machine activity sequence tracking',
    ],
    whatIBuilt: [
      'Developed the offline activity recognition concept and detection-to-state pipeline presented at Avishkar 2026–27',
    ],
    architecture: ['Camera Feed', 'YOLOv8 Detection', '3D Mesh Recovery', 'Finite State Machine'],
    visualType: 'astron-edge',
  },
  {
    id: 'hackmatch',
    index: '09',
    name: 'HackMatch (Campus Team Up)',
    title: 'Hackathon Aggregator & Teammate Finder',
    tagline: 'Discover hackathons near you and find the right team to win them.',
    duration: 'Oct 2026',
    type: 'Student-focused full-stack mobile app',
    category: 'Flagship & Full-Stack',
    techStack: ['Flutter', 'FastAPI', 'MongoDB', 'AI Data Parsing'],
    shortText:
      'Student-focused mobile app aggregating regional hackathons across Nanded & Maharashtra and matching teammates by skill.',
    overview:
      'HackMatch (Campus Team Up) is a mobile platform built for students across Nanded and Maharashtra. It aggregates scattered hackathon announcements into one structured feed and helps participants discover teammates with complementary skills.',
    problem:
      'Students miss regional hackathons scattered across WhatsApp groups and struggle to assemble balanced teams with frontend, backend, AI, and pitch skills before deadlines.',
    solution:
      'An AI data-parsing pipeline normalizes event posts into MongoDB, while FastAPI serves personalized hackathon feeds and skill-based teammate matching to the Flutter app.',
    keyFeatures: [
      'Centralized feed of hackathons across Nanded & Maharashtra',
      'AI-powered data parsing for messy event announcements',
      'Skill-based teammate matching for balanced hackathon teams',
    ],
    whatIBuilt: [
      'Designed the end-to-end architecture and data flow (Flutter → FastAPI → MongoDB)',
    ],
    architecture: ['Event Sources', 'AI Parser', 'MongoDB', 'FastAPI', 'Flutter App'],
    visualType: 'standard',
  },
  {
    id: 'shivam-portfolio',
    index: '10',
    name: 'Shivam_Portfolio',
    title: 'Interactive Developer Portfolio',
    tagline: 'A dual-theme, shader-enhanced portfolio built for performance and storytelling.',
    duration: '2026 (Ongoing)',
    type: 'Personal frontend web application',
    category: 'Flagship & Full-Stack',
    techStack: ['React', 'TypeScript', 'Vite', 'Framer Motion', 'R3F & GLSL'],
    shortText:
      'Interactive developer portfolio built with React, TypeScript, Framer Motion, and React Three Fiber/GLSL shaders.',
    overview:
      'Personal developer portfolio engineered to showcase projects, hackathon wins, and verified credentials with smooth 60fps animations, Light/Dark themes, and interactive 3D shader visuals.',
    keyFeatures: [
      'Light & obsidian dark-emerald theme switcher with floating glass navigation island',
      'Split-Screen Interactive Credential Vault rendering only 1 active certificate image at a time',
      'Web3Forms recruiter contact console and interactive dark footer with live IST analog clock',
      'React Three Fiber & GLSL shader visuals in the hero section',
    ],
    whatIBuilt: [
      'Designed and built the complete React + TypeScript + Vite frontend',
      'Eliminated heavy scroll-track blurs and mounted single-image credential previews for smooth 60fps UX',
      'Deployed continuously via GitHub and Netlify',
    ],
    architecture: ['React + TS', 'Framer Motion', 'R3F + GLSL', 'Web3Forms', 'Netlify'],
    links: {
      github: 'https://github.com/shivam-kapate/Shivam_Portfolio',
      live: 'https://shivaam-portfolio.netlify.app',
    },
    visualType: 'standard',
  },
  {
    id: 'healthcare-ai-agents',
    index: '11',
    name: 'Healthcare AI Agents',
    title: 'AI Agents for Healthcare Workflows',
    tagline: 'Intelligent AI agents supporting healthcare and medical workflows.',
    duration: 'March 2026',
    type: 'Team hackathon project (Team Venusaur)',
    category: 'AI Agents & ML',
    techStack: ['Python', 'AI Agents', 'LLMs'],
    award: 'Built with Team Venusaur • March 2026 Hackathon',
    shortText:
      'AI agents built for healthcare and medical information workflows with Team Venusaur during a March 2026 hackathon.',
    overview:
      'Developed collaboratively with Team Venusaur during a March 2026 hackathon, this project explores how specialized Python AI agents and LLMs can assist healthcare and medical information workflows.',
    keyFeatures: [
      'Specialized AI agent workflow for medical information queries',
      'Structured response generation powered by Python and LLMs',
    ],
    whatIBuilt: [
      'Collaborated with Team Venusaur on Python AI agent logic during the March 2026 hackathon',
    ],
    architecture: ['User Query', 'Healthcare AI Agent', 'Structured Medical Response'],
    visualType: 'standard',
  },
  {
    id: 'autonomous-quadcopter',
    index: '12',
    name: 'Autonomous Quadcopter Drone',
    title: 'Custom F450 Autonomous Quadcopter',
    tagline: 'Custom-built F450 quadcopter engineered for autonomous flight testing.',
    duration: 'Early 2026',
    type: 'Hardware & robotics prototype',
    category: 'Vision & Drones',
    techStack: ['F450 Frame', 'Pixhawk 2.4.8', 'Mission Planner', 'FlySky FS-CT6B'],
    shortText:
      'Custom F450 autonomous quadcopter drone built with Pixhawk 2.4.8, Mission Planner, and FlySky FS-CT6B transmitter.',
    overview:
      'A custom-assembled F450 quadcopter drone engineered from the ground up to master flight dynamics, sensor calibration, and autonomous waypoint navigation—serving as the hardware foundation for later aerial robotics and computer vision work.',
    keyFeatures: [
      'Custom F450 airframe assembly with matched motors, ESCs, and power module',
      'Pixhawk 2.4.8 flight controller configured and calibrated in Mission Planner',
      'Manual RC override via FlySky FS-CT6B transmitter',
      'Autonomous waypoint mission planning and flight stabilization',
    ],
    whatIBuilt: [
      'Assembled and wired the complete quadcopter hardware (frame, ESCs, motors, flight controller, power module)',
      'Calibrated accelerometer, compass, radio channels, and flight modes using Mission Planner',
    ],
    architecture: ['FlySky FS-CT6B / Mission Planner', 'Pixhawk 2.4.8', 'ESCs & Motors (F450)'],
    visualType: 'standard',
  },
  {
    id: 'salary-predictor',
    index: '13',
    name: 'Salary Predictor',
    title: 'Machine Learning Linear Regression Model',
    tagline: 'Predicting salaries from experience using linear regression.',
    duration: 'May 2026',
    type: 'Machine learning mini-project',
    category: 'AI Agents & ML',
    techStack: ['Python', 'Scikit-Learn', 'Pandas', 'Google Colab'],
    shortText:
      'Linear regression machine learning model built in Google Colab using Python, Pandas, and Scikit-Learn to predict salaries.',
    overview:
      'A foundational machine learning regression project built in Google Colab to estimate salaries from input features such as years of experience using linear regression.',
    keyFeatures: [
      'Data loading, cleaning, and train/test splitting with Pandas and Scikit-Learn',
      'Linear regression training and prediction evaluation',
      'Regression line and predicted-vs-actual visualizations',
    ],
    whatIBuilt: [
      'Prepared dataset, trained the linear regression model, and plotted evaluation charts in Google Colab',
    ],
    architecture: ['CSV Dataset', 'Pandas Preprocessing', 'Scikit-Learn LinearRegression', 'Colab Plots'],
    visualType: 'standard',
  },
  {
    id: 'diy-robotics-iot',
    index: '14',
    name: 'DIY Robotics & IoT Prototypes',
    title: 'ESP8266 NodeMCU Hardware Builds',
    tagline: 'Hands-on microcontroller builds connecting sensors to the internet.',
    duration: '2025 – 2026 (Ongoing)',
    type: 'Hardware & IoT experiments',
    category: 'Hardware & IoT',
    techStack: ['ESP8266 NodeMCU', 'IoT Sensors', 'Wi-Fi Telemetry'],
    shortText:
      'Collection of DIY robotics and IoT microcontroller prototypes built with ESP8266 NodeMCU.',
    overview:
      'A hands-on series of DIY robotics and IoT prototypes built around the ESP8266 NodeMCU microcontroller to experiment with Wi-Fi connectivity, sensor acquisition, and real-time hardware control.',
    keyFeatures: [
      'Wi-Fi-connected sensor telemetry using ESP8266 NodeMCU',
      'Breadboard prototyping with real-time hardware actuation',
    ],
    whatIBuilt: [
      'Wired and programmed ESP8266 NodeMCU microcontroller prototypes with IoT sensors',
    ],
    architecture: ['IoT Sensors', 'ESP8266 NodeMCU', 'Wi-Fi Control / Telemetry'],
    visualType: 'standard',
  },
];
