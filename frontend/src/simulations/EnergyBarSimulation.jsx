import { useEffect } from "react";

export default function EnergyBarSimulation({ params, setGraphData }) {
    const { force, distance, work, mass, velocity, height, gravity } = params;

    // Detect Mode
    let mode = params.mode ? params.mode.charAt(0).toUpperCase() + params.mode.slice(1) + " Energy" : "Work";
    if (params.mode === "work") mode = "Work Done";

    let value = work || 0;

    // Fallback calculations if only raw params come through
    if (!params.mode) {
        if (velocity !== undefined && mass !== undefined) {
            mode = "Kinetic Energy";
            value = 0.5 * mass * velocity * velocity;
        } else if (height !== undefined && mass !== undefined) {
            mode = "Potential Energy";
            value = mass * (gravity || 9.8) * height;
        }
    }

    useEffect(() => {
        setGraphData([]);
        // For energy, we just show a static point or the value over "distance/time"
        // Let's show the value as a constant line for now
        const data = [];
        for (let i = 0; i < 10; i++) {
            data.push({ x: i, y: value });
        }
        setGraphData(data);
    }, [value, setGraphData]);

    let maxVal = 2000;
    let colorStart = "from-green-400";
    let colorEnd = "to-blue-500";
    let inputs = [];

    if (mode === "Kinetic Energy") {
        colorStart = "from-orange-400";
        colorEnd = "to-red-500";
        inputs = [
            { label: "MASS", val: `${mass} kg`, color: "text-blue-400" },
            { label: "VELOCITY", val: `${velocity} m/s`, color: "text-green-400" }
        ];
    } else if (mode === "Potential Energy") {
        colorStart = "from-cyan-400";
        colorEnd = "to-blue-600";
        inputs = [
            { label: "MASS", val: `${mass} kg`, color: "text-blue-400" },
            { label: "HEIGHT", val: `${height} m`, color: "text-yellow-400" }
        ];
    } else {
        inputs = [
            { label: "FORCE", val: `${force} N`, color: "text-red-400" },
            { label: "DISTANCE", val: `${distance} m`, color: "text-blue-400" }
        ];
    }

    const percentage = Math.min((value / maxVal) * 100, 100);

    return (
        <div className="flex flex-col items-center justify-center h-full text-white px-6">
            <h3 className="text-xl font-bold mb-6 text-purple-400">{mode} Analysis</h3>

            <div className="w-full max-w-md space-y-8">
                <div>
                    <div className="flex justify-between mb-2">
                        <span className="text-sm text-gray-400">Total Energy</span>
                        <span className={`font-bold ${colorEnd.replace('to-', 'text-')}`}>
                            {value.toLocaleString()} J
                        </span>
                    </div>
                    <div className="w-full bg-slate-900 h-10 rounded-xl overflow-hidden border border-white/10 shadow-inner relative">
                        <div className="absolute inset-0 grid grid-cols-10 pointer-events-none opacity-10">
                            {[...Array(10)].map((_, i) => <div key={i} className="border-r border-white h-full"></div>)}
                        </div>
                        <div
                            className={`bg-gradient-to-r ${colorStart} ${colorEnd} h-full transition-all duration-1000 ease-out shadow-[0_0_20px_rgba(255,255,255,0.1)]`}
                            style={{ width: `${percentage}%` }}
                        ></div>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    {inputs.map((inp, i) => (
                        <div key={i} className="bg-slate-900/50 p-4 rounded-xl border border-white/5 border-b-purple-500/30 text-center">
                            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1">{inp.label}</p>
                            <p className={`text-xl font-bold ${inp.color}`}>{inp.val}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
