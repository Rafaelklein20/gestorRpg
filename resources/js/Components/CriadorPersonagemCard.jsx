// resources/js/Components/CriadorPersonagemCard.jsx
import React from 'react';

export default function CriadorPersonagemCard() {
    return (
        <div className="bg-rpgCard border border-slate-800 rounded-2xl p-8 shadow-2xl">
            <div className="mb-6">
                <h2 className="text-base font-bold text-slate-400 uppercase tracking-widest">Criador de Personagens</h2>
                <p className="text-xs text-slate-500 mt-0.5">Ferramenta interna de distribuição de atributos, proficiências e raças baseada na 5e.</p>
            </div>
            
            <div className="p-6 bg-rpgCardHover border border-slate-800/60 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 group hover:border-rpgAccentHover transition-all cursor-pointer">
                <div>
                    <span className="text-xs font-bold text-rpgAccent/80 uppercase font-mono block mb-1">Mecânica Integrada</span>
                    <h4 className="text-base font-semibold text-rpgText">Lançar Nova Ficha de Jogador</h4>
                    <p className="text-xs text-rpgMuted mt-1">Métodos oficiais Point Buy (Compra de Pontos com 27 pts) e Standard Array.</p>
                </div>
                <button className="bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs px-4 py-2.5 rounded-lg border border-slate-700 transition-colors">
                    Abrir Criador
                </button>
            </div>
        </div>
    );
}