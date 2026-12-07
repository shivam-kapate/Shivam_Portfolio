import React from 'react';
import { StaggerContainer, StaggerItem } from './SectionWrapper';

interface TimelineItem {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  text: string;
  image: string;
  spec: string;
}

const items: TimelineItem[] = [
  {
    id: 'dipex',
    title: 'National-Level Win',
    subtitle: 'Team Drone Automation',
    date: 'DIPEX 2026',
    text: 'Drone automation project recognized at national-level competition. Advanced custom chassis design and telemetry integrations.',
    image: '/images/drone_blueprint.png',
    spec: 'SYS-TELES: 915MHz | CHASSIS: CFR-300'
  },
  {
    id: 'hackfusion',
    title: 'Hackathon Victory',
    subtitle: 'Smart Irrigation',
    date: 'HACKFUSION 2025',
    text: 'Smart irrigation concept converted into a winning hackathon solution. Real-time soil moisture analysis and automatic flow control valves.',
    image: '/images/irrigation_schematic.png',
    spec: 'MCU: ESP32 | PROTOCOL: MQTT / WebSockets'
  },
  {
    id: 'mgm',
    title: 'Techno Event Victory',
    subtitle: 'Project Win & Presentation',
    date: 'MGM TECHNO',
    text: 'Awarded first prize for practical innovation and team execution. Integrated real-time control board layouts and dashboard analytics.',
    image: '/images/dashboard_ui.png',
    spec: 'FRAMEWORK: React-TS | FPS: 120 (GPU Accel)'
  },
  {
    id: 'cloud-ai',
    title: 'AI and Cloud Learning',
    subtitle: 'Cloud GenAI Certification',
    date: 'GOOGLE CLOUD',
    text: 'Built a strong foundation across GenAI, cloud data pipelines, and applied machine learning workflows.',
    image: '/images/neural_network.png',
    spec: 'STACK: Vertex AI | GCP | Python NLP'
  }
];

interface Props {
  openModal: (title: string, text: string, image: string) => void;
}

export const Timeline: React.FC<Props> = ({ openModal }) => {
  return (
    <section className="section-container" id="timeline">
      <div className="section-header">
        <small>Flow Timeline</small>
        <h2>Interlocking achievement nodes</h2>
      </div>

      {/* SVG Clip Path Definition for interlocking geometric capsules */}
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <clipPath id="geometric-capsule" clipPathUnits="objectBoundingBox">
            {/* Creates a beautiful capsule with smooth geometric corners */}
            <path d="M 0.15,0 C 0.05,0 0,0.1 0,0.25 L 0,0.75 C 0,0.9 0.05,1 0.15,1 L 0.85,1 C 0.95,1 1,0.9 1,0.75 L 1,0.25 C 1,0.1 0.95,0 0.85,0 Z" />
          </clipPath>
        </defs>
      </svg>

      <StaggerContainer className="timeline-grid">
        {items.map((item) => (
          <StaggerItem key={item.id} className="timeline-node-item">
            {/* Timeline line connection point */}
            <div className="timeline-node-point" />

            <div 
              className="glass-panel timeline-card"
              onClick={() => openModal(item.title, item.text, item.image)}
            >
              <div 
                className="timeline-img-wrapper"
                style={{ clipPath: 'url(#geometric-capsule)' }}
              >
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="timeline-img"
                />
                <div className="timeline-overlay">
                  <p style={{ fontWeight: 600, fontSize: '0.9rem' }}>TECHNICAL DETAILS</p>
                  <p style={{ marginTop: '4px', fontSize: '0.7rem' }}>{item.spec}</p>
                </div>
              </div>

              <div className="timeline-info">
                <span className="timeline-date">{item.date}</span>
                <h3>{item.title}</h3>
                <p style={{ fontWeight: 500, color: '#475569', fontSize: '0.9rem' }}>{item.subtitle}</p>
                <p style={{ fontSize: '0.85rem', color: '#64748B', marginTop: '0.25rem' }}>{item.text}</p>
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
};
