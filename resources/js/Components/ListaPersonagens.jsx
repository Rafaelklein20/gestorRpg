// resources/js/Components/ListaPersonagens.jsx
import React from 'react';

export default function ListaPersonagens() {
    return (
        <div className="bg-rpgCard border border-slate-800 rounded-2xl p-8 shadow-2xl">
            <div className="flex justify-between items-center mb-6 border-b border-slate-800 pb-4">
                <div>
                    <h2 className="text-base font-bold text-slate-400 uppercase tracking-widest">Personagens na Mesa</h2>
                    <p className="text-xs text-slate-500 mt-0.5">Vínculos de fichas ativos na campanha</p>
                </div>
                <span className="text-sm font-semibold bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800 text-slate-400">4 Heróis Conectados</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 bg-rpgCardHover border border-slate-800/80 rounded-xl flex justify-between items-center hover:border-rpgAccentHover transition-all group">
                    <div>
                        <h3 className="text-base font-semibold text-white group-hover:text-amber-400 transition-colors">Thorin Escudo-de-Carvalho</h3>
                        <p className="text-sm text-slate-500 mt-1">Anão Bárbaro • Nível 5</p>
                    </div>
                    <span className="text-xs text-amber-500 font-medium opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">Ver Ficha →</span>
                </div>

                <div className="p-5 bg-rpgCardHover border border-slate-800/80 rounded-xl flex justify-between items-center hover:border-rpgAccentHover transition-all group">
                    <div>
                        <h3 className="text-base font-semibold text-white group-hover:text-amber-400 transition-colors">Elysia</h3>
                        <p className="text-sm text-slate-500 mt-1">Elfa Maga • Nível 5</p>
                    </div>
                    <span className="text-xs text-amber-500 font-medium opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">Ver Ficha →</span>
                </div>
            </div>
        </div>
    );
}