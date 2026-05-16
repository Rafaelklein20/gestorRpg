// resources/js/Components/SeletorCargo.jsx
import React from 'react';

export default function SeletorCargo({ cargoUsuario, setCargoUsuario, titulo, descricao }) {
    return (
        <div className="flex justify-between items-center mb-6 border-b border-slate-800 pb-4 select-none">
            <div>
                <h2 className="text-base font-bold text-rpgMuted uppercase tracking-widest">{titulo}</h2>
                <p className="text-xs text-slate-500 mt-0.5">{descricao}</p>
            </div>
            <select 
                value={cargoUsuario} 
                onChange={(e) => setCargoUsuario(e.target.value)} 
                className="bg-slate-900 border border-slate-800 text-xs rounded p-1 text-slate-400 font-mono focus:outline-none cursor-pointer"
            >
                <option value="mestre">DM View</option>
                <option value="player">Player View</option>
            </select>
        </div>
    );
}