export default function Slider({ label, value, onChange, min, max, step = 1, unit }) {
    return (
        <div className="bg-slate-900 border border-slate-700/50 p-4 rounded-xl flex items-center justify-between gap-4 transition-all hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10">
            <div className="flex-1">
                <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium text-gray-300 uppercase tracking-wide">{label}</span>
                    <span className="text-sm font-bold text-cyan-400 font-mono">
                        {typeof value === 'number' ? value.toFixed(step < 1 ? 1 : 0) : value} {unit}
                    </span>
                </div>
                <input
                    type="range"
                    min={min}
                    max={max}
                    step={step}
                    value={value}
                    onChange={(e) => onChange(Number(e.target.value))}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-500 hover:accent-purple-400 transition-colors"
                />
            </div>
        </div>
    );
}
