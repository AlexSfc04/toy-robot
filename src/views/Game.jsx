import { useState } from "react";
import Swal from 'sweetalert2'; 
import Board from "../components/Board";
import CommandInput from "../components/CommandInput";
import RobotReport from "../components/RobotReport";
import { Link } from "react-router-dom";

const DIRECTIONS = ["NORTH", "EAST", "SOUTH", "WEST"];

export default function Game() {
    const [robot, setRobot] = useState(null);
    const [walls, setWalls] = useState([]);
    const [report, setReport] = useState("");

    
    const showToast = (icon, title) => {
        const Toast = Swal.mixin({
            toast: true, position: 'top-end', showConfirmButton: false, timer: 2000,
            background: '#1e293b', color: '#fff'
        });
        Toast.fire({ icon, title });
    };

    const handleCommand = (command) => {
        const parts = command.trim().split(" ");
        const action = parts[0];
        const args = parts[1] ? parts[1].split(",") : [];

        switch (action) {
            case "PLACE_ROBOT":
                const [row, col, facing] = args;
                const r = parseInt(row);
                const c = parseInt(col);
                if (r >= 1 && r <= 5 && c >= 1 && c <= 5 && DIRECTIONS.includes(facing)) {
                    setRobot({ row: r, col: c, facing });
                    showToast('success', 'Robot Desplegado');
                } else {
                    Swal.fire({
                        icon: 'error', title: 'Coordenadas Inválidas',
                        text: 'Asegúrate de que x,y estén entre 1 y 5, y la dirección sea válida.',
                        background: '#1e293b', color: '#fff'
                    });
                }
                break;

            case "PLACE_WALL":
                const [wRow, wCol] = args.map(Number);
                const wallExists = walls.some((w) => w.row === wRow && w.col === wCol);
                const robotThere = robot && robot.row === wRow && robot.col === wCol;

                if (wRow >= 1 && wRow <= 5 && wCol >= 1 && wCol <= 5 && !robotThere && !wallExists) {
                    setWalls([...walls, { row: wRow, col: wCol }]);
                    showToast('success', 'Muro construido');
                } else {
                    Swal.fire({
                        icon: 'warning', title: 'Construcción Bloqueada',
                        text: 'No puedes poner una pared sobre el robot o sobre otra pared.',
                        background: '#1e293b', color: '#fff'
                    });
                }
                break;

            case "MOVE":
                if (!robot) return;
                let { row: mr, col: mc, facing: mf } = robot;
                let newRow = mr;
                let newCol = mc;

                switch (mf) {
                    case "NORTH": newRow = mr + 1; break;
                    case "SOUTH": newRow = mr - 1; break;
                    case "EAST": newCol = mc + 1; break;
                    case "WEST": newCol = mc - 1; break;
                }

                
                if (newRow < 1 || newRow > 5 || newCol < 1 || newCol > 5) {
                    Swal.fire({
                        icon: 'warning', title: '¡Borde detectado!',
                        text: 'El robot no puede salir del área de operaciones.',
                        background: '#1e293b', color: '#fff', timer: 1500, showConfirmButton: false
                    });
                } else if (walls.some((w) => w.row === newRow && w.col === newCol)) {
                    Swal.fire({
                        icon: 'error', title: '¡Colisión!',
                        text: 'Hay un muro en el camino.',
                        background: '#1e293b', color: '#fff', timer: 1500, showConfirmButton: false
                    });
                } else {
                    setRobot({ row: newRow, col: newCol, facing: mf });
                }
                break;

            case "LEFT":
                if (!robot) return;
                setRobot({ ...robot, facing: DIRECTIONS[(DIRECTIONS.indexOf(robot.facing) + 3) % 4] });
                break;

            case "RIGHT":
                if (!robot) return;
                setRobot({ ...robot, facing: DIRECTIONS[(DIRECTIONS.indexOf(robot.facing) + 1) % 4] });
                break;

            case "REPORT":
                if (robot) {
                    const msg = `${robot.row},${robot.col},${robot.facing}`;
                    setReport(msg);
                    Swal.fire({
                        title: 'Posición Actual',
                        html: `<div class="text-2xl">📍 ${robot.row}, ${robot.col} <br/> 🧭 ${robot.facing}</div>`,
                        icon: 'info',
                        background: '#1e293b', color: '#fff', confirmButtonColor: '#6366f1'
                    });
                }
                break;
        }
    };

    return (
        <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center py-10 px-4">
            <h1 className="text-3xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                SISTEMA DE CONTROL
            </h1>

            <div className="flex flex-col lg:flex-row gap-10 items-center justify-center w-full max-w-6xl">
                
                
                <div className="flex flex-col items-center flex-shrink-0">
                <Board robot={robot} walls={walls} />
                <RobotReport report={report} />
                </div>

                <div className="flex flex-col gap-4 w-full max-w-md bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl">
                    
                    <div className="grid grid-cols-3 gap-2 mb-4">
                        <div className="col-start-2">
                            <button onClick={() => handleCommand("MOVE")} className="w-full py-3 bg-indigo-600 rounded-lg hover:bg-indigo-500 font-bold">▲</button>
                        </div>
                        <div className="col-start-1 row-start-2">
                            <button onClick={() => handleCommand("LEFT")} className="w-full py-3 bg-slate-600 rounded-lg hover:bg-slate-500 font-bold">↺</button>
                        </div>
                        <div className="col-start-3 row-start-2">
                            <button onClick={() => handleCommand("RIGHT")} className="w-full py-3 bg-slate-600 rounded-lg hover:bg-slate-500 font-bold">↻</button>
                        </div>
                    </div>

                    <p className="text-sm text-slate-400 border-t border-slate-600 pt-4">
                        Comandos Manuales:
                    </p>
                    <div className="flex gap-2">
                        <button onClick={() => handleCommand("PLACE_ROBOT 1,1,NORTH")} className="text-xs bg-slate-700 px-2 py-1 rounded hover:bg-slate-600">Reset (1,1,N)</button>
                        <button onClick={() => handleCommand("REPORT")} className="text-xs bg-emerald-800 px-2 py-1 rounded hover:bg-emerald-700">Reportar</button>
                    </div>

                    <CommandInput onCommand={handleCommand} />
                    
                    <Link to="/" className="mt-4 text-center text-slate-500 hover:text-white text-sm">
                        ← Volver al Menú
                    </Link>
                </div>
            </div>
        </div>
    );
}