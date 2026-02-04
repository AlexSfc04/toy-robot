export default function Board({ robot, walls }) {
    const size = 5;
    const grid = [];

    const getRotationClass = (facing) => {
        switch (facing) {
            case "EAST": return "rotate-90";
            case "SOUTH": return "rotate-180";
            case "WEST": return "-rotate-90";
            default: return "rotate-0";
        }
    };

    for (let r = size; r >= 1; r--) {
        for (let c = 1; c <= size; c++) {
            const isRobot = robot && robot.row === r && robot.col === c;
            const isWall = walls.some((w) => w.row === r && w.col === c);
            const isEvenCell = (r + c) % 2 === 0;

            grid.push(
    <div
        key={`${r}-${c}`}
        
        className={`
            w-[60px] h-[60px] min-w-[60px] aspect-square flex items-center justify-center rounded-sm border relative
            transition-all duration-300 flex-shrink-0
            ${isRobot 
                ? 'bg-indigo-600 border-indigo-400 z-10 shadow-[0_0_15px_rgba(99,102,241,0.6)] scale-110' 
                : isWall 
                    ? 'bg-red-900/60 border-red-500/50' 
                    : isEvenCell 
                        ? 'bg-slate-800 border-slate-700' 
                        : 'bg-slate-700/50 border-slate-600'
            }
                    `}
                >
                    {isRobot && (
                        <span className={`text-3xl filter drop-shadow-lg transform transition-transform duration-300 ${getRotationClass(robot.facing)}`}>
                            🤖
                        </span>
                    )}
                    
                    {isWall && (
                        <span className="text-xl opacity-80">🧱</span>
                    )}

                    {!isRobot && !isWall && (
                        <span className="absolute bottom-0.5 right-1 text-[9px] text-slate-500 opacity-30 select-none">
                            {c},{r}
                        </span>
                    )}
                </div>
            );
        }
    }

    return (
        
        <div className="p-3 bg-slate-900 rounded-2xl shadow-2xl border-2 border-slate-700 w-fit mx-auto">
            
            <div className="flex justify-between items-center mb-3 px-1 border-b border-slate-800 pb-2">
                <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-sm"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500 shadow-sm"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500 shadow-sm"></div>
                </div>
            </div>

            <div className="grid grid-cols-5 gap-1 bg-slate-950 p-1.5 rounded-lg border border-slate-800">
                {grid}
            </div>
        </div>
    );
}