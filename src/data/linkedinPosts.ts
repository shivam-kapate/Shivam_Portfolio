export interface LinkedInPost {
  id: string;
  author: {
    name: string;
    headline: string;
    avatar: string;
    profileUrl: string;
  };
  publishedAt: string;
  content: string;
  tags: string[];
  image?: string;
  likes: number;
  comments: number;
  reposts: number;
  postUrl: string;
}

export const linkedInProfile = {
  name: 'Shivam Kapate',
  headline: '1x Hackathon Winner | 2x National-Level Project Competition Winner | Final Year CSE | AI, Data Science & Full-Stack Developer',
  location: 'Nanded, Maharashtra, India',
  avatar: '/image.png',
  profileUrl: 'https://in.linkedin.com/in/shivam-kapate-275784291',
  connections: '500+'
};

export const linkedinPosts: LinkedInPost[] = [
  {
    id: 'post-techkruti-2026',
    author: {
      name: linkedInProfile.name,
      headline: linkedInProfile.headline,
      avatar: linkedInProfile.avatar,
      profileUrl: linkedInProfile.profileUrl
    },
    publishedAt: '3d • Edited • 🌐',
    content: `🚀 Thrilled to present our Autonomous Drone Telemetry & Hardware Control platform at Techkruti 2K26 / Krutiverse Project Expo!\n\nOur project demonstrated ultra-low latency bi-directional telemetry transmission (SYS-TELES 915MHz), fail-safe return-to-launch (RTL) flight automation, and lightweight carbon fiber composite chassis engineering.\n\nGreat appreciation to all the jury members, mentors, and peers who interacted with our system at the booth!`,
    tags: ['#Techkruti2K26', '#Krutiverse', '#ProjectExpo', '#DroneEngineering', '#AI', '#IoT', '#AutonomousSystems', '#EmbeddedTech'],
    image: '/images/drone_blueprint.png',
    likes: 134,
    comments: 26,
    reposts: 9,
    postUrl: 'https://www.linkedin.com/posts/shivam-kapate-275784291_techkruti2k26-krutiverse-projectexpo-activity-7442803742829297667-Ju5T'
  },
  {
    id: 'post-dipex-winner',
    author: {
      name: linkedInProfile.name,
      headline: linkedInProfile.headline,
      avatar: linkedInProfile.avatar,
      profileUrl: linkedInProfile.profileUrl
    },
    publishedAt: '2w • 🌐',
    content: `🏆 Proud Moment! Won 1st Prize at DIPEX 2026 National-Level State Project Competition for our Autonomous Drone Automation Platform!\n\nCompeting alongside top engineering innovations across the state was a transformative journey. We engineered an end-to-end hardware-software integrated solution with live telemetry visualization, sensor fusion algorithms, and obstacle avoidance protocols.\n\nGratitude to our faculty guides and teammates for this memorable milestone!`,
    tags: ['#DIPEX2026', '#NationalWinner', '#FirstPrize', '#Robotics', '#DroneAutomation', '#ComputerVision', '#EngineeringExcellence'],
    image: '/Certificate/dipex.jpg',
    likes: 248,
    comments: 48,
    reposts: 18,
    postUrl: 'https://in.linkedin.com/in/shivam-kapate-275784291'
  },
  {
    id: 'post-gcloud-ml',
    author: {
      name: linkedInProfile.name,
      headline: linkedInProfile.headline,
      avatar: linkedInProfile.avatar,
      profileUrl: linkedInProfile.profileUrl
    },
    publishedAt: '3w • 🌐',
    content: `☁️ Earned the "Prepare Data for ML APIs on Google Cloud" Skill Badge!\n\nCompleted hands-on labs on Google Cloud Platform covering:\n✔️ Building ETL pipelines with BigQuery & Cloud Storage\n✔️ Leveraging Vertex AI pre-trained ML APIs (Vision, Natural Language, Speech-to-Text)\n✔️ Preprocessing multi-modal datasets for deep learning production models\n\nExcited to integrate these cloud AI pipelines into upcoming full-stack applications!`,
    tags: ['#GoogleCloud', '#VertexAI', '#MachineLearning', '#BigData', '#CloudComputing', '#DataEngineering', '#SkillBadge'],
    image: '/Certificate/google_cloud_genai.png',
    likes: 112,
    comments: 18,
    reposts: 6,
    postUrl: 'https://www.linkedin.com/posts/shivam-kapate-275784291_prepare-data-for-ml-apis-on-google-cloud-activity-7411487737142284288-XsO0'
  },
  {
    id: 'post-hackfusion-win',
    author: {
      name: linkedInProfile.name,
      headline: linkedInProfile.headline,
      avatar: linkedInProfile.avatar,
      profileUrl: linkedInProfile.profileUrl
    },
    publishedAt: '1mo • 🌐',
    content: `🌱 HACKFUSION 2025 Hackathon Victory!\n\nOur team developed and deployed an automated Smart IoT Irrigation & Water Management System within 24 intense hours. By combining real-time soil moisture sensors, ESP32 microcontrollers, and a high-performance React dashboard, we demonstrated a 35% reduction in agricultural water wastage.\n\nHuge shoutout to the organizing team for a thrilling hackathon experience!`,
    tags: ['#Hackfusion', '#HackathonWinner', '#IoT', '#SmartAgriculture', '#ESP32', '#ReactJS', '#FullStackWeb'],
    image: '/Certificate/hackfusion.jpg',
    likes: 189,
    comments: 34,
    reposts: 12,
    postUrl: 'https://in.linkedin.com/in/shivam-kapate-275784291'
  },
  {
    id: 'post-mgm-techno',
    author: {
      name: linkedInProfile.name,
      headline: linkedInProfile.headline,
      avatar: linkedInProfile.avatar,
      profileUrl: linkedInProfile.profileUrl
    },
    publishedAt: '2mo • 🌐',
    content: `🥇 Bagged 1st Prize at MGM TECHNO Innovation Challenge!\n\nShowcased our real-time hardware telemetry dashboard with GPU-accelerated visualizations (120 FPS render pipeline) designed with React, TypeScript, and Three.js / WebGL.\n\nThe judges appreciated the fluid glassmorphic UI, responsive telemetry charts, and low-latency WebSocket communication.`,
    tags: ['#MGMTechno', '#FirstPrize', '#WebGL', '#ThreeJS', '#FrontendArchitecture', '#DataVisualization', '#TechCompetition'],
    image: '/Certificate/mgm_1st.jpg',
    likes: 156,
    comments: 22,
    reposts: 8,
    postUrl: 'https://in.linkedin.com/in/shivam-kapate-275784291'
  },
  {
    id: 'post-hackspectra',
    author: {
      name: linkedInProfile.name,
      headline: linkedInProfile.headline,
      avatar: linkedInProfile.avatar,
      profileUrl: linkedInProfile.profileUrl
    },
    publishedAt: '2mo • 🌐',
    content: `⚡ Winner at HACKSPECTRA 2.0 National Hackathon!\n\nBuilt a cyber-threat intelligence dashboard with automated packet anomaly detection and instant incident response alerting. Intense 36-hour sprint with awesome teammates!`,
    tags: ['#Hackspectra', '#Hackathon', '#CyberSecurity', '#AI', '#RapidPrototyping', '#WebDevelopment'],
    image: '/Certificate/hackspectra2.0.jpg',
    likes: 167,
    comments: 29,
    reposts: 11,
    postUrl: 'https://in.linkedin.com/in/shivam-kapate-275784291'
  },
  {
    id: 'post-sih',
    author: {
      name: linkedInProfile.name,
      headline: linkedInProfile.headline,
      avatar: linkedInProfile.avatar,
      profileUrl: linkedInProfile.profileUrl
    },
    publishedAt: '4mo • 🌐',
    content: `🇮🇳 Smart India Hackathon (SIH) National Level Participation & Qualification!\n\nDelighted to have qualified for the prestigious Smart India Hackathon. Solving real-world governance and smart tech problems under national scrutiny was an unmatched learning curve.`,
    tags: ['#SIH', '#SmartIndiaHackathon', '#NationalLevel', '#GovTech', '#InnovationInIndia', '#ProblemSolving'],
    image: '/Certificate/sih.jpg',
    likes: 204,
    comments: 38,
    reposts: 14,
    postUrl: 'https://in.linkedin.com/in/shivam-kapate-275784291'
  },
  {
    id: 'post-tata-cyber',
    author: {
      name: linkedInProfile.name,
      headline: linkedInProfile.headline,
      avatar: linkedInProfile.avatar,
      profileUrl: linkedInProfile.profileUrl
    },
    publishedAt: '5mo • 🌐',
    content: `🛡️ Completed the TCS Cybersecurity Training & Architecture Program!\n\nKey areas covered:\n✔️ Threat modeling & OWASP Top 10 vulnerabilities\n✔️ Identity & Access Management (IAM) and Zero Trust architecture\n✔️ Cryptographic hash algorithms & secure network protocols\n\nSecurity is at the heart of every robust software architecture!`,
    tags: ['#Cybersecurity', '#TCS', '#NetworkSecurity', '#EthicalHacking', '#InfoSec', '#ZeroTrust'],
    image: '/Certificate/tata_cybersecurity.png',
    likes: 122,
    comments: 16,
    reposts: 5,
    postUrl: 'https://in.linkedin.com/in/shivam-kapate-275784291'
  }
];
