// resources/js/Components/HubSessao.jsx
import React from 'react';

export default function HubSessao() {
    return (
        /* Trocamos border-amber-500 por border-rpgAccent e rounded-2xl por rounded-rpgRadius */
        <div className="p-8 bg-rpgCard border border-rpgAccent/30 rounded-rpgRadius flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-2xl transition-all duration-500">
            <div>
                {/* text-white virou text-rpgText para acompanhar a cor principal do tema */}
                <h2 className="text-xl font-bold text-rpgText tracking-wide">Sessão Pronta para Início</h2>
                <p className="text-sm text-rpgMuted mt-1">Controle de turnos, rodadas e gerenciamento de combate integrado em tempo real.</p>
            </div>
            
            {/* O botão agora usa bg-rpgAccent para mudar de cor de fundo automaticamente */}
            <button className="w-full md:w-auto bg-rpgAccent hover:bg-rpgAccentHover text-slate-950 font-bold px-8 py-4 rounded-rpgRadius text-sm uppercase tracking-widest shadow-lg transition-all active:scale-95 duration-300">
                ⚔️ Iniciar Combate Real-Time
            </button>
        </div>
    );
}