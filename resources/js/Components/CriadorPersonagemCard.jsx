// resources/js/Components/CriadorPersonagemCard.jsx
import React from 'react';
import { router } from '@inertiajs/react'; // Importamos o router diretamente

export default function CriadorPersonagemCard() {
    const navegarParaCriar = () => {
        // Isso força o Inertia a visitar a página manualmente
        router.visit('/personagem/criar');
    };

    return (
        <div className="bg-rpgCard border border-slate-800 rounded-2xl p-8 shadow-2xl">
            <div className="mb-6">
                <h2 className="text-base font-bold text-slate-400 uppercase tracking-widest">Criador de Personagens</h2>
                <p className="text-xs text-slate-500 mt-0.5">Ferramenta interna de distribuição de atributos.</p>
            </div>
            
            <div className="p-6 bg-rpgCardHover border border-slate-800/60 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 group">
                <div>
                    <span className="text-xs font-bold text-rpgAccent/80 uppercase font-mono block mb-1">Mecânica Integrada</span>
                    <h4 className="text-base font-semibold text-rpgText">Lançar Nova Ficha de Jogador</h4>
                </div>
                
                {/* Usamos um botão comum com onClick para garantir que o JS dispare o evento */}
                <button 
                    onClick={navegarParaCriar}
                    className="bg-slate-800 hover:bg-rpgAccent hover:text-slate-950 text-white font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-widest transition-all duration-300 shadow-lg active:scale-95"
                >
                    Criar Agora
                </button>
            </div>
        </div>
    );
}