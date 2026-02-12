export default function SectionBox({ title, children, className = "" }) {
    return (
        <div className={`bg-slate-900/80 border border-purple-500/40 rounded-xl p-6 shadow-lg backdrop-blur-md ${className}`}>
            {title && (
                <h3 className="text-lg font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                    {title}
                </h3>
            )}
            {children}
        </div>
    );
}
