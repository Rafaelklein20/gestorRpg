// resources/js/Components/LinhaCodexItem.jsx
import React from 'react';

export default function LinhaCodexItem({ 
    nome, badge, secreto, cargoUsuario, estaExpandido, temFilhos, onToggleExpandir, onInspecionar, onToggleSegredo, onAdicionarFilho, textoBotaoFilho = "+ Subtopico"
}) {
    if (cargoUsuario === 'player' && secreto) return null;

    return (
        <div className="flex items-center justify-between py-1.5 group/linha rounded-rpgRadius px-2 hover:bg-slate-900/40 transition-all">
            <div onClick={onInspecionar} className="flex-1 flex items-center gap-2 cursor-pointer group">
                <span className="text-rpgAccent font-mono text-xs w-6">
                    {temFilhos && (
                        <button onClick={(e) => { e.stopPropagation(); onToggleExpandir(e); }}>
                            {estaExpandido ? '[-]' : '[+]'}
                        </button>
                    )}
                </span>
                <span className="text-slate-300 group-hover:text-rpgAccent transition-colors duration-300 border-b border-transparent group-hover:border-rpgAccent/30">
                    {nome}
                    {badge && <span className="ml-2 text-[10px] text-rpgMuted font-mono uppercase">[{badge}]</span>}
                    {secreto && (
                        <span className="ml-2 text-[9px] bg-red-950 text-red-500 px-1.5 py-0.5 rounded border border-red-900/40 font-mono">
                            OCULTO
                        </span>
                    )}
                </span>
            </div>

            {cargoUsuario === 'mestre' && (
                <div className="flex items-center gap-2 opacity-0 group-hover/linha:opacity-100 transition-opacity">
                    <button onClick={onToggleSegredo} className={`px-2 py-1 rounded text-[10px] border ${secreto ? 'bg-red-950 text-red-400 border-red-900/40' : 'bg-slate-900 text-slate-400 border-slate-800'}`}>
                        {secreto ? 'Revelar' : 'Ocultar'}
                    </button>
                    {onAdicionarFilho && (
                        <button onClick={onAdicionarFilho} className="bg-rpgAccent/10 text-rpgAccent hover:bg-rpgAccent hover:text-slate-950 px-2.5 py-1 rounded text-xs border border-rpgAccent/20 transition-all">
                            {textoBotaoFilho}
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}