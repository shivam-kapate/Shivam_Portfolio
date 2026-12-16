import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  Building2,
  Calendar,
  Cpu,
  Maximize2,
  ShieldCheck,
  Trophy,
} from 'lucide-react';

type VaultCategory = 'All' | 'Hackathons & Wins' | 'AI & Cloud' | 'Cybersecurity & Dev';

interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  image: string;
  category: string;
  vaultGroup: Exclude<VaultCategory, 'All'>;
  date?: string;
  details: string;
}

const certificatesList: CertificateItem[] = [
  {
    id: 'dipex-2026',
    title: 'DIPEX-2026 State Level Working Model Competition',
    issuer: 'Srijan Trust & MIT Chhatrapati Sambhajinagar',
    image: '/Certificate/dipex.jpg',
    category: 'National / State Win',
    vaultGroup: 'Hackathons & Wins',
    date: 'March 2026',
    details: 'Participated with Working Model TRINETRA: AI-Powered Intelligent Drone System for Indian Police and Emergency Services under the Mobility theme.'
  },
  {
    id: 'mgm-1st-prize',
    title: 'National Level Project Competition-2026 (1st Position)',
    issuer: "MGM's College of Computer Science & IT, Nanded",
    image: '/Certificate/mgm_1st.jpg',
    category: '1st Prize Winner',
    vaultGroup: 'Hackathons & Wins',
    date: 'Jan 2026',
    details: 'Awarded 1st Position in Engineering & Techno Category for presenting "Qless: Instant Checkout In Your Pocket".'
  },
  {
    id: 'gcloud-genai-studio',
    title: 'Introduction to Generative AI Studio',
    issuer: 'Google Cloud & Simplilearn SkillUp',
    image: '/Certificate/google_cloud_genai.png',
    category: 'AI & Cloud',
    vaultGroup: 'AI & Cloud',
    date: 'July 2025',
    details: 'Completed official online course on Google Cloud Generative AI Studio, foundation models, and prompt orchestration.'
  },
  {
    id: 'hackfusion-3',
    title: 'HACKFUSION 3 (Hackathon)',
    issuer: 'Google Developer Groups (GDG) On Campus & SWAG Dev Club',
    image: '/Certificate/hackfusion.jpg',
    category: 'Hackathon',
    vaultGroup: 'Hackathons & Wins',
    date: 'March 2026',
    details: 'Awarded for outstanding innovation, technical skills, and teamwork in building the Smart IoT Irrigation Platform.'
  },
  {
    id: 'hackspectra-2025',
    title: 'HACKSPECTRA: Code Beyond Cosmos (24-Hour Hackathon)',
    issuer: "M.G.M's College of Engineering, Nanded",
    image: '/Certificate/hackspectra.jpg',
    category: 'Hackathon',
    vaultGroup: 'Hackathons & Wins',
    date: 'April 2025',
    details: 'Completed intensive 24-hour hackathon coding sprint organized by CSE Department and Google Developer Groups.'
  },
  {
    id: 'hackspectra-2',
    title: 'HACKSPECTRA 2.0: Metaverse Code Beyond Reality',
    issuer: "M.G.M's College of Engineering, Nanded",
    image: '/Certificate/hackspectra2.0.jpg',
    category: 'Hackathon',
    vaultGroup: 'Hackathons & Wins',
    date: 'April 2026',
    details: 'Active participation in 24-hour hackathon focusing on immersive metaverse, security, and hardware-software architectures.'
  },
  {
    id: 'mit-vishwanova-2026',
    title: 'VISHWANOVA 2026 - National Level Project Competition',
    issuer: 'Dr. Vishwanath Karad MIT World Peace University, Pune',
    image: '/Certificate/mit_vishwanova.jpg',
    category: 'National Competition',
    vaultGroup: 'Hackathons & Wins',
    date: '2026',
    details: 'Member of Team Samay presenting innovative engineering solutions at MIT-WPU National Level Model Exhibition.'
  },
  {
    id: 'sih-hackathon',
    title: 'SIH Inter College Hackathon (Smart India Hackathon)',
    issuer: "Ministry of Education's Innovation Cell & AICTE",
    image: '/Certificate/sih.jpg',
    category: 'National Hackathon',
    vaultGroup: 'Hackathons & Wins',
    date: 'Sept 2025',
    details: 'Certificate of Participation in Smart India Hackathon internal qualification with high jury commendation.'
  },
  {
    id: 'tata-cybersecurity-job-sim',
    title: 'Cybersecurity Analyst Job Simulation',
    issuer: 'Tata & Forage',
    image: '/Certificate/tata_cybersecurity.png',
    category: 'Cybersecurity',
    vaultGroup: 'Cybersecurity & Dev',
    date: 'Jan 2025',
    details: 'Completed practical tasks in Identity and Access Management (IAM) fundamentals, IAM strategy assessment, and custom security integrations.'
  },
  {
    id: 'dreamwebies-python-intern',
    title: 'Python Developer Internship (45 Days Summer Program)',
    issuer: 'Dream Webies Pvt. Ltd',
    image: '/Certificate/dreamwebies_internship.jpg',
    category: 'Internship',
    vaultGroup: 'Cybersecurity & Dev',
    date: 'July 2023',
    details: 'Completed 45 days professional software development internship with focus on Python backends and full-stack solutions.'
  },
  {
    id: 'nxtwave-genai-workshop',
    title: 'AI for Students: Build Your Own Generative AI Model',
    issuer: 'NxtWave',
    image: '/Certificate/nxtwave_workshop.jpg',
    category: 'AI Workshop',
    vaultGroup: 'AI & Cloud',
    date: 'March 2025',
    details: 'Hands-on training by AI expert Abhinav Devaguptapu on designing, training, and building Generative AI applications.'
  },
  {
    id: 'hp-life-ai-beginners',
    title: 'AI for Beginners',
    issuer: 'HP LIFE | HP Foundation',
    image: '/Certificate/hp_life_ai.png',
    category: 'AI Foundations',
    vaultGroup: 'AI & Cloud',
    date: 'April 2025',
    details: 'Completed foundational course on Artificial Intelligence concepts, data importance, business use cases, and ethical implications.'
  },
  {
    id: 'skill-ected-powerbi',
    title: 'Mastering Power BI Basics – Data Prep to Dynamic Dashboards',
    issuer: 'SkillEcted Campus Program',
    image: '/Certificate/skillilected_powerbi.jpg',
    category: 'Analytics',
    vaultGroup: 'Cybersecurity & Dev',
    date: 'July 2025',
    details: 'Participated in intensive webinar covering data cleaning, modeling, and interactive business intelligence dashboard design.'
  },
  {
    id: 'internship-studio-cit',
    title: 'Common Internship Test (CIT)',
    issuer: 'Internship Studio',
    image: '/Certificate/internship_studio.jpg',
    category: 'Training & Test',
    vaultGroup: 'Cybersecurity & Dev',
    date: 'Jan 2025',
    details: 'Recognized for dedication and performance in national Common Internship aptitude and programming assessment.'
  },
  {
    id: 'ms-linkedin-career-essentials',
    title: 'Career Essentials in Data Analysis by Microsoft and LinkedIn',
    issuer: 'Microsoft & LinkedIn Learning',
    image: '/Certificate/linkedin_microsoft_essentials.jpg',
    category: 'Professional Path',
    vaultGroup: 'Cybersecurity & Dev',
    date: 'April 2025',
    details: 'Completed comprehensive 9-hour learning path covering professional data analysis, visual storytelling, and SQL fundamentals.'
  },
  {
    id: 'linkedin-data-analytics-1',
    title: 'Learning Data Analytics: 1 Foundations',
    issuer: 'LinkedIn Learning',
    image: '/Certificate/linkedin_data_foundations.jpg',
    category: 'Data Analytics',
    vaultGroup: 'Cybersecurity & Dev',
    date: 'April 2025',
    details: 'Completed foundational coursework in data analysis lifecycles, statistical evaluation, and exploratory data analysis.'
  },
  {
    id: 'linkedin-career-skills-data',
    title: 'Introduction to Career Skills in Data Analytics',
    issuer: 'LinkedIn Learning',
    image: '/Certificate/linkedin_data_skills.jpg',
    category: 'Data Analytics',
    vaultGroup: 'Cybersecurity & Dev',
    date: 'April 2025',
    details: 'Acquired key professional data workflows, analytical decision making, and tech career competencies.'
  },
  {
    id: 'linkedin-what-is-genai',
    title: 'What Is Generative AI?',
    issuer: 'LinkedIn Learning',
    image: '/Certificate/linkedin_genai_intro.jpg',
    category: 'Generative AI',
    vaultGroup: 'AI & Cloud',
    date: 'May 2025',
    details: 'Comprehensive study of Generative AI tools, transformer architectures, and modern business AI integration.'
  },
  {
    id: 'linkedin-genai-search',
    title: 'Generative AI: The Evolution of Thoughtful Online Search',
    issuer: 'LinkedIn Learning',
    image: '/Certificate/linkedin_genai_search.jpg',
    category: 'Generative AI',
    vaultGroup: 'AI & Cloud',
    date: 'May 2025',
    details: 'Explored next-generation neural search engines, retrieval-augmented generation (RAG), and generative query models.'
  }
];

const FILTER_CATEGORIES: VaultCategory[] = [
  'All',
  'Hackathons & Wins',
  'AI & Cloud',
  'Cybersecurity & Dev',
];

function getCategoryIcon(group: Exclude<VaultCategory, 'All'>) {
  switch (group) {
    case 'Hackathons & Wins':
      return <Trophy size={15} />;
    case 'AI & Cloud':
      return <Cpu size={15} />;
    case 'Cybersecurity & Dev':
      return <ShieldCheck size={15} />;
  }
}

interface Props {
  openModal: (title: string, text: string, image: string) => void;
}

export const Certificates: React.FC<Props> = ({ openModal }) => {
  const [selectedCategory, setSelectedCategory] = useState<VaultCategory>('All');
  const [selectedCertId, setSelectedCertId] = useState<string>(certificatesList[0].id);

  const filteredCerts = useMemo(() => {
    if (selectedCategory === 'All') return certificatesList;
    return certificatesList.filter((cert) => cert.vaultGroup === selectedCategory);
  }, [selectedCategory]);

  const activeCert = useMemo(() => {
    return filteredCerts.find((c) => c.id === selectedCertId) ?? filteredCerts[0];
  }, [filteredCerts, selectedCertId]);

  const activePosition = filteredCerts.findIndex((c) => c.id === activeCert.id) + 1;

  const handleCategorySelect = (cat: VaultCategory) => {
    setSelectedCategory(cat);
    const nextList = cat === 'All'
      ? certificatesList
      : certificatesList.filter((cert) => cert.vaultGroup === cat);
    if (nextList.length > 0) {
      setSelectedCertId(nextList[0].id);
    }
  };

  return (
    <section className="section-container vault-section" id="certs">
      {/* Header & Category Filter Pills */}
      <div className="vault-header">
        <div className="vault-title-group">
          <div className="vault-badge">
            <Award size={14} />
            <span>VERIFIED CREDENTIALS</span>
          </div>
          <h2 className="vault-heading">Certifications &amp; Accreditations</h2>
        </div>

        <div className="vault-filter-pills" role="tablist" aria-label="Filter certificates by category">
          {FILTER_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            const label = category === 'All' ? `All (${certificatesList.length})` : category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategorySelect(category)}
                className={`vault-filter-pill ${isActive ? 'active' : ''}`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Split-Screen Interactive Credential Vault (Master-Detail) */}
      <div className="vault-split-grid">
        {/* Left Column (45%): Lightweight Text-Only Interactive Index */}
        <div className="vault-index-column" role="listbox" aria-label="Certificate index">
          {filteredCerts.map((cert) => {
            const isSelected = cert.id === activeCert.id;
            return (
              <button
                key={cert.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => setSelectedCertId(cert.id)}
                onMouseEnter={() => setSelectedCertId(cert.id)}
                className={`vault-index-row ${isSelected ? 'is-selected' : ''}`}
              >
                <span className="vault-row-indicator" aria-hidden="true" />
                <span className="vault-row-icon" aria-hidden="true">
                  {getCategoryIcon(cert.vaultGroup)}
                </span>
                <span className="vault-row-content">
                  <span className="vault-row-title">{cert.title}</span>
                  <span className="vault-row-meta">
                    {cert.issuer}
                    {cert.date ? ` • ${cert.date}` : ''}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Column (55%): Sticky Single-Image Certificate Preview Stage */}
        <div className="vault-preview-column">
          <div className="vault-preview-stage">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCert.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="vault-preview-inner"
              >
                <div
                  className="vault-preview-media"
                  onClick={() =>
                    openModal(
                      activeCert.title,
                      `${activeCert.issuer} — ${activeCert.details}`,
                      activeCert.image
                    )
                  }
                >
                  <img
                    src={activeCert.image}
                    alt={activeCert.title}
                    className="vault-preview-img"
                    loading="eager"
                  />
                  <span className="vault-preview-zoom-hint" aria-hidden="true">
                    <Maximize2 size={16} />
                    <span>Click to Inspect</span>
                  </span>
                </div>

                <div className="vault-preview-footer">
                  <div className="vault-preview-badges">
                    <span className="vault-preview-category">
                      {getCategoryIcon(activeCert.vaultGroup)}
                      <span>{activeCert.category}</span>
                    </span>
                    <span className="vault-preview-counter">
                      {String(activePosition).padStart(2, '0')} / {String(filteredCerts.length).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="vault-preview-title">{activeCert.title}</h3>

                  <div className="vault-preview-meta">
                    <span className="vault-meta-chip">
                      <Building2 size={13} />
                      <span>{activeCert.issuer}</span>
                    </span>
                    {activeCert.date && (
                      <span className="vault-meta-chip vault-meta-date">
                        <Calendar size={13} />
                        <span>{activeCert.date}</span>
                      </span>
                    )}
                  </div>

                  <p className="vault-preview-desc">{activeCert.details}</p>

                  <div className="vault-preview-actions">
                    <button
                      type="button"
                      className="vault-expand-btn"
                      onClick={() =>
                        openModal(
                          activeCert.title,
                          `${activeCert.issuer} — ${activeCert.details}`,
                          activeCert.image
                        )
                      }
                    >
                      <Maximize2 size={14} />
                      <span>Expand Fullscreen</span>
                      <ArrowUpRight size={15} />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
