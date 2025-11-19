
import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Sparkles, Torus, Icosahedron } from '@react-three/drei';
import * as THREE from 'three';
import { useApp } from '../../contexts/AppContext';

// Fix for missing JSX.IntrinsicElements types
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      group: any;
      mesh: any;
      meshStandardMaterial: any;
      meshBasicMaterial: any;
      fog: any;
      ambientLight: any;
      spotLight: any;
      pointLight: any;
    }
  }
}

declare global {
  namespace JSX {
    interface IntrinsicElements {
      group: any;
      mesh: any;
      meshStandardMaterial: any;
      meshBasicMaterial: any;
      fog: any;
      ambientLight: any;
      spotLight: any;
      pointLight: any;
    }
  }
}

// --- LIGHTWEIGHT TECH NUCLEUS ---
const RotatingCore = ({ theme, stopAnimations }: { theme: 'dark' | 'light', stopAnimations: boolean }) => {
  const outerRef = useRef<THREE.Mesh>(null!);
  const innerRef = useRef<THREE.Mesh>(null!);
  const ring1Ref = useRef<THREE.Mesh>(null!);
  const ring2Ref = useRef<THREE.Mesh>(null!);

  const goldColor = '#f3bc3c';
  const darkColor = '#102b5e';
  const lightColor = '#ffffff';
  const accentColor = '#3b82f6';

  useFrame((state) => {
    // If animations are stopped, return early or set static position
    if (stopAnimations) return;

    const t = state.clock.getElapsedTime();
    
    // Smooth rotations
    if (outerRef.current) {
      outerRef.current.rotation.y = t * 0.15;
      outerRef.current.rotation.z = t * 0.05;
    }
    if (innerRef.current) {
      innerRef.current.rotation.x = -t * 0.2;
      innerRef.current.rotation.y = t * 0.2;
      // Gentle breathing effect
      const scale = 1 + Math.sin(t * 1.5) * 0.03;
      innerRef.current.scale.set(scale, scale, scale);
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = Math.PI / 2 + Math.sin(t * 0.2) * 0.2;
      ring1Ref.current.rotation.y = t * 0.1;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = Math.sin(t * 0.3) * 0.2;
      ring2Ref.current.rotation.z = t * 0.15;
    }
  });

  return (
    <group>
      {/* Outer Wireframe Structure - The Network */}
      <Icosahedron ref={outerRef} args={[2.2, 1]}>
        <meshStandardMaterial 
          color={goldColor} 
          wireframe 
          transparent 
          opacity={0.3} 
          roughness={0}
          metalness={1}
        />
      </Icosahedron>

      {/* Inner Solid Core - The Essence */}
      <Icosahedron ref={innerRef} args={[1.6, 0]}>
        <meshStandardMaterial 
          color={theme === 'dark' ? darkColor : lightColor} 
          roughness={0.3}
          metalness={0.9}
          emissive={theme === 'dark' ? darkColor : goldColor}
          emissiveIntensity={0.3}
        />
      </Icosahedron>

      {/* Orbital Rings - The Dynamics */}
      <Torus ref={ring1Ref} args={[3.2, 0.015, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
        <meshBasicMaterial color={goldColor} transparent opacity={0.4} />
      </Torus>
      
      <Torus ref={ring2Ref} args={[3.8, 0.015, 16, 100]} rotation={[0, 0, Math.PI / 8]}>
        <meshBasicMaterial color={theme === 'dark' ? accentColor : darkColor} transparent opacity={0.2} />
      </Torus>
    </group>
  );
};

export const HeroScene: React.FC = () => {
  const { theme, stopAnimations } = useApp();
  const bgParticlesColor = theme === 'dark' ? "#f3bc3c" : "#102b5e";

  return (
    <div className="absolute inset-0 w-full h-full z-0" aria-hidden="true">
      <Canvas 
        camera={{ position: [0, 0, 10], fov: 40 }} 
        dpr={[1, 2]} // Optimization: Limit pixel ratio on high-DPI screens
        gl={{ antialias: true, alpha: true }}
        frameloop={stopAnimations ? 'demand' : 'always'} // Reduce GPU load if stopped
      >
        {/* Fog blends the 3D elements into the background smoothly */}
        <fog attach="fog" args={[theme === 'dark' ? '#102b5e' : '#ffffff', 5, 30]} />

        {/* Dramatic Lighting */}
        <ambientLight intensity={0.5} />
        <spotLight 
            position={[10, 10, 10]} 
            angle={0.3} 
            penumbra={1} 
            intensity={2} 
            color={theme === 'dark' ? "#f3bc3c" : "#ffffff"} 
        />
        <pointLight position={[-10, -5, -5]} intensity={1} color="#3b82f6" />

        {/* Floating Animation Wrapper */}
        <Float speed={stopAnimations ? 0 : 1.5} rotationIntensity={stopAnimations ? 0 : 0.2} floatIntensity={stopAnimations ? 0 : 0.5}>
          <RotatingCore theme={theme} stopAnimations={stopAnimations} />
        </Float>

        {/* Ambient Data Particles - High performance instanced rendering */}
        {!stopAnimations && (
            <Sparkles 
            count={120} 
            scale={15} 
            size={2} 
            speed={0.4} 
            opacity={0.5} 
            color={bgParticlesColor} 
            />
        )}

        {/* Interactive Controls - Limited movement for stability */}
        <OrbitControls 
          enableZoom={false} 
          enablePan={false} 
          autoRotate={!stopAnimations} 
          autoRotateSpeed={0.5}
          maxPolarAngle={Math.PI / 1.5}
          minPolarAngle={Math.PI / 2.5}
        />
      </Canvas>
    </div>
  );
};
