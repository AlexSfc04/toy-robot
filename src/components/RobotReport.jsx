export default function RobotReport({ report }) {
    if (!report) return null;

    return (
        <div className="mt-4 p-4 bg-emerald-900/20 border border-emerald-500/50 rounded-lg shadow-lg animate-pulse">
            <p className="text-emerald-400 font-mono text-sm">
                <span className="font-bold mr-2">📡 STATUS REPORT:</span>
                {report}
            </p>
        </div>
    );
}