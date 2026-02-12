import ProjectileSimulation from "./simulations/ProjectileSimulation";
import ForceVectorSimulation from "./simulations/ForceVectorSimulation";
import EnergyBarSimulation from "./simulations/EnergyBarSimulation";
import CircularMotionSimulation from "./simulations/CircularMotionSimulation";

export default function Simulation({ type, params, setGraphData }) {
  console.log("SIMULATION TYPE:", type, "PARAMS:", params);
  switch (type) {
    case "projectile":
      return <ProjectileSimulation params={params} setGraphData={setGraphData} />;

    case "force_vector":
      return <ForceVectorSimulation params={params} setGraphData={setGraphData} />;

    case "energy_bar":
      return <EnergyBarSimulation params={params} setGraphData={setGraphData} />;

    case "circular_motion":
      return <CircularMotionSimulation params={params} setGraphData={setGraphData} />;

    default:
      return (
        <div className="flex items-center justify-center h-full text-gray-400">
          <p>No visualization available for this domain.</p>
        </div>
      );
  }
}
