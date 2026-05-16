// resources/js/Pages/CampanhasLobby.jsx
import React, { useState } from 'react';
import { Link } from '@inertiajs/react';

export default function CampanhasLobby() {
    // Estados simulados para os modais de ação
    const [modalCriarAberto, setModalCriarAberto] = useState(false);
    const [modalEntrarAberto, setModalEntrarAberto] = useState(false);
    
    // Dados simulados de campanhas (Substituídos por dados do banco no futuro)
    const campanhasMestre = [
        { id: 1, nome: "O Destino de Durosh", sistema: "D&D 5ª Edicao", jogadores: 4, tema: "fantasy" },
        { id: 2, nome: "Neon Overdrive 2077", sistema: "Cyberpunk Red", jogadores: 3, tema: "cyberpunk" }
    ];

    const campanhasJogador = [
        { id: 3, nome: "As Cronicas de Icewind", mestre: "Carlos_DM", sistema: "D&D 5ª Edicao" }
    ];

    return (
        <div className="min-h-screen bg-[#080b11] text-slate-200 font-sans antialiased pb-20">
            
            {/* BARRA SUPERIOR DE PERFIL */}
            <nav className="border-b border-slate-800/80 bg-[#0d1321]/90 px-10 py-6 flex justify-between items-center shadow-lg">
                <div>
                    <span className="text-xs font-bold text-amber-500 uppercase tracking-widest block mb-1">Bem-vindo de volta</span>
                    <h1 className="text-2xl font-bold text-white tracking-tight">Painel de Campanhas</h1>
                </div>
                <div className="flex items-center gap-4 bg-slate-900 px-4 py-2 rounded-xl border border-slate-800 text-sm">
                    <span className="text-slate-400">Usuario:</span>
                    <span className="text-amber-400 font-bold">Mestre_Rafael</span>
                </div>
            </nav>

            {/* AREA PRINCIPAL CONFIGURADA EM GRID AMPLO */}
            <div className="max-w-[1600px] mx-auto p-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
                
                {/* COLUNA ESQUERDA: AS CAMPANHAS ONDE VOCÊ É O MESTRE */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                        <div>
                            <h2 className="text-xl font-bold text-white tracking-wide">Minhas Campanhas (Como Mestre)</h2>
                            <p className="text-xs text-slate-500 mt-0.5">Mesas criadas e gerenciadas por voce (RN-002)</p>
                        </div>
                        <button 
                            type="button"
                            onClick={() => setModalCriarAberto(true)}
                            className="bg-amber-500 hover:bg-amber-400 text-slate-950 text-sm font-bold px-4 py-2.5 rounded-xl shadow-lg transition-all active:scale-95"
                        >
                            + Criar Nova Campanha
                        </button>
                    </div>

                    {/* LISTA DE MESAS COMO MESTRE */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {campanhasMestre.map((c) => (
                            <div key={c.id} className="bg-[#0e1420] border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between group hover:border-slate-700 transition-all">
                                <div>
                                    <div className="flex justify-between items-start mb-3">
                                        <span className={`text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded border ${c.tema === 'cyberpunk' ? 'bg-cyan-950/40 text-cyan-400 border-cyan-900/40' : 'bg-amber-950/40 text-amber-400 border-amber-900/40'}`}>
                                            {c.tema === 'cyberpunk' ? 'Cyberpunk' : 'Fantasia'}
                                        </span>
                                        <span className="text-xs text-slate-500">{c.jogadores} Jogadores</span>
                                    </div>
                                    <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors">{c.nome}</h3>
                                    <p className="text-xs text-slate-400 mt-1">Sistema: {c.sistema}</p>
                                </div>
                                
                                {/* BOTÃO CORRIGIDO: ENTRAR USANDO ROTA INERTIA SPA */}
                                <Link 
                                    href={`/campanha/${c.id}/mestre`}
                                    method="get"
                                    as="button"
                                    className="mt-6 w-full bg-slate-900 hover:bg-slate-950 text-slate-200 text-xs font-semibold py-3 rounded-xl border border-slate-800 transition-colors text-center block"
                                >
                                    Abrir Painel do Mestre →
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>

                {/* COLUNA DIREITA: JOGADOR & CONVITES */}
                <div className="space-y-6">
                    <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                        <div>
                            <h2 className="text-xl font-bold text-white tracking-wide">Como Jogador</h2>
                            <p className="text-xs text-slate-500 mt-0.5">Mesas onde voce controla um heroi</p>
                        </div>
                        <button 
                            type="button"
                            onClick={() => setModalEntrarAberto(true)}
                            className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold px-4 py-2 rounded-xl border border-slate-700 transition-colors"
                        >
                            Entrar com Codigo
                        </button>
                    </div>

                    {/* LISTA DE MESAS COMO JOGADOR */}
                    <div className="space-y-4">
                        {campanhasJogador.map((c) => (
                            <div key={c.id} className="bg-[#0e1420]/60 border border-slate-800/80 rounded-2xl p-5 shadow-lg flex justify-between items-center group hover:border-slate-700 transition-all">
                                <div>
                                    <h3 className="text-base font-semibold text-slate-200 group-hover:text-amber-500 transition-colors">{c.nome}</h3>
                                    <p className="text-xs text-slate-500 mt-1">Mestre: <span className="text-slate-400">{c.mestre}</span> | {c.sistema}</p>
                                </div>
                                
                                {/* BOTÃO CORRIGIDO: ENTRAR COMO PLAYER SPA */}
                                <Link 
                                    href={`/campanha/${c.id}/jogar`}
                                    method="get"
                                    as="button"
                                    className="bg-slate-900 hover:bg-slate-950 border border-slate-800 px-4 py-2 rounded-xl text-xs font-medium transition-colors text-center"
                                >
                                    Jogar
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>

            </div>

            {/* MODAL: CRIAR CAMPANHA (FANTASIA / CYBERPUNK) */}
            <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ${modalCriarAberto ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
                <div onClick={() => setModalCriarAberto(false)} className="absolute inset-0 bg-black/80 backdrop-blur-sm"></div>
                <div className={`bg-[#0d1321] border border-slate-800 rounded-3xl p-8 max-w-md w-full shadow-2xl relative z-10 transition-all duration-300 transform ${modalCriarAberto ? 'scale-100' : 'scale-95'}`}>
                    <h3 className="text-lg font-bold text-white mb-4">Fundar Nova Campanha</h3>
                    
                    <div className="space-y-4 text-left">
                        <div>
                            <label className="text-xs font-bold uppercase text-slate-500 block mb-1.5">Nome da Campanha</label>
                            <input type="text" placeholder="Ex: A Vinganca de Durosh" className="w-full bg-slate-950/40 border border-slate-800 rounded-xl p-3 text-sm focus:outline-none focus:border-amber-500 text-slate-200" />
                        </div>
                        <div>
                            <label className="text-xs font-bold uppercase text-slate-500 block mb-1.5">Sistema de Regras</label>
                            <input type="text" placeholder="Ex: D&D 5e ou Cyberpunk Red" className="w-full bg-slate-950/40 border border-slate-800 rounded-xl p-3 text-sm focus:outline-none focus:border-amber-500 text-slate-200" />
                        </div>
                        <div>
                            <label className="text-xs font-bold uppercase text-slate-500 block mb-1.5">Identidade Visual Base (RN-006)</label>
                            <select className="w-full bg-slate-950/40 border border-slate-800 rounded-xl p-3 text-sm focus:outline-none focus:border-amber-500 text-slate-200 cursor-pointer">
                                <option value="fantasy">Tema Fantasia Medieval</option>
                                <option value="cyberpunk">Tema Cyberpunk Neon</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex gap-3 mt-8">
                        <button type="button" onClick={() => setModalCriarAberto(false)} className="w-1/2 bg-slate-900 text-slate-400 font-semibold py-3 rounded-xl text-sm border border-slate-800">Cancelar</button>
                        <button type="button" onClick={() => setModalCriarAberto(false)} className="w-1/2 bg-amber-500 text-slate-950 font-bold py-3 rounded-xl text-sm shadow-md">Criar Mesa</button>
                    </div>
                </div>
            </div>

            {/* MODAL: ENTRAR COM CÓDIGO */}
            <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ${modalEntrarAberto ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
                <div onClick={() => setModalEntrarAberto(false)} className="absolute inset-0 bg-black/80 backdrop-blur-sm"></div>
                <div className={`bg-[#0d1321] border border-slate-800 rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl relative z-10 transition-all duration-300 transform ${modalEntrarAberto ? 'scale-100' : 'scale-95'}`}>
                    <h3 className="text-lg font-bold text-white mb-2">Entrar em uma Mesa</h3>
                    <p className="text-xs text-slate-500 mb-6">Insira o token/codigo fornecido pelo seu Mestre.</p>
                    
                    <input type="text" placeholder="CAMP-XXXX-XXXX" className="w-full bg-slate-950/40 border border-slate-800 rounded-xl p-3 text-center text-sm uppercase font-mono tracking-widest focus:outline-none focus:border-amber-500 text-slate-200 mb-6" />

                    <div className="flex gap-2">
                        <button type="button" onClick={() => setModalEntrarAberto(false)} className="w-1/2 bg-slate-900 text-slate-400 font-semibold py-3 rounded-xl text-sm border border-slate-800">Cancelar</button>
                        <button type="button" onClick={() => setModalEntrarAberto(false)} className="w-1/2 bg-amber-500 text-slate-950 font-bold py-3 rounded-xl text-sm">Validar Token</button>
                    </div>
                </div>
            </div>

        </div>
    );
}