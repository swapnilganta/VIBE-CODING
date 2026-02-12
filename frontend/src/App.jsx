import { useState, useEffect } from "react";
import axios from "axios";
import SpaceBackground from "./SpaceBackground";
import Simulation from "./Simulation";
import Graph from "./components/Graph";
import InfoBox from "./components/InfoBox";
import SectionBox from "./components/SectionBox";
import Slider from "./components/Slider";

function App() {
  const [problem, setProblem] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [graphData, setGraphData] = useState([]);
  const [simParams, setSimParams] = useState(null);

  // Sync params when result changes
  useEffect(() => {
    if (result && result.simulation && result.simulation.parameters) {
      setSimParams(result.simulation.parameters);
    }
  }, [result]);

  const updateParam = (key, value) => {
    setSimParams(prev => ({ ...prev, [key]: value }));
  };

  const handleGenerate = async () => {
    if (!problem.trim()) {
      alert("Please describe a physics problem first!");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/solve", {
        problem,
      });

      setResult(res.data);
    } catch (err) {
      alert("Backend not responding");
    }
    setLoading(false);
  };

  const handleReset = () => {
    setResult(null);
    setProblem("");
    setGraphData([]);
    setSimParams(null);
  };

  const hasSimulation =
    result &&
    result.simulation &&
    result.simulation.type &&
    result.simulation.parameters;

  return (
    <div className="relative min-h-screen text-white bg-slate-950 font-sans selection:bg-purple-500/30">
      <SpaceBackground />

      <div className="relative z-10 container mx-auto px-4 py-8 max-w-7xl">

        {/* HEADER */}
        <header className="mb-12 text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-4 tracking-tight">
            <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-pulse">
              AI Physics Engine
            </span>
          </h1>
          <p className="text-slate-400 text-lg">Solve, Simulate, and Visualize Physics Problems Instantly</p>
        </header>

        {/* INPUT SECTION */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-slate-900/80 p-1 rounded-2xl border border-purple-500/50 shadow-[0_0_40px_-10px_rgba(168,85,247,0.4)] backdrop-blur-xl">
            <div className="relative">
              <textarea
                rows="3"
                className="w-full bg-slate-950 text-lg p-6 rounded-xl border-none focus:ring-2 focus:ring-purple-500 outline-none placeholder:text-slate-600 resize-none"
                placeholder="Describe a physics problem (e.g., 'Projectile launched at 40m/s at 30 degrees')..."
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
              />
              <div className="absolute bottom-4 right-4 flex gap-3">
                <button
                  onClick={handleReset}
                  className="px-6 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium transition-all text-sm"
                >
                  Reset
                </button>
                <button
                  onClick={handleGenerate}
                  disabled={loading}
                  className="px-8 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold shadow-lg shadow-purple-900/20 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Analyzing..." : "Solve & Simulate"}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* DASHBOARD GRID */}
        {result && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in-up">

            {/* ROW 1: SIMULATION & GRAPH (Side by Side on Large Screens) */}

            {/* Left: 3D Simulation (Span 6 cols) */}
            <div className="lg:col-span-6 h-[500px]">
              <SectionBox className="h-full p-0 overflow-hidden border-purple-500/60 shadow-[0_0_30px_-5px_rgba(139,92,246,0.3)]">
                {hasSimulation && simParams ? (
                  <Simulation
                    type={result.simulation.type}
                    params={simParams} // Use dynamic local params
                    setGraphData={setGraphData}
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-slate-500">
                    No visualization available
                  </div>
                )}
              </SectionBox>
            </div>

            {/* Right: Graph (Span 6 cols) */}
            <div className="lg:col-span-6 h-[500px]">
              <SectionBox className="h-full flex flex-col">
                {hasSimulation ? (
                  <div className="flex-1 min-h-0">
                    <Graph
                      data={graphData}
                      title={
                        result.domain === "kinematics" ? "Trajectory Analysis" :
                          result.domain === "work_energy" ? "Energy Analysis" :
                            result.domain === "circular_motion" ? "Acceleration Analysis" :
                              "Motion Analysis"
                      }
                      xLabel={
                        result.domain === "kinematics" ? "Distance" :
                          "Time"
                      }
                      yLabel={
                        result.domain === "kinematics" ? "Height" :
                          result.domain === "work_energy" ? "Joules" :
                            result.domain === "circular_motion" ? "Ac" :
                              "Velocity"
                      }
                      xUnit={result.domain === "kinematics" ? "m" : "s"}
                      yUnit={
                        result.domain === "kinematics" ? "m" :
                          result.domain === "work_energy" ? "J" :
                            result.domain === "circular_motion" ? "m/s²" :
                              "m/s"
                      }
                    />
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-full text-slate-500">
                    No graph data available
                  </div>
                )}
              </SectionBox>
            </div>


            {/* ROW 2: CONTROLS */}
            <div className="lg:col-span-12">
              <SectionBox title="Real-Time Controls">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {simParams && Object.entries(simParams).map(([key, value]) => {
                    let min = 0, max = 100, step = 1, unit = "";
                    if (key.includes("velocity")) { min = 0; max = 100; unit = "m/s"; }
                    else if (key.includes("angle")) { min = 0; max = 90; unit = "°"; }
                    else if (key.includes("gravity")) { min = 0; max = 30; step = 0.1; unit = "m/s²"; }
                    else if (key.includes("mass")) { min = 1; max = 100; unit = "kg"; }
                    else if (key.includes("force")) { min = 0; max = 500; unit = "N"; }
                    else if (key.includes("distance")) { min = 0; max = 50; unit = "m"; }
                    else if (key.includes("radius")) { min = 1; max = 20; unit = "m"; }

                    return (
                      <Slider
                        key={key}
                        label={key}
                        value={value}
                        onChange={(val) => updateParam(key, val)}
                        min={min}
                        max={max}
                        step={step}
                        unit={unit}
                      />
                    );
                  })}
                </div>
              </SectionBox>
            </div>


            {/* ROW 3: RESULTS & VALUES */}
            <div className="lg:col-span-12">
              <SectionBox title="Calculated Results">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <InfoBox title="Domain" value={result.domain.replace("_", " ")} color="text-pink-400" />
                  {result.final_values && Object.entries(result.final_values).map(([key, val]) => (
                    <InfoBox
                      key={key}
                      title={key.replace(/_/g, " ")}
                      value={typeof val === 'number' ? val.toFixed(2) : val}
                      unit={key.includes("time") ? "s" : key.includes("height") || key.includes("range") || key.includes("distance") ? "m" : ""}
                    />
                  ))}
                </div>
              </SectionBox>
            </div>

            {/* ROW 4: EXPLANATION & STEPS */}
            <div className="lg:col-span-8">
              <SectionBox title="Step-by-Step Solution">
                <div className="space-y-4 text-slate-300">
                  {result.step_by_step_solution && result.step_by_step_solution.map((step, i) => (
                    <div key={i} className="flex gap-4 p-3 rounded-lg bg-slate-800/40 border border-slate-700/50">
                      <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-purple-500/20 text-purple-400 font-bold text-sm">
                        {i + 1}
                      </span>
                      <p className="pt-1">{step}</p>
                    </div>
                  ))}
                </div>
              </SectionBox>
            </div>

            <div className="lg:col-span-4 space-y-6">
              <SectionBox title="Physics Principles">
                <div className="space-y-4">
                  <div className="p-4 bg-slate-800/40 rounded-lg">
                    <p className="text-xs text-slate-400 uppercase mb-2">Laws Used</p>
                    <ul className="list-disc pl-4 text-sm text-cyan-300 space-y-1">
                      {result.laws_and_principles_used && result.laws_and_principles_used.map((law, i) => (
                        <li key={i}>{law}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 bg-slate-800/40 rounded-lg border border-slate-700">
                    <p className="text-xs text-slate-400 uppercase mb-2">Formulas</p>
                    <div className="space-y-3">
                      {result.formulas_used && result.formulas_used.map((formula, i) => (
                        <div key={i} className="flex flex-col gap-1">
                          <code className="block w-full bg-slate-950 p-3 rounded-md text-center text-pink-400 font-mono text-base shadow-inner border border-slate-800">
                            {formula}
                          </code>
                          {/* Placeholder for future substituted values if available */}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </SectionBox>
            </div>

            {/* ROW 5: CONCEPTUAL */}
            <div className="lg:col-span-12">
              <SectionBox title="Professor's Notes">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-purple-400 font-bold mb-2 text-sm uppercase">Conceptual Explanation</h4>
                    <p className="text-slate-300 leading-relaxed bg-slate-800/30 p-4 rounded-lg">
                      {result.conceptual_explanation}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-green-400 font-bold mb-2 text-sm uppercase">Real World Application</h4>
                    <p className="text-slate-300 leading-relaxed bg-slate-800/30 p-4 rounded-lg">
                      {result.real_world_application}
                    </p>
                  </div>
                </div>
              </SectionBox>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}

export default App;
