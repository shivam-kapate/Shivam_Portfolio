import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  Award, 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  Pause, 
  Maximize2, 
  Layers, 
  Sparkles,
  Search,
  Sliders
} from 'lucide-react';

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  image: string;
  category: string;
  date?: string;
  details: string;
}

export const certificatesList: CertificateItem[] = [
  {
    id: 'dipex-2026',
    title: 'DIPEX-2026 State Level Working Model Competition',
    issuer: 'Srijan Trust & MIT Chhatrapati Sambhajinagar',
    image: '/Certificate/dipex.jpg',
    category: 'National / State Win',
    date: 'March 2026',
    details: 'Participated with Working Model TRINETRA: AI-Powered Intelligent Drone System for Indian Police and Emergency Services under the Mobility theme.'
  },
  {
    id: 'mgm-1st-prize',
    title: 'National Level Project Competition-2026 (1st Position)',
    issuer: "MGM's College of Computer Science & IT, Nanded",
    image: '/Certificate/mgm_1st.jpg',
    category: '1st Prize Winner',
    date: 'Jan 2026',
    details: 'Awarded 1st Position in Engineering & Techno Category for presenting "Qless: Instant Checkout In Your Pocket".'
  },
  {
    id: 'gcloud-genai-studio',
    title: 'Introduction to Generative AI Studio',
    issuer: 'Google Cloud & Simplilearn SkillUp',
    image: '/Certificate/google_cloud_genai.png',
    category: 'AI & Cloud',
    date: 'July 2025',
    details: 'Completed official online course on Google Cloud Generative AI Studio, foundation models, and prompt orchestration.'
  },
  {
    id: 'hackfusion-3',
    title: 'HACKFUSION 3 (Hackathon)',
    issuer: 'Google Developer Groups (GDG) On Campus & SWAG Dev Club',
    image: '/Certificate/hackfusion.jpg',
    category: 'Hackathon',
    date: 'March 2026',
    details: 'Awarded for outstanding innovation, technical skills, and teamwork in building the Smart IoT Irrigation Platform.'
  },
  {
    id: 'hackspectra-2025',
    title: 'HACKSPECTRA: Code Beyond Cosmos (24-Hour Hackathon)',
    issuer: "M.G.M's College of Engineering, Nanded",
    image: '/Certificate/hackspectra.jpg',
    category: 'Hackathon',
    date: 'April 2025',
    details: 'Completed intensive 24-hour hackathon coding sprint organized by CSE Department and Google Developer Groups.'
  },
  {
    id: 'hackspectra-2',
    title: 'HACKSPECTRA 2.0: Metaverse Code Beyond Reality',
    issuer: "M.G.M's College of Engineering, Nanded",
    image: '/Certificate/hackspectra2.0.jpg',
    category: 'Hackathon',
    date: 'April 2026',
    details: 'Active participation in 24-hour hackathon focusing on immersive metaverse, security, and hardware-software architectures.'
  },
  {
    id: 'mit-vishwanova-2026',
    title: 'VISHWANOVA 2026 - National Level Project Competition',
    issuer: 'Dr. Vishwanath Karad MIT World Peace University, Pune',
    image: '/Certificate/mit_vishwanova.jpg',
    category: 'National Competition',
    date: '2026',
    details: 'Member of Team Samay presenting innovative engineering solutions at MIT-WPU National Level Model Exhibition.'
  },
  {
    id: 'sih-hackathon',
    title: 'SIH Inter College Hackathon (Smart India Hackathon)',
    issuer: "Ministry of Education's Innovation Cell & AICTE",
    image: '/Certificate/sih.jpg',
    category: 'National Hackathon',
    date: 'Sept 2025',
    details: 'Certificate of Participation in Smart India Hackathon internal qualification with high jury commendation.'
  },
  {
    id: 'tata-cybersecurity-job-sim',
    title: 'Cybersecurity Analyst Job Simulation',
    issuer: 'Tata & Forage',
    image: '/Certificate/tata_cybersecurity.png',
    category: 'Cybersecurity',
    date: 'Jan 2025',
    details: 'Completed practical tasks in Identity and Access Management (IAM) fundamentals, IAM strategy assessment, and custom security integrations.'
  },
  {
    id: 'dreamwebies-python-intern',
    title: 'Python Developer Internship (45 Days Summer Program)',
    issuer: 'Dream Webies Pvt. Ltd',
    image: '/Certificate/dreamwebies_internship.jpg',
    category: 'Internship',
    date: 'July 2023',
    details: 'Completed 45 days professional software development internship with focus on Python backends and full-stack solutions.'
  },
  {
    id: 'nxtwave-genai-workshop',
    title: 'AI for Students: Build Your Own Generative AI Model',
    issuer: 'NxtWave',
    image: '/Certificate/nxtwave_workshop.jpg',
    category: 'AI Workshop',
    date: 'March 2025',
    details: 'Hands-on training by AI expert Abhinav Devaguptapu on designing, training, and building Generative AI applications.'
  },
  {
    id: 'hp-life-ai-beginners',
    title: 'AI for Beginners',
    issuer: 'HP LIFE | HP Foundation',
    image: '/Certificate/hp_life_ai.png',
    category: 'AI Foundations',
    date: 'April 2025',
    details: 'Completed foundational course on Artificial Intelligence concepts, data importance, business use cases, and ethical implications.'
  },
  {
    id: 'skill-ected-powerbi',
    title: 'Mastering Power BI Basics – Data Prep to Dynamic Dashboards',
    issuer: 'SkillEcted Campus Program',
    image: '/Certificate/skillilected_powerbi.jpg',
    category: 'Analytics',
    date: 'July 2025',
    details: 'Participated in intensive webinar covering data cleaning, modeling, and interactive business intelligence dashboard design.'
  },
  {
    id: 'internship-studio-cit',
    title: 'Common Internship Test (CIT)',
    issuer: 'Internship Studio',
    image: '/Certificate/internship_studio.jpg',
    category: 'Training & Test',
    date: 'Jan 2025',
    details: 'Recognized for dedication and performance in national Common Internship aptitude and programming assessment.'
  },
  {
    id: 'ms-linkedin-career-essentials',
    title: 'Career Essentials in Data Analysis by Microsoft and LinkedIn',
    issuer: 'Microsoft & LinkedIn Learning',
    image: '/Certificate/linkedin_microsoft_essentials.jpg',
    category: 'Professional Path',
    date: 'April 2025',
    details: 'Completed comprehensive 9-hour learning path covering professional data analysis, visual storytelling, and SQL fundamentals.'
  },
  {
    id: 'linkedin-data-analytics-1',
    title: 'Learning Data Analytics: 1 Foundations',
    issuer: 'LinkedIn Learning',
    image: '/Certificate/linkedin_data_foundations.jpg',
    category: 'Data Analytics',
    date: 'April 2025',
    details: 'Completed foundational coursework in data analysis lifecycles, statistical evaluation, and exploratory data analysis.'
  },
  {
    id: 'linkedin-career-skills-data',
    title: 'Introduction to Career Skills in Data Analytics',
    issuer: 'LinkedIn Learning',
    image: '/Certificate/linkedin_data_skills.jpg',
    category: 'Data Analytics',
    date: 'April 2025',
    details: 'Acquired key professional data workflows, analytical decision making, and tech career competencies.'
  },
  {
    id: 'linkedin-what-is-genai',
    title: 'What Is Generative AI?',
    issuer: 'LinkedIn Learning',
    image: '/Certificate/linkedin_genai_intro.jpg',
    category: 'Generative AI',
    date: 'May 2025',
    details: 'Comprehensive study of Generative AI tools, transformer architectures, and modern business AI integration.'
  },
  {
    id: 'linkedin-genai-search',
    title: 'Generative AI: The Evolution of Thoughtful Online Search',
    issuer: 'LinkedIn Learning',
    image: '/Certificate/linkedin_genai_search.jpg',
    category: 'Generative AI',
    date: 'May 2025',
    details: 'Explored next-generation neural search engines, retrieval-augmented generation (RAG), and generative query models.'
  }
];

const CATEGORIES = ['All', 'National Wins & Hackathons', 'AI & Cloud', 'Data & Analytics', 'Internships & Certs'];

interface Props {
  openModal: (title: string, text: string, image: string) => void;
}

export const Certificates: React.FC<Props> = ({ openModal }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false); // Default to manual control so user can freely scroll
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'3d' | 'grid'>('3d');
  
  // Real-time smooth drag gesture handling
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const startX = useRef(0);
  const wheelAccumulator = useRef(0);
  const lastWheelTime = useRef(0);

  const filteredCerts = useMemo(() => {
    return certificatesList.filter((cert) => {
      const matchesSearch = cert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            cert.issuer.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            cert.category.toLowerCase().includes(searchQuery.toLowerCase());
      if (!matchesSearch) return false;

      if (selectedCategory === 'All') return true;
      if (selectedCategory === 'National Wins & Hackathons') {
        return cert.category.includes('Win') || cert.category.includes('Winner') || cert.category.includes('Hackathon') || cert.category.includes('National');
      }
      if (selectedCategory === 'AI & Cloud') {
        return cert.category.includes('AI') || cert.category.includes('Cloud');
      }
      if (selectedCategory === 'Data & Analytics') {
        return cert.category.includes('Data') || cert.category.includes('Analytics');
      }
      if (selectedCategory === 'Internships & Certs') {
        return cert.category.includes('Internship') || cert.category.includes('Training') || cert.category.includes('Security') || cert.category.includes('Professional');
      }
      return true;
    });
  }, [selectedCategory, searchQuery]);

  const total = filteredCerts.length;

  // Keep active index within bounds
  useEffect(() => {
    if (activeIndex >= total) {
      setActiveIndex(0);
    }
  }, [total, activeIndex]);

  // Smooth Auto-Play if enabled
  useEffect(() => {
    if (!isAutoPlaying || viewMode !== '3d' || total <= 1) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4000);

    return () => clearInterval(timer);
  }, [isAutoPlaying, viewMode, total]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  // Mouse Wheel / Trackpad Scroll handler (Smooth manual scroll)
  const handleWheel = (e: React.WheelEvent) => {
    const now = Date.now();
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    wheelAccumulator.current += delta;

    if (Math.abs(wheelAccumulator.current) > 35 && now - lastWheelTime.current > 160) {
      if (wheelAccumulator.current > 0) {
        handleNext();
      } else {
        handlePrev();
      }
      wheelAccumulator.current = 0;
      lastWheelTime.current = now;
    }
  };

  // Continuous Pointer Drag Handlers
  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    startX.current = e.clientX;
    setDragOffset(0);
    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    const diff = e.clientX - startX.current;
    setDragOffset(diff);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging) return;
    setIsDragging(false);
    const diff = e.clientX - startX.current;
    setDragOffset(0);
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    if (diff > 45) {
      handlePrev();
    } else if (diff < -45) {
      handleNext();
    }
  };

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      handleNext();
    }
  };

  const currentCert = filteredCerts[activeIndex] || filteredCerts[0];

  return (
    <section className="section-container" id="certs" onKeyDown={handleKeyDown} tabIndex={0}>
      {/* Header & Controls */}
      <div className="certs-section-header">
        <div className="section-header certs-title-block">
          <div className="certs-tag-badge">
            <Award size={16} />
            <span>Verified Credentials</span>
          </div>
          <h2>3D Interactive Certificate Deck & Accreditations</h2>
          <p className="certs-section-desc">
            Scroll with your mouse wheel, drag horizontally, or use the interactive slider below to browse all 19 verified certificates.
          </p>
        </div>

        {/* Global Toolbar */}
        <div className="certs-control-bar">
          <button
            onClick={() => setIsAutoPlaying((prev) => !prev)}
            className={`certs-control-btn ${isAutoPlaying ? 'active' : ''}`}
            title={isAutoPlaying ? 'Pause Auto-Play' : 'Start Auto-Play'}
          >
            {isAutoPlaying ? <Pause size={15} /> : <Play size={15} />}
            <span>{isAutoPlaying ? 'Pause' : 'Auto-Play'}</span>
          </button>

          <button
            onClick={() => setViewMode(viewMode === '3d' ? 'grid' : '3d')}
            className="certs-control-btn"
          >
            <Layers size={15} />
            <span>{viewMode === '3d' ? 'Grid View' : '3D Spatial View'}</span>
          </button>

          <div className="certs-nav-arrows">
            <button 
              onClick={handlePrev} 
              className="certs-arrow-btn"
              aria-label="Previous Certificate"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={handleNext} 
              className="certs-arrow-btn"
              aria-label="Next Certificate"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Filter Tabs & Search */}
      <div className="certs-filter-row">
        <div className="certs-filter-tabs">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setActiveIndex(0);
              }}
              className={`certs-tab-pill ${selectedCategory === cat ? 'active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="certs-search-box">
          <Search size={15} className="certs-search-icon" />
          <input
            type="text"
            placeholder="Search credentials..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setActiveIndex(0);
            }}
            className="certs-search-input"
          />
        </div>
      </div>

      {viewMode === '3d' ? (
        /* 3D SPATIAL COVERFLOW STAGE */
        <div className="cert-3d-stage">
          {/* Active Detail Spotlight Banner */}
          {currentCert && (
            <div className="cert-active-spotlight glass-panel">
              <div className="cert-spotlight-left">
                <div className="cert-spotlight-meta-row">
                  <span className="cert-spotlight-badge">
                    <Sparkles size={13} />
                    {currentCert.category}
                  </span>
                  <span className="cert-spotlight-counter">
                    {activeIndex + 1} of {total}
                  </span>
                  {currentCert.date && (
                    <span className="cert-spotlight-date">
                      {currentCert.date}
                    </span>
                  )}
                </div>
                <h3 className="cert-spotlight-title">{currentCert.title}</h3>
                <p className="cert-spotlight-issuer">Issued by: <strong>{currentCert.issuer}</strong></p>
                <p className="cert-spotlight-desc">{currentCert.details}</p>
              </div>

              <div className="cert-spotlight-actions">
                <button
                  onClick={() => openModal(currentCert.title, `${currentCert.issuer} — ${currentCert.details}`, currentCert.image)}
                  className="cert-spotlight-expand-btn"
                >
                  <Maximize2 size={16} />
                  <span>Inspect Full Certificate</span>
                </button>
              </div>
            </div>
          )}

          {/* 3D Spatial Interactive Flow Deck with Wheel & Touch Support */}
          <div 
            className="cert-3d-flow-container"
            onWheel={handleWheel}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            <div className="cert-3d-cards-deck">
              {filteredCerts.map((cert, idx) => {
                // Calculate relative offset from active card
                let offset = idx - activeIndex;
                if (offset > total / 2) offset -= total;
                if (offset < -total / 2) offset += total;

                const isCenter = offset === 0;
                const isVisible = Math.abs(offset) <= 3;
                if (!isVisible) return null;

                // Real-time smooth drag response
                const dragShift = isDragging ? dragOffset * 0.65 : 0;
                const translateX = offset * 210 + dragShift;
                const translateZ = -Math.abs(offset) * 140;
                const rotateY = offset * -22 + (isDragging ? dragOffset * -0.05 : 0);
                const scale = isCenter ? 1.05 : Math.max(0.72, 1 - Math.abs(offset) * 0.12);
                const opacity = isCenter ? 1 : Math.max(0.35, 1 - Math.abs(offset) * 0.28);
                const zIndex = 20 - Math.abs(offset);

                return (
                  <div
                    key={cert.id}
                    onClick={() => {
                      if (isCenter) {
                        openModal(cert.title, `${cert.issuer} — ${cert.details}`, cert.image);
                      } else {
                        setActiveIndex(idx);
                      }
                    }}
                    className={`cert-3d-flow-card ${isCenter ? 'is-active' : ''} ${isDragging ? 'is-dragging' : ''}`}
                    style={{
                      transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                      opacity,
                      zIndex
                    }}
                  >
                    <div className="cert-card-media">
                      <img 
                        src={cert.image} 
                        alt={cert.title} 
                        className="cert-card-img"
                        loading={Math.abs(offset) <= 1 ? 'eager' : 'lazy'}
                        draggable={false}
                      />
                      <div className="cert-card-hover-lens">
                        <Maximize2 size={24} />
                        <span>{isCenter ? 'Click to Enlarge' : 'Bring to Front'}</span>
                      </div>
                    </div>

                    <div className="cert-card-footer">
                      <span className="cert-tag-pill">{cert.category}</span>
                      <h4 className="cert-card-title">{cert.title}</h4>
                      <p className="cert-card-issuer">{cert.issuer}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Glowing Floor Reflection */}
            <div className="cert-floor-glow" />
          </div>

          {/* Interactive Manual Scrubber Bar & Quick Dots */}
          <div className="cert-interactive-manual-bar glass-panel">
            <div className="cert-scrubber-row">
              <span className="cert-scrubber-hint">
                <Sliders size={14} />
                <span>Manual Scrub:</span>
              </span>
              <span className="cert-scrubber-label">1</span>
              <input 
                type="range" 
                min={0} 
                max={Math.max(0, total - 1)} 
                value={activeIndex} 
                onChange={(e) => setActiveIndex(Number(e.target.value))}
                className="cert-scrubber-slider"
                aria-label="Certificate Scrubber"
              />
              <span className="cert-scrubber-label">{total}</span>
            </div>

            {/* Thumbnail Dot Strip */}
            <div className="cert-thumbnail-strip">
              {filteredCerts.map((cert, idx) => (
                <button
                  key={cert.id}
                  onClick={() => setActiveIndex(idx)}
                  className={`cert-thumb-dot ${activeIndex === idx ? 'active' : ''}`}
                  title={cert.title}
                >
                  <span className="cert-thumb-dot-inner" />
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* EXPANSIVE HIGH-DENSITY GRID VIEW */
        <div className="certs-grid-view">
          {filteredCerts.map((cert) => (
            <article
              key={cert.id}
              className="glass-panel cert-grid-card"
              onClick={() => openModal(cert.title, `${cert.issuer} — ${cert.details}`, cert.image)}
            >
              <div className="cert-grid-img-wrap">
                <img src={cert.image} alt={cert.title} loading="lazy" />
                <div className="cert-grid-overlay">
                  <Maximize2 size={18} />
                  <span>Inspect</span>
                </div>
              </div>
              <div className="cert-grid-body">
                <span className="cert-tag-pill">{cert.category}</span>
                <h3>{cert.title}</h3>
                <p className="cert-grid-issuer">Issued by: <strong>{cert.issuer}</strong></p>
                <p className="cert-grid-desc">{cert.details}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
