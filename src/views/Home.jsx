import { Link } from "react-router-dom";

export default function Home() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-slate-900 text-white p-4">
            <div className="text-center max-w-2xl">
                <h1 className="text-6xl font-extrabold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
                    TOY ROBOT
                </h1>
                <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                    Bienvenido al simulador. Despliega tu unidad en la matriz 5x5, evita los obstáculos y completa la misión.
                    Demuestra tus habilidades de lógica espacial.
                </p>
                <Link to="/game">
                    <button className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold rounded-full text-lg shadow-lg shadow-indigo-500/30 transform transition hover:scale-105">
                        Iniciar Simulación 🚀
                    </button>
                </Link>
            </div>
            
            <footer className="absolute bottom-4 text-slate-600 text-sm">
                Proyecto hecho con React + Tailwind + Vite
            </footer>
        </div>
    )
}