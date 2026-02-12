import { Canvas, useFrame, useThree, extend } from "@react-three/fiber";
import { useRef, useState, useEffect, useMemo, useCallback } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";

/* ================= TYPES & CONSTANTS ================= */
const SIMULATION_SPEED = 0.5; // Slowed down for visibility

extend({ OrbitControls });

function Controls() {
    const { camera, gl } = useThree();
    useEffect(() => {
        const controls = new OrbitControls(camera, gl.domElement);
        controls.minDistance = 5;
        controls.maxDistance = 500;
        return () => controls.dispose();
    }, [camera, gl]);
    return null;
}

/* ================= PROJECTILE COMPONENT ================= */
function Projectile({ velocity, angle, gravity, onUpdate, isReset, updateUI }) {
    const meshRef = useRef();
    const [trailPositions, setTrailPositions] = useState([]);
    const timeRef = useRef(0);
    const landedRef = useRef(false);

    // Convert angle to radians
    const angleRad = (angle * Math.PI) / 180;

    // Calculate initial velocity components
    const vx = velocity * Math.cos(angleRad);
    const vy = velocity * Math.sin(angleRad);

    // Reset simulation when params change or reset trigger
    useEffect(() => {
        timeRef.current = 0;
        landedRef.current = false;
        setTrailPositions([]);
        if (meshRef.current) {
            meshRef.current.position.set(0, 0, 0);
        }
        updateUI(0, 0, 0); // Reset UI
    }, [velocity, angle, gravity, isReset, updateUI]);

    useFrame((state, delta) => {
        // Prevent huge jumps if tab was inactive
        const safeDelta = Math.min(delta, 0.1);

        if (landedRef.current) return;

        // Update time
        timeRef.current += safeDelta * SIMULATION_SPEED;
        const t = timeRef.current;

        // Calculate position: x = vx*t, y = vy*t - 0.5*g*t^2
        const x = vx * t;
        const y = vy * t - 0.5 * gravity * t * t;

        // Check for ground collision
        if (y < 0) {
            landedRef.current = true;
            if (meshRef.current) meshRef.current.position.y = 0;
            updateUI(t, x, 0); // Clamp y to 0
            return;
        }

        // Update mesh position
        if (meshRef.current) {
            meshRef.current.position.set(x, y, 0);
        }

        // Update trail (Throttle points to avoid memory explosion)
        if (t > 0) {
            setTrailPositions(prev => {
                const newPos = new THREE.Vector3(x, y, 0);
                if (prev.length > 0 && prev[prev.length - 1].distanceTo(newPos) < 0.5) return prev;
                return [...prev, newPos];
            });
        }

        // Send data back to parent for graph
        onUpdate({ x, y, t });

        // Direct UI Update (High Performance)
        updateUI(t, x, y);
    });

    // Create BufferGeometry for the trail line
    const trailGeometry = useMemo(() => {
        if (trailPositions.length < 2) return null;
        const geometry = new THREE.BufferGeometry().setFromPoints(trailPositions);
        return geometry;
    }, [trailPositions]);

    return (
        <group>
            {/* The Ball */}
            <mesh ref={meshRef} position={[0, 0, 0]} castShadow>
                <sphereGeometry args={[0.5, 64, 64]} />
                <meshStandardMaterial color="#22d3ee" emissive="#0e7490" emissiveIntensity={0.6} />
            </mesh>

            {/* Shadow Projector (Optional, fake shadow for style) */}
            <mesh position={[meshRef.current?.position.x || 0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <ringGeometry args={[0.1, 0.4, 32]} />
                <meshBasicMaterial color="black" opacity={0.3} transparent />
            </mesh>

            {/* The Trail (Native Line) */}
            {trailGeometry && (
                <line geometry={trailGeometry}>
                    <lineBasicMaterial attach="material" color="#a5f3fc" linewidth={2} transparent opacity={0.6} />
                </line>
            )}
        </group>
    );
}

/* ================= SCENE HELPERS ================= */
function SceneSetup() {
    const { camera } = useThree();

    useEffect(() => {
        // Move camera further back to see more context
        camera.position.set(20, 20, 60);
        camera.lookAt(50, 10, 0);
    }, [camera]);

    return (
        <>
            <gridHelper args={[500, 100, "#334155", "#0f172a"]} position={[100, -0.01, 0]} />
            <axesHelper args={[5]} />
            <ambientLight intensity={0.4} />
            <directionalLight position={[10, 30, 20]} intensity={1.2} castShadow />

            {/* Ground Plane (Reflective Holodeck Style) */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[100, -0.02, 0]} receiveShadow>
                <planeGeometry args={[500, 500]} />
                <meshStandardMaterial
                    color="#020617"
                    metalness={0.8}
                    roughness={0.2}
                    opacity={0.9}
                    transparent
                />
            </mesh>
        </>
    );
}

/* ================= MAIN SIMULATION COMPONENT ================= */
export default function ProjectileSimulation({ params, setGraphData }) {
    const { velocity, angle, gravity } = params;
    const [isReset, setIsReset] = useState(false);

    // Refs for direct DOM manipulation
    const timeRef = useRef(null);
    const xRef = useRef(null);
    const yRef = useRef(null);

    const handleUpdate = useCallback(({ x, y, t }) => {
        setGraphData(prev => {
            if (prev.length > 0) {
                const last = prev[prev.length - 1];
                if (Math.abs(last.x - x) < 0.5 && Math.abs(last.y - y) < 0.5) return prev;
            }
            return [...prev, { x, y }];
        });
    }, [setGraphData]);

    // Callback to update UI refs efficiently
    const updateUI = useCallback((t, x, y) => {
        if (timeRef.current) timeRef.current.innerText = t.toFixed(2);
        if (xRef.current) xRef.current.innerText = x.toFixed(2);
        if (yRef.current) yRef.current.innerText = y.toFixed(2);
    }, []);

    useEffect(() => {
        setGraphData([]);
        setIsReset(prev => !prev);
    }, [velocity, angle, gravity, setGraphData]);

    return (
        <div className="w-full h-full bg-slate-900 rounded-xl overflow-hidden relative shadow-inner">
            <Canvas shadows dpr={[1, 2]}>
                <SceneSetup />
                <Controls />
                <Projectile
                    key={JSON.stringify(params) + isReset} // Force remount on change
                    velocity={velocity}
                    angle={angle}
                    gravity={gravity}
                    onUpdate={handleUpdate}
                    isReset={isReset}
                    updateUI={updateUI}
                />
            </Canvas>

            {/* HTML Overlay for Real-Time Data */}
            <div className="absolute top-4 right-4 flex flex-col gap-2 pointer-events-none">
                <div className="bg-slate-900/80 p-3 rounded-lg border border-purple-500/30 backdrop-blur-md shadow-lg min-w-[140px]">
                    <div className="flex justify-between items-center text-xs text-gray-400 uppercase tracking-wider mb-1">
                        Time
                    </div>
                    <div className="text-2xl font-mono font-bold text-white">
                        <span ref={timeRef}>0.00</span> <span className="text-sm text-purple-400">s</span>
                    </div>
                </div>

                <div className="bg-slate-900/80 p-3 rounded-lg border border-cyan-500/30 backdrop-blur-md shadow-lg min-w-[140px]">
                    <div className="flex justify-between items-center text-xs text-gray-400 uppercase tracking-wider mb-1">
                        Height (Y)
                    </div>
                    <div className="text-2xl font-mono font-bold text-white">
                        <span ref={yRef}>0.00</span> <span className="text-sm text-cyan-400">m</span>
                    </div>
                </div>

                <div className="bg-slate-900/80 p-3 rounded-lg border border-blue-500/30 backdrop-blur-md shadow-lg min-w-[140px]">
                    <div className="flex justify-between items-center text-xs text-gray-400 uppercase tracking-wider mb-1">
                        Distance (X)
                    </div>
                    <div className="text-2xl font-mono font-bold text-white">
                        <span ref={xRef}>0.00</span> <span className="text-sm text-blue-400">m</span>
                    </div>
                </div>
            </div>

            <div className="absolute top-4 left-4 text-white/50 text-xs pointer-events-none">
                <p>Pan: Right Click</p>
                <p>Rotate: Left Click</p>
                <p>Zoom: Scroll</p>
            </div>
        </div>
    );
}
