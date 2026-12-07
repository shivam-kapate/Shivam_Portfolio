import React from 'react';
import { StaggerContainer, StaggerItem } from './SectionWrapper';

// Systems Section Component
export const Systems: React.FC = () => {
  const signalGridStates = [
    [true, true, false, true, false, true], // Shakti active signals
  ];

  return (
    <section className="section-container" id="systems">
      <div className="section-header">
        <small>Deep Data Modules</small>
        <h2>Hardware, code, and project widgets</h2>
      </div>

      <StaggerContainer className="systems-grid">
        <StaggerItem>
          <article className="glass-panel system-widget">
            <span className="widget-tag">Project 01</span>
            <h3>Trinetra</h3>
            <p>AI-powered emergency response drone for surveillance, police support, and search & rescue.</p>
            <div className="mini-chart" aria-hidden="true">
              <span style={{ height: '72%' }} />
              <span style={{ height: '48%' }} />
              <span style={{ height: '88%' }} />
              <span style={{ height: '64%' }} />
              <span style={{ height: '80%' }} />
              <span style={{ height: '55%' }} />
            </div>
          </article>
        </StaggerItem>

        <StaggerItem>
          <article className="glass-panel system-widget">
            <span className="widget-tag">Project 02</span>
            <h3>Qless</h3>
            <p>Retail checkout automation designed to reduce queues and speed up billing workflows via IoT integrations.</p>
            <div className="node-map" aria-hidden="true">
              <i style={{ left: '5%' }} />
              <i style={{ left: '35%' }} />
              <i style={{ left: '65%' }} />
              <i style={{ left: '95%' }} />
            </div>
          </article>
        </StaggerItem>

        <StaggerItem>
          <article className="glass-panel system-widget">
            <span className="widget-tag">Project 03</span>
            <h3>Shakti</h3>
            <p>Safety navigation platform featuring encrypted path routing and alert-first emergency system alerts.</p>
            <div className="signal-grid" aria-hidden="true">
              {signalGridStates[0].map((active, idx) => (
                <span key={idx} className={active ? 'active' : ''} />
              ))}
            </div>
          </article>
        </StaggerItem>
      </StaggerContainer>
    </section>
  );
};

// Skills Section Component
const skillList = [
  { name: 'AI/ML', category: 'ai' },
  { name: 'Data Science', category: 'ai' },
  { name: 'Python', category: 'code' },
  { name: 'FastAPI', category: 'code' },
  { name: 'React', category: 'code' },
  { name: 'JavaScript', category: 'code' },
  { name: 'TypeScript', category: 'code' },
  { name: 'Cloud Computing', category: 'cloud' },
  { name: 'DevOps', category: 'cloud' },
  { name: 'Cybersecurity', category: 'security' },
  { name: 'Drone Automation', category: 'hardware' },
  { name: 'IoT / Embedded Systems', category: 'hardware' },
  { name: 'Power BI', category: 'data' },
  { name: 'Data Analytics', category: 'data' }
];

export const Skills: React.FC = () => {
  return (
    <section className="section-container" id="skills">
      <div className="section-header">
        <small>Tech Systems</small>
        <h2>Hardware matrix skill capsules</h2>
      </div>

      <StaggerContainer className="skills-container">
        {skillList.map((skill) => (
          <StaggerItem key={skill.name}>
            <button className="skill-pill">
              <span className="skill-dot" />
              <span>{skill.name}</span>
            </button>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
};
