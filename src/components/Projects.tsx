import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Clock,
  Code2,
  Cpu,
  ExternalLink,
  Layers,
  Plane,
  Smartphone,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import {
  AWARDS_GLANCE,
  PROJECTS_LIST,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projectsData';
import {
  QLess3DPhoneMockup,
  ShaktiSafetyWaveformMockup,
  TiltSpotlightCard,
  TrinetraTacticalHUDMockup,
} from './ProjectMockups';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Flagship & Full-Stack',
  'AI Agents & ML',
  'Vision & Drones',
  'Hardware & IoT',
];

function getCategoryIcon(category: Exclude<ProjectCategory, 'All'>) {
  switch (category) {
    case 'Flagship & Full-Stack':
      return <Smartphone size={14} />;
    case 'AI Agents & ML':
      return <Cpu size={14} />;
    case 'Vision & Drones':
      return <Plane size={14} />;
    case 'Hardware & IoT':
      return <Layers size={14} />;
  }
}

export const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [showAllAwards, setShowAllAwards] = useState(false);

  const flagshipTriggerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: flagshipTriggerRef,
    offset: ['start end', 'end start'],
  });
  const phoneParallaxY = useTransform(scrollYProgress, [0, 1], [18, -18]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS_LIST;
    return PROJECTS_LIST.filter((proj) => proj.category === selectedCategory);
  }, [selectedCategory]);

  // Close case-study modal on Escape and manage body scroll lock
  useEffect(() => {
    if (!activeProject) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeProject]);

  const showFlagshipLayout = selectedCategory === 'All' && filteredProjects.length >= 3;
  const flagshipProject = showFlagshipLayout ? filteredProjects[0] : null;
  const secondaryPair = showFlagshipLayout ? filteredProjects.slice(1, 3) : [];
  const gridProjects = showFlagshipLayout ? filteredProjects.slice(3) : filteredProjects;

  return (
    <section className="section-container projects-section" id="projects">
      {/* Header */}
      <div className="projects-header">
        <div className="projects-eyebrow">
          <Sparkles size={13} />
          <span>FEATURED WORK // SELECTED PROJECTS</span>
        </div>
        <h2 className="projects-heading">Projects.</h2>
        <p className="projects-subheading">
          Full-stack mobile apps, multi-agent AI platforms, computer vision drones, and edge robotics.
        </p>
      </div>

      {/* Sleek Awards at a Glance Strip */}
      <div className="projects-awards-strip">
        <div className="awards-strip-top">
          <div className="awards-strip-label">
            <Trophy size={15} />
            <span>Awards at a Glance</span>
          </div>
          <div className="awards-podium-pills">
            <span className="award-podium-chip podium-gold">
              <strong>1st Place</strong> &bull; Q-Less (MGM College, 100+ teams, ₹10,000)
            </span>
            <span className="award-podium-chip podium-emerald">
              <strong>1st Place</strong> &bull; Shakti (AGTechathon Nagpur, 120+ teams, ₹15,000)
            </span>
            <span className="award-podium-chip podium-silver">
              <strong>2nd Place</strong> &bull; Trinetra (TGPCET + DIPEX 2026, 60+ teams, ₹5,000)
            </span>
          </div>
          <button
            type="button"
            className="awards-toggle-btn"
            onClick={() => setShowAllAwards((prev) => !prev)}
            aria-expanded={showAllAwards}
          >
            {showAllAwards ? 'Hide Full Table' : 'All 8 Recognitions'}
          </button>
        </div>

        <AnimatePresence initial={false}>
          {showAllAwards && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="awards-table-wrap"
            >
              <table className="awards-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Project</th>
                    <th>Result</th>
                    <th>Event</th>
                    <th>Teams</th>
                    <th>Prize</th>
                  </tr>
                </thead>
                <tbody>
                  {AWARDS_GLANCE.map((row) => (
                    <tr key={row.rank}>
                      <td>{row.rank}</td>
                      <td><strong>{row.project}</strong></td>
                      <td>{row.result}</td>
                      <td>{row.event}</td>
                      <td>{row.teams}</td>
                      <td>{row.prize}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Animated Category Filter Pills (shared layoutId) */}
      <div className="projects-filter-row" role="tablist" aria-label="Filter projects by category">
        {CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          const label = category === 'All' ? `All (${PROJECTS_LIST.length})` : category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(category)}
              className={`projects-filter-pill ${isActive ? 'active' : ''}`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeFilterPill"
                  className="projects-filter-pill-bg"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <span className="projects-filter-pill-text">{label}</span>
            </button>
          );
        })}
      </div>

      {/* Flagship Hero Bento Card (01 Q-Less) with Scroll Parallax 3D Phone */}
      {flagshipProject && (
        <div ref={flagshipTriggerRef} className="flagship-scroll-anchor">
          <TiltSpotlightCard className="project-flagship-card">
            <div className="flagship-info">
              <div className="project-index-row">
                <span className="project-index-num">
                  <span className="project-status-dot" aria-hidden="true" />
                  {flagshipProject.index} / {flagshipProject.name.toUpperCase()}
                </span>
                <span className="project-duration-pill">{flagshipProject.duration}</span>
              </div>

              <h3 className="flagship-title">
                {flagshipProject.name}: {flagshipProject.title}
              </h3>
              <p className="flagship-tagline">{flagshipProject.tagline}</p>

              {flagshipProject.award && (
                <div className="project-award-badge metallic-gold">
                  <Trophy size={13} />
                  <span>{flagshipProject.award}</span>
                </div>
              )}

              <p className="flagship-overview">{flagshipProject.overview}</p>

              <div className="project-tech-pills">
                {flagshipProject.techStack.map((tech) => (
                  <span key={tech} className="project-tech-chip">{tech}</span>
                ))}
              </div>

              <div className="project-card-actions">
                <button
                  type="button"
                  className="project-primary-btn"
                  onClick={() => setActiveProject(flagshipProject)}
                >
                  <span>Explore Case Study</span>
                  <ArrowUpRight size={15} />
                </button>
                {flagshipProject.links?.github && (
                  <a
                    href={flagshipProject.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-secondary-btn"
                  >
                    <Code2 size={14} />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            </div>

            <div className="flagship-visual-col">
              <QLess3DPhoneMockup parallaxY={phoneParallaxY} />
            </div>
          </TiltSpotlightCard>
        </div>
      )}

      {/* 2-Column Highlight Bento Row (02 Shakti & 03 Trinetra) */}
      {secondaryPair.length > 0 && (
        <div className="projects-highlight-grid">
          {secondaryPair.map((proj, idx) => (
            <TiltSpotlightCard
              key={proj.id}
              className="project-highlight-card"
              onClick={() => setActiveProject(proj)}
              delay={idx * 0.06}
            >
              <div className="highlight-card-content">
                <div className="project-index-row">
                  <span className="project-index-num">
                    <span className="project-status-dot" aria-hidden="true" />
                    {proj.index} — {proj.name.toUpperCase()}
                  </span>
                  <span className="project-duration-pill">{proj.duration}</span>
                </div>

                {proj.award && (
                  <div className="project-award-badge compact metallic-emerald">
                    <Trophy size={12} />
                    <span>{proj.award}</span>
                  </div>
                )}

                <h3 className="highlight-title">{proj.title}</h3>
                <p className="highlight-desc">{proj.shortText}</p>

                <div className="project-tech-pills">
                  {proj.techStack.map((tech) => (
                    <span key={tech} className="project-tech-chip">{tech}</span>
                  ))}
                </div>

                <div className="project-card-actions">
                  <button
                    type="button"
                    className="project-link-cta"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveProject(proj);
                    }}
                  >
                    <span>View Case Study</span>
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </div>

              <div className="highlight-visual-wrap">
                {proj.visualType === 'shakti-safety' ? (
                  <ShaktiSafetyWaveformMockup />
                ) : (
                  <TrinetraTacticalHUDMockup />
                )}
              </div>
            </TiltSpotlightCard>
          ))}
        </div>
      )}

      {/* Remaining Projects Grid (04–14 or Filtered View) with smooth layout transitions */}
      <motion.div layout className="projects-catalog-grid">
        <AnimatePresence mode="popLayout">
          {gridProjects.map((proj, idx) => (
            <motion.div
              key={proj.id}
              layout
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.15, delay: 0 } }}
              transition={{ duration: 0.25, delay: Math.min(idx * 0.025, 0.14), ease: [0.22, 1, 0.36, 1] }}
              className="catalog-motion-wrap"
            >
              <TiltSpotlightCard
                className="project-catalog-card"
                onClick={() => setActiveProject(proj)}
              >
                <div className="catalog-card-top">
                  <div className="project-index-row">
                    <span className="project-index-num">
                      <span
                        className={`project-status-dot ${proj.award ? 'is-award' : ''}`}
                        aria-hidden="true"
                      />
                      {proj.index} — {proj.category}
                    </span>
                    <span className="project-duration-pill">{proj.duration}</span>
                  </div>

                  <div className="catalog-title-row">
                    <span className="catalog-cat-icon" aria-hidden="true">
                      {getCategoryIcon(proj.category)}
                    </span>
                    <h3 className="catalog-title">{proj.name}</h3>
                  </div>
                  <p className="catalog-subtitle">{proj.title}</p>

                  {proj.award && (
                    <div className="project-award-badge compact">
                      <Award size={12} />
                      <span>{proj.award}</span>
                    </div>
                  )}

                  <p className="catalog-desc">{proj.shortText}</p>
                </div>

                <div className="catalog-card-bottom">
                  <div className="project-tech-pills">
                    {proj.techStack.slice(0, 4).map((tech) => (
                      <span key={tech} className="project-tech-chip">{tech}</span>
                    ))}
                  </div>

                  <div className="catalog-footer-row">
                    <span className="project-link-cta">
                      <span>Details</span>
                      <ArrowUpRight size={14} />
                    </span>
                    <div className="catalog-external-links" onClick={(e) => e.stopPropagation()}>
                      {proj.links?.github && (
                        <a
                          href={proj.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="catalog-mini-link"
                          aria-label={`${proj.name} GitHub repository`}
                        >
                          <Code2 size={14} />
                          <span>Repo</span>
                        </a>
                      )}
                      {proj.links?.live && (
                        <a
                          href={proj.links.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="catalog-mini-link"
                          aria-label={`${proj.name} live site`}
                        >
                          <ExternalLink size={14} />
                          <span>Live</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </TiltSpotlightCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Interactive Case Study Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            className="project-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              className="project-modal-card"
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.95, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="project-modal-close"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
              >
                <X size={18} />
              </button>

              <div className="project-modal-header">
                <div className="project-index-row">
                  <span className="project-index-num">
                    {activeProject.index} // {activeProject.category.toUpperCase()}
                  </span>
                  <span className="project-duration-pill">
                    <Clock size={12} />
                    <span>{activeProject.duration}</span>
                  </span>
                </div>

                <h2 id="project-modal-title" className="project-modal-title">
                  {activeProject.name}: {activeProject.title}
                </h2>
                <p className="project-modal-tagline">{activeProject.tagline}</p>
                <p className="project-modal-type">{activeProject.type}</p>

                {activeProject.award && (
                  <div className="project-award-badge metallic-gold">
                    <Trophy size={14} />
                    <span>{activeProject.award}</span>
                  </div>
                )}
              </div>

              <div className="project-modal-body">
                {activeProject.image && (
                  <div className="project-modal-photo-wrap">
                    <img
                      src={activeProject.image}
                      alt={`${activeProject.name} prototype`}
                      className="project-modal-photo"
                    />
                  </div>
                )}

                <div className="project-modal-block">
                  <h4>Overview</h4>
                  <p>{activeProject.overview}</p>
                </div>

                {(activeProject.problem || activeProject.solution) && (
                  <div className="project-modal-two-col">
                    {activeProject.problem && (
                      <div className="project-modal-subcard">
                        <h5>The Problem</h5>
                        <p>{activeProject.problem}</p>
                      </div>
                    )}
                    {activeProject.solution && (
                      <div className="project-modal-subcard">
                        <h5>The Solution</h5>
                        <p>{activeProject.solution}</p>
                      </div>
                    )}
                  </div>
                )}

                {activeProject.architecture && (
                  <div className="project-modal-block">
                    <h4>Architecture &amp; Flow</h4>
                    <div className="project-arch-flow">
                      {activeProject.architecture.map((step, idx) => (
                        <React.Fragment key={step}>
                          <span className="arch-node">{step}</span>
                          {idx < activeProject.architecture!.length - 1 && (
                            <span className="arch-arrow" aria-hidden="true">&rarr;</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                )}

                <div className="project-modal-two-col">
                  <div className="project-modal-block">
                    <h4>Key Features</h4>
                    <ul className="project-detail-list">
                      {activeProject.keyFeatures.map((feat) => (
                        <li key={feat}>
                          <CheckCircle2 size={14} />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="project-modal-block">
                    <h4>What I Built</h4>
                    <ul className="project-detail-list">
                      {activeProject.whatIBuilt.map((built) => (
                        <li key={built}>
                          <CheckCircle2 size={14} />
                          <span>{built}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="project-modal-block">
                  <h4>Tech Stack</h4>
                  <div className="project-tech-pills">
                    {activeProject.techStack.map((tech) => (
                      <span key={tech} className="project-tech-chip">{tech}</span>
                    ))}
                  </div>
                </div>

                {(activeProject.links?.github || activeProject.links?.live) && (
                  <div className="project-modal-links">
                    {activeProject.links.github && (
                      <a
                        href={activeProject.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-primary-btn"
                      >
                        <Code2 size={15} />
                        <span>View on GitHub</span>
                        <ArrowUpRight size={15} />
                      </a>
                    )}
                    {activeProject.links.live && (
                      <a
                        href={activeProject.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-secondary-btn"
                      >
                        <ExternalLink size={15} />
                        <span>Visit Live Site</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
