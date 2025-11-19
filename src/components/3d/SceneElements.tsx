import React, { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Octahedron, Icosahedron, TorusKnot, Dodecahedron, Sphere, Points, PointMaterial, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { useApp } from '../../contexts/AppContext';

// Fix for missing JSX.IntrinsicElements types
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      group: any;
      mesh: any;
      cylinderGeometry: any;
      meshStandardMaterial: any;
      sphereGeometry: any;
      meshBasicMaterial: any;
      instancedMesh: any;
      octahedronGeometry: any;
      lineSegments: any;
      bufferGeometry: any;
      lineBasicMaterial: any;
      ambientLight: any;
      pointLight: any;
    }
  }
}

declare global {
  namespace JSX {
    interface IntrinsicElements {
      group: any;
      mesh: any;
      cylinderGeometry: any;
      meshStandardMaterial: any;
      sphereGeometry: any;
      meshBasicMaterial: any;
      instancedMesh: any;
      octahedronGeometry: any;
      lineSegments: any;
      bufferGeometry: any;
      lineBasicMaterial: any;
      ambientLight: any;
      pointLight: any;
    }
  }
}

// 1. ABOUT SECTION: DNA Helix
const DNAStrand = ({ theme }: { theme: 'dark' | 'light' }) => {
  const group = useRef<THREE.Group>(null!);
  const color1 = theme === 'dark' ? '#f3bc3c' : '#102b5e';
  const color2 = theme === 'dark' ? '#102b5e' : '#3b82f6';

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.getElapsedTime() * 0.5;
    }
  });

  return (
    <group ref={group}>
      {Array.from({ length: 20 }).map((_, i) => {
        const t = i / 10;
        const y = (i - 10) * 0.5;
        const x1 = Math.sin(t * Math.PI * 2) * 1.5;
        const z1 = Math.cos(t * Math.PI * 2) * 1.5;
        const x2 = Math.sin(t * Math.PI * 2 + Math.PI) * 1.5;
        const z2 = Math.cos(t * Math.PI * 2 + Math.PI) * 1.5;

        return (
          <group key={i} position={[0, y, 0]}>
            <mesh rotation={[0, t * Math.PI * 2, 0]} scale={[3, 0.1, 0.1]}>
               <cylinderGeometry args={[0.1, 0.1, 1, 8]} />
               <meshStandardMaterial color="#888" opacity={0.5} transparent />
            </mesh>
            <mesh position={[x1, 0, z1]}>
              <sphereGeometry args={[0.3, 16, 16]} />
              <meshStandardMaterial color={color1} emissive={color1} emissiveIntensity={0.5} />
            </mesh>
            <mesh position={[x2, 0, z2]}>
              <sphereGeometry args={[0.3, 16, 16]} />
              <meshStandardMaterial color={color2} emissive={color2} emissiveIntensity={0.5} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

export const DNAHelixScene = () => {
  const { theme } = useApp();
  return (
    <Canvas camera={{ position: [0, 0, 12], fov: 45 }} gl={{ alpha: true, antialias: true }} dpr={[1, 2]}>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} />
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <DNAStrand theme={theme} />
      </Float>
    </Canvas>
  );
};

// 2. VISION SECTION: Tech Heart
const PulsingHeart = ({ theme }: { theme: 'dark' | 'light' }) => {
  const mesh = useRef<THREE.Mesh>(null!);
  const color = theme === 'dark' ? '#f3bc3c' : '#102b5e';

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const scale = 1 + Math.sin(t * 3) * 0.1; 
    if (mesh.current) {
        mesh.current.scale.set(scale, scale, scale);
        mesh.current.rotation.y = t * 0.2;
        mesh.current.rotation.z = Math.sin(t * 0.5) * 0.1;
    }
  });

  return (
    <mesh ref={mesh}>
      <Icosahedron args={[2.5, 1]}>
         <meshStandardMaterial 
            color={color} 
            wireframe 
            emissive={color}
            emissiveIntensity={0.8}
            transparent
            opacity={0.8}
         />
      </Icosahedron>
      <mesh scale={[0.8, 0.8, 0.8]}>
        <Icosahedron args={[2.5, 0]}>
             <meshStandardMaterial color={theme === 'dark' ? '#ffffff' : '#ffffff'} opacity={0.5} transparent />
        </Icosahedron>
      </mesh>
    </mesh>
  );
};

export const VisionHeartScene = () => {
  const { theme } = useApp();
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 50 }} gl={{ alpha: true }} dpr={[1, 2]}>
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} intensity={2} />
      <Float speed={4} rotationIntensity={0} floatIntensity={2}>
         <PulsingHeart theme={theme} />
      </Float>
    </Canvas>
  );
};

// 3. PRODUCTS SECTION: Floating Shapes
const GeometricShape = ({ position, type, delay, theme }: { position: any, type: string, delay: number, theme: 'dark' | 'light' }) => {
  const mesh = useRef<THREE.Mesh>(null!);
  const color = '#102b5e';
  const accent = theme === 'dark' ? '#f3bc3c' : '#3b82f6';

  useFrame((state) => {
     const t = state.clock.getElapsedTime();
     if (mesh.current) {
         mesh.current.rotation.x = t * 0.5 + delay;
         mesh.current.rotation.y = t * 0.3 + delay;
     }
  });

  return (
    <Float position={position} speed={2} rotationIntensity={1} floatIntensity={1}>
      <mesh ref={mesh}>
        {type === 'dodeca' && <Dodecahedron args={[1, 0]} />}
        {type === 'octa' && <Octahedron args={[1, 0]} />}
        {type === 'torus' && <TorusKnot args={[0.6, 0.2, 64, 8]} />}
        <meshStandardMaterial color={color} wireframe={true} />
      </mesh>
      <mesh scale={0.5}>
         {type === 'dodeca' && <Dodecahedron args={[1, 0]} />}
        {type === 'octa' && <Octahedron args={[1, 0]} />}
        {type === 'torus' && <TorusKnot args={[0.6, 0.2, 64, 8]} />}
        <meshStandardMaterial color={accent} />
      </mesh>
    </Float>
  );
}

export const FloatingShapesScene = () => {
  const { theme } = useApp();
  return (
     <Canvas camera={{ position: [0, 0, 10], fov: 50 }} gl={{ alpha: true }} dpr={[1, 2]}>
        <ambientLight intensity={1} />
        <pointLight position={[10, 10, 10]} />
        <GeometricShape position={[-3, 2, 0]} type="dodeca" delay={0} theme={theme} />
        <GeometricShape position={[3, -1, 0]} type="octa" delay={2} theme={theme} />
        <GeometricShape position={[0, -3, -2]} type="torus" delay={4} theme={theme} />
     </Canvas>
  )
}

// 4. ROADMAP SECTION: Rising Particles
const RisingParticles = ({ count = 60, theme }: { count?: number, theme: 'dark' | 'light' }) => {
  const mesh = useRef<THREE.InstancedMesh>(null!);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
       const x = (Math.random() - 0.5) * 25; 
       const y = (Math.random() - 0.5) * 20; 
       const z = (Math.random() - 0.5) * 10; 
       const speed = 0.01 + Math.random() * 0.04;
       const rot = (Math.random() - 0.5) * 0.02;
       temp.push({ x, y, z, speed, rot });
    }
    return temp;
  }, [count]);

  useFrame((state) => {
    if (!mesh.current) return;
    
    particles.forEach((p, i) => {
       p.y += p.speed;
       if (p.y > 10) p.y = -10; 
       
       dummy.position.set(p.x, p.y, p.z);
       dummy.rotation.x += p.rot;
       dummy.rotation.z += p.rot;
       
       const time = state.clock.elapsedTime;
       const s = (Math.sin(time + i) * 0.2 + 0.8) * (theme === 'dark' ? 0.3 : 0.2);
       dummy.scale.set(s, s, s);
       
       dummy.updateMatrix();
       mesh.current.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });
  
  const color = theme === 'dark' ? '#f3bc3c' : '#102b5e'; 

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <octahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color={color} wireframe={true} transparent opacity={theme === 'dark' ? 0.4 : 0.2} />
    </instancedMesh>
  )
}

export const RoadmapScene = () => {
    const { theme } = useApp();
    return (
        <Canvas camera={{ position: [0, 0, 12], fov: 45 }} gl={{ alpha: true }} dpr={[1, 2]}>
            <ambientLight intensity={0.5} />
            <pointLight position={[5, 0, 5]} intensity={1} />
            <RisingParticles count={60} theme={theme} />
        </Canvas>
    )
}

// 5. CONTACT SECTION: Connection Network
const NetworkNodes = ({ count = 30, theme }: { count?: number, theme: 'dark' | 'light' }) => {
    const color = theme === 'dark' ? '#f3bc3c' : '#102b5e';
    
    const nodes = useMemo(() => {
        return new Array(count).fill(0).map(() => ({
            pos: new THREE.Vector3((Math.random()-0.5)*15, (Math.random()-0.5)*15, (Math.random()-0.5)*5),
            vel: new THREE.Vector3((Math.random()-0.5)*0.02, (Math.random()-0.5)*0.02, 0)
        }));
    }, [count]);

    const linesGeometry = useRef<THREE.BufferGeometry>(null!);
    const pointsRef = useRef<THREE.Group>(null!);

    useFrame(() => {
        if(!linesGeometry.current) return;
        nodes.forEach(node => {
            node.pos.add(node.vel);
            if(node.pos.x > 7.5 || node.pos.x < -7.5) node.vel.x *= -1;
            if(node.pos.y > 7.5 || node.pos.y < -7.5) node.vel.y *= -1;
        });

        if(pointsRef.current) {
            pointsRef.current.children.forEach((child, i) => {
                child.position.copy(nodes[i].pos);
            });
        }

        const positions = [];
        for(let i=0; i<count; i++) {
            for(let j=i+1; j<count; j++) {
                const dist = nodes[i].pos.distanceTo(nodes[j].pos);
                if(dist < 4) {
                    positions.push(nodes[i].pos.x, nodes[i].pos.y, nodes[i].pos.z);
                    positions.push(nodes[j].pos.x, nodes[j].pos.y, nodes[j].pos.z);
                }
            }
        }
        linesGeometry.current.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    });

    return (
        <group>
            <group ref={pointsRef}>
                {nodes.map((_, i) => (
                    <mesh key={i}>
                        <sphereGeometry args={[0.05, 8, 8]} />
                        <meshBasicMaterial color={color} />
                    </mesh>
                ))}
            </group>
            <lineSegments>
                <bufferGeometry ref={linesGeometry} />
                <lineBasicMaterial color={color} transparent opacity={0.2} />
            </lineSegments>
        </group>
    )
}

export const ContactNetworkScene = () => {
    const { theme } = useApp();
    return (
        <Canvas camera={{ position: [0, 0, 10], fov: 60 }} gl={{ alpha: true }} dpr={[1, 2]}>
            <ambientLight intensity={0.5} />
            <NetworkNodes count={40} theme={theme} />
        </Canvas>
    )
}

// 6. LOCATION SECTION: Stylized Globe
const IndonesiaGlobe = ({ theme }: { theme: 'dark' | 'light' }) => {
  const group = useRef<THREE.Group>(null!);
  const markerRef = useRef<THREE.Mesh>(null!);
  const globeColor = theme === 'dark' ? '#2563eb' : '#cbd5e1';
  const wireColor = theme === 'dark' ? '#60a5fa' : '#94a3b8';
  const markerColor = '#f3bc3c';

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y += 0.005;
    }
    if (markerRef.current) {
      const t = state.clock.getElapsedTime();
      const s = 1.2 + Math.sin(t * 4) * 0.4;
      markerRef.current.scale.set(s, s, s);
    }
  });

  return (
    <group>
      <group ref={group}>
        <mesh>
          <sphereGeometry args={[2, 32, 32]} />
          <meshBasicMaterial 
            color={globeColor} 
            wireframe 
            transparent 
            opacity={theme === 'dark' ? 0.2 : 0.1} 
          />
        </mesh>
        <Points>
            <sphereGeometry args={[2, 64, 64]} />
            <PointMaterial 
                transparent 
                color={wireColor} 
                size={0.03} 
                sizeAttenuation={true} 
                depthWrite={false} 
                opacity={theme === 'dark' ? 0.8 : 0.5}
            />
        </Points>
        
        <mesh ref={markerRef} position={[1.8, -0.3, 0.5]}> 
           <sphereGeometry args={[0.1, 16, 16]} />
           <meshStandardMaterial 
            color={markerColor} 
            emissive={markerColor}
            emissiveIntensity={1}
           />
        </mesh>
      </group>
    </group>
  )
}

export const LocationGlobeScene = () => {
  const { theme } = useApp();
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }} gl={{ alpha: true }} dpr={[1, 2]}>
       <ambientLight intensity={0.8} />
       <pointLight position={[10, 10, 10]} intensity={1.5} />
       {theme === 'dark' && <pointLight position={[-5, 0, 5]} color="#1e3a8a" intensity={1} />}
       <IndonesiaGlobe theme={theme} />
       <OrbitControls enableZoom={false} autoRotate={false} />
    </Canvas>
  )
}