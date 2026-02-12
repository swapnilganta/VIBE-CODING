import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import * as THREE from "three";

/* 🌍 Large Rotating Earth */
function Earth() {
  const earth = useRef();

  useFrame(() => {
    if (earth.current) {
      earth.current.rotation.y += 0.001; // Slower, majestic rotation
    }
  });

  return (
    <mesh ref={earth} position={[0, -2, 0]}> {/* Shifted down slightly */}
      <sphereGeometry args={[8.5, 64, 64]} /> {/* Increased Size */}
      <meshStandardMaterial
        color="#1d4ed8" // Deep Science Blue
        emissive="#1e3a8a"
        emissiveIntensity={0.2}
        metalness={0.1}
        roughness={0.7}
      />
    </mesh>
  );
}

/* 🌕 Bigger Moon Orbiting Earth */
function Moon() {
  const moon = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * 0.2; // Slower orbit
    const radius = 16; // Wider orbit to accommodate larger Earth

    moon.current.position.x = Math.cos(t) * radius;
    moon.current.position.z = Math.sin(t) * radius - 5; // Tilt orbit
    moon.current.position.y = Math.sin(t) * 4;
  });

  return (
    <mesh ref={moon}>
      <sphereGeometry args={[2.8, 32, 32]} /> {/* Increased Size */}
      <meshStandardMaterial
        color="#e5e7eb"
        roughness={0.9}
        metalness={0.1}
      />
    </mesh>
  );
}

/* ✨ Infinite Moving Starfield */
function MovingStars() {
  const stars = useRef();
  const starCount = 6000; // More dense

  const positions = useMemo(() => {
    const arr = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      // Wider spread for full screen coverage
      arr[i * 3] = (Math.random() - 0.5) * 400; // X
      arr[i * 3 + 1] = (Math.random() - 0.5) * 400; // Y
      arr[i * 3 + 2] = (Math.random() - 0.5) * 400; // Z spread
    }
    return arr;
  }, []);

  useFrame(() => {
    if (!stars.current) return;

    const positions = stars.current.geometry.attributes.position.array;

    for (let i = 0; i < starCount; i++) {
      // Move stars forward (Z-axis) - Faster speed
      positions[i * 3 + 2] += 2.0;

      // Reset if too close (infinite loop)
      if (positions[i * 3 + 2] > 100) {
        positions[i * 3 + 2] = -350;
      }
    }

    stars.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={stars}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={starCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.6} // High Visibility Mode
        color="#ffffff"
        sizeAttenuation
        transparent
        opacity={1.0} // Max brightness
      />
    </points>
  );
}

export default function SpaceBackground() {
  return (
    <div className="fixed inset-0 -z-10 bg-slate-950">
      <Canvas camera={{ position: [0, 0, 20], fov: 45 }}>
        <fog attach="fog" args={['#020617', 30, 400]} /> {/* Depth fog */}
        <ambientLight intensity={0.4} />
        <pointLight position={[50, 20, 20]} intensity={1.5} color="#ffd700" /> {/* Sun-like light */}
        <pointLight position={[-20, -10, -10]} intensity={0.5} color="#3b82f6" /> {/* Earth bounce light */}

        <MovingStars />
        <Earth />
        <Moon />
      </Canvas>
    </div>
  );
}