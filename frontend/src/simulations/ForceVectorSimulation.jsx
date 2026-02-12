import { useEffect, useState, useRef } from "react";

export default function ForceVectorSimulation({ params, setGraphData }) {
    const { mass, acceleration, force } = params;
    const [time, setTime] = useState(0);
    const requestRef = useRef();
    const prevGraphTime = useRef(0);

    // Internal simulation for movement: s = 0.5 * a * t^2
    useEffect(() => {
        let startTime = Date.now();
        setGraphData([]);
        prevGraphTime.current = 0;

        const animate = () => {
            const now = Date.now();
            const t = (now - startTime) / 1000;
            const s = 0.5 * (acceleration || 0) * t * t;

            setTime(t);

            // Update Graph: Velocity over time (v = at)
            // Throttle to 10fps to avoid React flickering
            if (t * 10 > prevGraphTime.current + 1) {
                setGraphData(prev => [...prev, { x: t, y: (acceleration || 0) * t }]);
                prevGraphTime.current = t * 10;
            }

            if (t < 5) { // Run for 5 seconds
                requestRef.current = requestAnimationFrame(animate);
            }
        };

        requestRef.current = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(requestRef.current);
    }, [acceleration, setGraphData]);

    // Scaling for visuals
    const displacement = 0.5 * (acceleration || 0) * time * time * 10; // Pixels
    const maxDisplacement = 300;
    const currentX = (displacement % maxDisplacement);

    return (
        <div className="flex flex-col items-center justify-center h-full text-white p-4">
            <h3 className="text-xl font-bold mb-4 text-purple-400">Newton's Second Law</h3>

            <div className="relative w-full max-w-lg h-48 bg-slate-900/50 rounded-xl border border-white/10 overflow-hidden shadow-inner flex items-center">
                {/* Track */}
                <div className="absolute inset-x-0 h-px bg-slate-800 bottom-12"></div>

                {/* The Dot (Simplified Object) */}
                <div
                    className="absolute bottom-12 flex flex-col items-center transition-transform"
                    style={{ transform: `translateX(${currentX}px)` }}
                >
                    {/* Label */}
                    <span className="text-xs font-bold text-blue-400 mb-1">{mass}kg</span>

                    {/* The Dot */}
                    <div className="w-4 h-4 bg-blue-500 rounded-full shadow-[0_0_10px_#3b82f6]"></div>

                    {/* Force Vector Label (Always pointing right) */}
                    <div className="absolute left-full ml-2 flex items-center whitespace-nowrap">
                        <div className="h-0.5 w-12 bg-orange-500 relative">
                            <div className="absolute right-0 -top-1 border-t-4 border-t-transparent border-l-[6px] border-l-orange-500 border-b-4 border-b-transparent"></div>
                        </div>
                        <span className="text-[10px] text-orange-400 font-bold ml-1">F={force}N</span>
                    </div>
                </div>

                {/* Ground reference marks */}
                {[0, 100, 200, 300, 400].map(m => (
                    <div key={m} className="absolute bottom-8 text-[8px] text-gray-600 border-l border-slate-800 h-2" style={{ left: `${m}px` }}>
                        <span className="ml-1">{m / 10}m</span>
                    </div>
                ))}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4 w-full max-w-sm">
                <div className="bg-slate-800/50 p-2 rounded text-center border border-slate-700">
                    <p className="text-[10px] text-gray-400 uppercase">Acceleration</p>
                    <p className="text-sm font-bold text-yellow-500">{acceleration?.toFixed(2)} m/s²</p>
                </div>
                <div className="bg-slate-800/50 p-2 rounded text-center border border-slate-700">
                    <p className="text-[10px] text-gray-400 uppercase">Velocity</p>
                    <p className="text-sm font-bold text-cyan-500">{((acceleration || 0) * time).toFixed(2)} m/s</p>
                </div>
            </div>
        </div>
    );
}
