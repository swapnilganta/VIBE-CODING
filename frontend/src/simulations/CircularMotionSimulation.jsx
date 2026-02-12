import { useEffect, useState, useRef } from "react";

export default function CircularMotionSimulation({ params, setGraphData }) {
    const { velocity, radius, centripetal_acceleration } = params;
    const [angle, setAngle] = useState(0);
    const requestRef = useRef();
    const prevGraphTime = useRef(0);

    // v = omega * r => omega = v / r
    const omega = (velocity || 0) / (radius || 1);

    useEffect(() => {
        let startTime = Date.now();
        setGraphData([]);
        prevGraphTime.current = 0;

        const animate = () => {
            const now = Date.now();
            const t = (now - startTime) / 1000;
            const currentAngle = omega * t;
            setAngle(currentAngle);

            // Update Graph: Centripetal Acc over time
            // Throttle to 10fps
            if (t * 10 > prevGraphTime.current + 1) {
                setGraphData(prev => [...prev, { x: t, y: centripetal_acceleration || 0 }]);
                prevGraphTime.current = t * 10;
            }

            requestRef.current = requestAnimationFrame(animate);
        };

        requestRef.current = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(requestRef.current);
    }, [omega, centripetal_acceleration, setGraphData]);

    // Position of the dot
    const x = Math.cos(angle) * 80; // 80px visual radius
    const y = Math.sin(angle) * 80;

    return (
        <div className="flex flex-col items-center justify-center h-full text-white p-4">
            <h3 className="text-xl font-bold mb-4 text-purple-400">Circular Motion</h3>

            <div className="relative w-64 h-64 rounded-full border border-slate-700 flex items-center justify-center">
                {/* Center Point */}
                <div className="w-2 h-2 bg-white rounded-full absolute z-10 shadow-[0_0_5px_white]"></div>

                {/* The Dot (Simplified Object) */}
                <div
                    className="absolute flex flex-col items-center"
                    style={{ transform: `translate(${x}px, ${y}px)` }}
                >
                    {/* Label */}
                    <span className="text-[10px] font-bold text-cyan-400 mb-1 absolute -top-4 whitespace-nowrap">Moving Object</span>

                    {/* The Dot */}
                    <div className="w-4 h-4 bg-cyan-500 rounded-full shadow-[0_0_15px_#22d3ee]"></div>

                    {/* Velocity Vector (Tangential) */}
                    <div
                        className="absolute h-0.5 w-12 bg-green-500 flex items-center origin-left"
                        style={{ transform: `rotate(${-angle * (180 / Math.PI) + 90}deg)`, left: '10px' }}
                    >
                        <div className="absolute right-0 -top-1 border-t-4 border-t-transparent border-l-[6px] border-l-green-500 border-b-4 border-b-transparent"></div>
                    </div>
                </div>

                {/* Radius Line (Label) */}
                <div
                    className="absolute h-px bg-slate-600 origin-left left-1/2 top-1/2"
                    style={{ width: '80px', transform: `rotate(${angle * (180 / Math.PI)}deg)` }}
                >
                    <span className="absolute left-1/2 -top-4 text-[9px] text-gray-500 whitespace-nowrap">r = {radius}m</span>
                </div>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-6 text-center w-full max-w-sm">
                <div className="bg-slate-800/50 p-2 rounded border border-slate-700">
                    <p className="text-[10px] text-gray-400">Velocity</p>
                    <p className="text-sm font-bold text-cyan-400">{velocity} m/s</p>
                </div>
                <div className="bg-slate-800/50 p-2 rounded border border-slate-700 text-yellow-500">
                    <p className="text-[10px] text-gray-400">Ac</p>
                    <p className="text-sm font-bold">{centripetal_acceleration?.toFixed(2)}</p>
                    <p className="text-[8px]">m/s²</p>
                </div>
                <div className="bg-slate-800/50 p-2 rounded border border-slate-700 text-blue-400">
                    <p className="text-[10px] text-gray-400">Omega</p>
                    <p className="text-sm font-bold">{omega.toFixed(2)}</p>
                    <p className="text-[8px]">rad/s</p>
                </div>
            </div>
        </div>
    );
}
