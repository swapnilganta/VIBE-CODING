export default function InfoBox({ title, value, unit, color = "text-white" }) {
    return (
        <div className="bg-slate-900/60 border border-slate-700 p-4 rounded-xl flex flex-col justify-center items-center text-center shadow-lg hover:border-purple-500/30 transition-colors">
            <span className="text-xs uppercase tracking-wider text-slate-400 mb-1 font-semibold">{title}</span>
            <div className={`text-2xl font-mono font-bold ${color}`}>
                {value}
                {unit && <span className="text-sm text-slate-500 ml-1">{unit}</span>}
            </div>
        </div>
    );
}
