import React, { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const simplexNoiseGLSL = `
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0/6.0, 1.0/3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = mod289(i);
  vec4 p = permute(permute(permute(
             i.z + vec4(0.0, i1.z, i2.z, 1.0))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0))
           + i.x + vec4(0.0, i1.x, i2.x, 1.0));

  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);

  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}
`;

const vertexShader = `
uniform float uTime;
uniform vec2 uMouse;
varying vec3 vPosition;
varying float vNoise;

${simplexNoiseGLSL}

void main() {
  vPosition = position;
  
  // Create dynamic organic wave noise over time
  vec3 noisePos = position * 1.6 + vec3(0.0, 0.0, uTime * 0.4);
  float noiseVal = snoise(noisePos);
  vNoise = noiseVal;

  // Warp geometry: Displace along normal
  vec3 displacedPosition = position + normalize(position) * noiseVal * 0.25;

  // Morph based on mouse hover position
  float distToMouse = distance(position.xy, uMouse * 1.6);
  displacedPosition += normalize(position) * (sin(distToMouse - uTime * 2.8) * 0.08) * length(uMouse);

  vec4 modelPosition = modelMatrix * vec4(displacedPosition, 1.0);
  vec4 viewPosition = viewMatrix * modelPosition;
  vec4 projectedPosition = projectionMatrix * viewPosition;

  gl_Position = projectedPosition;

  // Sizes scale with perspective depth
  gl_PointSize = (12.0 / -viewPosition.z) * (1.0 + 0.4 * noiseVal);
}
`;

const fragmentShader = `
varying vec3 vPosition;
varying float vNoise;
uniform vec3 uColorCyan;
uniform vec3 uColorIndigo;

void main() {
  // Circular point styling
  vec2 circCoord = gl_PointCoord - vec2(0.5);
  if (dot(circCoord, circCoord) > 0.25) {
    discard;
  }

  // Interpolate accent colors based on GPU noise values
  vec3 color = mix(uColorCyan, uColorIndigo, vNoise * 0.5 + 0.5);

  // Soft glowing edge
  float alpha = 1.0 - (length(circCoord) * 2.0);
  alpha = pow(alpha, 1.6) * 0.9;

  gl_FragColor = vec4(color, alpha);
}
`;

interface HologramProps {
  theme: 'light' | 'dark';
}

const HologramSphere: React.FC<HologramProps> = ({ theme }) => {
  const shaderRef = useRef<THREE.ShaderMaterial>(null);
  const groupRef = useRef<THREE.Group>(null);

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uColorCyan: { value: new THREE.Color('#06B6D4') }, // Electric Cyan
    uColorIndigo: { value: new THREE.Color('#6366F1') } // Digital Indigo
  }), []);

  useEffect(() => {
    if (!shaderRef.current) return;
    if (theme === 'dark') {
      shaderRef.current.uniforms.uColorCyan.value.set('#22D3EE');
      shaderRef.current.uniforms.uColorIndigo.value.set('#10B981');
    } else {
      shaderRef.current.uniforms.uColorCyan.value.set('#06B6D4');
      shaderRef.current.uniforms.uColorIndigo.value.set('#6366F1');
    }
  }, [theme]);

  const targetMouse = useRef({ x: 0, y: 0 });
  const currentMouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      // Scale mouse to range [-1, 1] relative to viewport center
      targetMouse.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      targetMouse.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame((state) => {
    const { clock } = state;
    const time = clock.getElapsedTime();

    // Lerp coordinates for smooth animation
    currentMouse.current.x += (targetMouse.current.x - currentMouse.current.x) * 0.05;
    currentMouse.current.y += (targetMouse.current.y - currentMouse.current.y) * 0.05;

    if (shaderRef.current) {
      shaderRef.current.uniforms.uTime.value = time;
      shaderRef.current.uniforms.uMouse.value.set(currentMouse.current.x, currentMouse.current.y);
    }

    if (groupRef.current) {
      // Rotation based on cursor
      groupRef.current.rotation.y = time * 0.15;
      groupRef.current.rotation.x = currentMouse.current.y * 0.4;
      groupRef.current.rotation.z = currentMouse.current.x * 0.4;
    }
  });

  return (
    <group ref={groupRef}>
      <points>
        <sphereGeometry args={[1.55, 96, 96]} />
        <shaderMaterial
          ref={shaderRef}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          transparent={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      {/* Outer subtle decorative wireframe mesh */}
      <mesh>
        <icosahedronGeometry args={[1.8, 2]} />
        <meshBasicMaterial
          color={theme === 'dark' ? '#10B981' : '#6366F1'}
          wireframe={true}
          transparent={true}
          opacity={theme === 'dark' ? 0.13 : 0.07}
        />
      </mesh>
    </group>
  );
};

export const HologramCanvas: React.FC<{ theme?: 'light' | 'dark' }> = ({ theme = 'light' }) => {
  return (
    <div className="hologram-canvas-wrapper">
      <Canvas camera={{ position: [0, 0, 5.2], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={0.5} />
        <HologramSphere theme={theme} />
      </Canvas>
    </div>
  );
};
