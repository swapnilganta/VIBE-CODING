import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  Title,
  CategoryScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  LineElement,
  PointElement,
  LinearScale,
  Title,
  CategoryScale,
  Tooltip,
  Legend
);

function Graph({ params }) {
  const v = params.initial_velocity;
  const angle = (params.angle * Math.PI) / 180;
  const g = 9.8;

  const timeOfFlight = (2 * v * Math.sin(angle)) / g;

  const timeSteps = [];
  const heightData = [];

  const step = timeOfFlight / 50;

  for (let t = 0; t <= timeOfFlight; t += step) {
    const y = v * Math.sin(angle) * t - 0.5 * g * t * t;
    timeSteps.push(t.toFixed(2));
    heightData.push(y);
  }

  const data = {
    labels: timeSteps,
    datasets: [
      {
        label: "Height (meters)",
        data: heightData,
        borderColor: "#a855f7",
        backgroundColor: "rgba(168,85,247,0.2)",
        tension: 0.4,
        fill: true,
        pointRadius: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: "#e2e8f0" } },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: "Time (seconds)",
          color: "#e2e8f0",
        },
        ticks: { color: "#cbd5e1" },
      },
      y: {
        title: {
          display: true,
          text: "Height (meters)",
          color: "#e2e8f0",
        },
        ticks: { color: "#cbd5e1" },
      },
    },
  };

  return (
    <div className="h-full bg-[#0f172a] rounded-2xl border border-blue-500 p-4">
      <Line data={data} options={options} />
    </div>
  );
}

export default Graph;