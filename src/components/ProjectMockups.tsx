import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  type MotionValue,
} from 'framer-motion';

interface TiltSpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  delay?: number;
}

/**
 * GPU-accelerated 3D spring tilt (±4deg) + cursor-tracking radial spotlight card.
 * Avoids backdrop-filter blur on moving surfaces for 60fps performance.
 */
export const TiltSpotlightCard: React.FC<TiltSpotlightCardProps> = ({
  children,
  className = '',
  onClick,
  delay = 0,
}) => {
  const cardRef = useRef<HTMLElement>(null);
  const [hovered, setHovered] = useState(false);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const mouseX = useMotionValue(-320);
  const mouseY = useMotionValue(-320);

  const rotateX = useSpring(rawRotateX, { stiffness: 240, damping: 24, mass: 0.5 });
  const rotateY = useSpring(rawRotateY, { stiffness: 240, damping: 24, mass: 0.5 });
  const spotX = useSpring(mouseX, { stiffness: 260, damping: 28 });
  const spotY = useSpring(mouseY, { stiffness: 260, damping: 28 });

  const spotlightBg = useMotionTemplate`radial-gradient(420px circle at ${spotX}px ${spotY}px, rgba(16, 185, 129, 0.12), rgba(6, 182, 212, 0.08) 42%, transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Normalize to [-0.5, 0.5] and cap tilt at ±4deg
    const normX = x / rect.width - 0.5;
    const normY = y / rect.height - 0.5;
    rawRotateY.set(normX * 8);
    rawRotateX.set(-normY * 8);

    mouseX.set(x);
    mouseY.set(y);
    if (!hovered) setHovered(true);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    setHovered(false);
  };

  return (
    <motion.article
      ref={cardRef}
      className={`tilt-spotlight-card ${className}`.trim()}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1100,
        transformStyle: 'preserve-3d',
      }}
    >
      <motion.div
        className="card-cursor-spotlight"
        aria-hidden="true"
        style={{
          background: spotlightBg,
          opacity: hovered ? 1 : 0,
        }}
      />
      {children}
    </motion.article>
  );
};

/**
 * 01 / Q-Less: Realistic dark-titanium 3D smartphone with scroll parallax,
 * dynamic island, glass sheen, pulsing QR scanner laser, and orbiting pills.
 */
export const QLess3DPhoneMockup: React.FC<{ parallaxY: MotionValue<number> }> = ({
  parallaxY,
}) => {
  return (
    <motion.div
      className="qless-3d-stage"
      style={{ y: parallaxY }}
      aria-hidden="true"
    >
      <div className="qless-ambient-aura" />

      {/* Floating 3D micro-pills at staggered translateZ depths */}
      <div className="qless-float-pill qless-pill-fastapi">
        <span className="qless-pill-dot" />
        <span>FastAPI Sync &bull; Live</span>
      </div>
      <div className="qless-float-pill qless-pill-firestore">
        <span className="qless-pill-dot cyan" />
        <span>Firestore Connected</span>
      </div>
      <div className="qless-float-pill qless-pill-total">
        <span>₹740 Running Total</span>
      </div>

      {/* Dark-Titanium 3D Phone Frame */}
      <div className="qless-titanium-phone">
        <div className="qless-glass-sheen" />
        <div className="qless-dynamic-island">
          <span className="qless-island-cam" />
        </div>

        <div className="qless-screen-header">
          <div>
            <span className="qless-brand">Q-Less</span>
            <span className="qless-sub">Scan &amp; Go Cart</span>
          </div>
          <span className="qless-live-chip">LIVE</span>
        </div>

        <div className="qless-cart-list">
          <div className="qless-item-row">
            <span>Organic Oats 1kg</span>
            <strong>₹240</strong>
          </div>
          <div className="qless-item-row">
            <span>Cold Brew Pack</span>
            <strong>₹180</strong>
          </div>
          <div className="qless-item-row">
            <span>Fresh Almonds</span>
            <strong>₹320</strong>
          </div>
        </div>

        <div className="qless-subtotal-bar">
          <span>Digital Budget</span>
          <strong>₹740</strong>
        </div>

        <div className="qless-qr-scanner-box">
          <div className="qless-qr-matrix">
            <span /><span /><span />
            <span /><span /><span />
            <span /><span /><span />
          </div>
          <div className="qless-qr-copy">
            <strong>Exit Pass Ready</strong>
            <span>Server-Verified Checkout</span>
          </div>
          <div className="qless-scan-laser" />
        </div>
      </div>
    </motion.div>
  );
};

/**
 * 02 / Shakti AI: Animated SVG live distress waveform + SOS radar pulse rings.
 */
export const ShaktiSafetyWaveformMockup: React.FC = () => {
  return (
    <div className="hud-card shakti-hud" aria-hidden="true">
      <div className="hud-header-bar">
        <span className="hud-label">SHAKTI // SAFETY ENGINE</span>
        <span className="hud-badge-red">SOS ACTIVE</span>
      </div>

      <div className="shakti-radar-stage">
        <div className="shakti-sos-cluster">
          <span className="sos-pulse-ring ring-1" />
          <span className="sos-pulse-ring ring-2" />
          <span className="sos-core-btn">SOS</span>
        </div>

        <svg
          className="shakti-waveform-svg"
          viewBox="0 0 180 56"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="shaktiWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="55%" stopColor="#06B6D4" />
              <stop offset="100%" stopColor="#34D399" />
            </linearGradient>
          </defs>
          <motion.path
            d="M 2 28 Q 16 10, 28 28 T 54 28 T 80 28 Q 92 4, 104 28 T 130 28 T 156 28 T 178 28"
            stroke="url(#shaktiWaveGrad)"
            strokeWidth="2.4"
            strokeLinecap="round"
            initial={{ pathLength: 0.75, opacity: 0.75 }}
            animate={{
              d: [
                'M 2 28 Q 16 10, 28 28 T 54 28 T 80 28 Q 92 4, 104 28 T 130 28 T 156 28 T 178 28',
                'M 2 28 Q 16 44, 28 28 T 54 28 T 80 28 Q 92 50, 104 28 T 130 28 T 156 28 T 178 28',
                'M 2 28 Q 16 10, 28 28 T 54 28 T 80 28 Q 92 4, 104 28 T 130 28 T 156 28 T 178 28',
              ],
            }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d="M 2 28 Q 18 38, 34 28 T 66 28 T 98 28 T 130 28 T 162 28 T 178 28"
            stroke="rgba(6, 182, 212, 0.42)"
            strokeWidth="1.5"
            strokeLinecap="round"
            animate={{
              d: [
                'M 2 28 Q 18 38, 34 28 T 66 28 T 98 28 T 130 28 T 162 28 T 178 28',
                'M 2 28 Q 18 16, 34 28 T 66 28 T 98 28 T 130 28 T 162 28 T 178 28',
                'M 2 28 Q 18 38, 34 28 T 66 28 T 98 28 T 130 28 T 162 28 T 178 28',
              ],
            }}
            transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>
      </div>

      <div className="hud-bottom-telemetry">
        <span>AI Distress Recognition</span>
        <span>Live GPS Dispatch</span>
      </div>
    </div>
  );
};

/**
 * 03 / Trinetra: Real DIPEX 2026 drone prototype photo inside an animated
 * tactical aerial HUD overlay with moving target-tracking brackets & scanline.
 */
export const TrinetraTacticalHUDMockup: React.FC = () => {
  return (
    <div className="hud-card trinetra-hud" aria-hidden="true">
      <div className="hud-header-bar">
        <span className="hud-label">TRINETRA // DIPEX STALL 233</span>
        <span className="hud-badge-cyan">OPENCV LIVE</span>
      </div>

      <div className="trinetra-viewport">
        <img
          src="/images/trinetra-dipex.jpg"
          alt="Trinetra drone prototype at DIPEX 2026"
          className="trinetra-proto-photo"
          loading="lazy"
        />
        <div className="trinetra-hud-tint" />
        <div className="trinetra-scanline" />

        {/* Animated target-tracking brackets */}
        <motion.div
          className="trinetra-target-box box-primary"
          animate={{ x: [0, 5, -3, 0], y: [0, -3, 2, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="target-tag">DRONE_UNIT // ACTIVE</span>
        </motion.div>

        <div className="trinetra-crosshair" />
      </div>

      <div className="hud-bottom-telemetry">
        <span>Python + OpenCV</span>
        <span>IoT Telemetry</span>
      </div>
    </div>
  );
};
