import { useEffect, useRef } from "react";

export default function Graph({
    data = [],
    title = "Graph",
    xLabel = "X",
    yLabel = "Y",
    xUnit = "",
    yUnit = "",
    color = "#22d3ee"
}) {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        const width = canvas.width;
        const height = canvas.height;
        const padding = 50; // Increased padding for labels

        // Clear canvas
        ctx.clearRect(0, 0, width, height);

        // Background
        ctx.fillStyle = "#0f172a";
        ctx.fillRect(0, 0, width, height);

        if (data.length === 0) {
            ctx.fillStyle = "#64748b";
            ctx.font = "14px Inter, sans-serif";
            ctx.textAlign = "center";
            ctx.fillText("Waiting for simulation data...", width / 2, height / 2);
            return;
        }

        // Determine scales
        let minX = 0; // Physics graphs usually start at 0
        let maxX = Math.max(...data.map(d => d.x));
        let minY = 0;
        let maxY = Math.max(...data.map(d => d.y));

        // Ensure reasonable defaults if data is static
        if (maxX === 0) maxX = 10;
        if (maxY === 0) maxY = 10;

        // Auto-scale with 10% padding
        const domainMaxX = maxX * 1.1;
        const domainMaxY = maxY * 1.1;

        // Helper to map data to pixel coordinates
        const mapX = (x) => padding + (x / domainMaxX) * (width - 2 * padding);
        const mapY = (y) => height - padding - (y / domainMaxY) * (height - 2 * padding);

        // Draw Grid
        ctx.strokeStyle = "#1e293b"; // Darker slate
        ctx.lineWidth = 1;
        ctx.beginPath();

        // Vertical grid lines (10 steps)
        for (let i = 0; i <= 10; i++) {
            const xVal = (i / 10) * domainMaxX;
            const xPix = mapX(xVal);
            ctx.moveTo(xPix, padding);
            ctx.lineTo(xPix, height - padding);
        }

        // Horizontal grid lines (10 steps)
        for (let i = 0; i <= 10; i++) {
            const yVal = (i / 10) * domainMaxY;
            const yPix = mapY(yVal);
            ctx.moveTo(padding, yPix);
            ctx.lineTo(width - padding, yPix);
        }
        ctx.stroke();

        // Draw Axes
        ctx.strokeStyle = "#475569"; // Lighter slate
        ctx.lineWidth = 2;
        ctx.beginPath();
        // X Axis
        ctx.moveTo(padding, height - padding);
        ctx.lineTo(width - padding, height - padding);
        // Y Axis
        ctx.moveTo(padding, padding);
        ctx.lineTo(padding, height - padding);
        ctx.stroke();

        // Draw Line Path
        ctx.strokeStyle = color;
        ctx.lineWidth = 3;
        ctx.lineJoin = "round";
        ctx.lineCap = "round";
        ctx.beginPath();
        data.forEach((point, i) => {
            const x = mapX(point.x);
            const y = mapY(point.y);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
        ctx.stroke();

        // Labels
        ctx.fillStyle = "#94a3b8"; // Slate 400
        ctx.font = "10px Inter, sans-serif";
        ctx.textAlign = "center";

        // X Axis Labels
        for (let i = 0; i <= 5; i++) {
            const xVal = (i / 5) * domainMaxX;
            ctx.fillText(xVal.toFixed(1), mapX(xVal), height - padding + 15);
        }

        // Y Axis Labels
        ctx.textAlign = "right";
        for (let i = 0; i <= 5; i++) {
            const yVal = (i / 5) * domainMaxY;
            ctx.fillText(yVal.toFixed(1), padding - 8, mapY(yVal) + 3);
        }

        // Title & Axis Names
        ctx.fillStyle = "#e2e8f0"; // Slate 200
        ctx.font = "bold 12px Inter, sans-serif";
        ctx.textAlign = "center";

        // Title
        ctx.fillText(title, width / 2, 20);

        // X Label with Unit
        ctx.font = "12px Inter, sans-serif";
        ctx.fillText(`${xLabel} ${xUnit ? `(${xUnit})` : ""}`, width / 2, height - 10);

        // Y Label with Unit
        ctx.save();
        ctx.translate(15, height / 2);
        ctx.rotate(-Math.PI / 2);
        ctx.fillText(`${yLabel} ${yUnit ? `(${yUnit})` : ""}`, 0, 0);
        ctx.restore();

    }, [data, title, xLabel, yLabel, xUnit, yUnit, color]);

    return (
        <canvas
            ref={canvasRef}
            width={500} // Higher resolution base
            height={350}
            className="w-full h-full rounded-xl bg-slate-900 border border-slate-700 shadow-sm"
        />
    );
}
