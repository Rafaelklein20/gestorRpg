// resources/js/Pages/DashboardMestre.jsx
import React, { useState, useEffect } from 'react';
import { Link } from '@inertiajs/react';
import EstruturaMundo from '@/Components/EstruturaMundo';
import OrganizacoesPoliticas from '@/Components/OrganizacoesPoliticas';
import HubSessao from '@/Components/HubSessao';
import ListaPersonagens from '@/Components/ListaPersonagens';
import CriadorPersonagemCard from '@/Components/CriadorPersonagemCard';
import ModalDadoVirtual from '@/Components/ModalDadoVirtual';

export default function DashboardMestre({ cargoInicial = 'mestre', idCampanha = 1 }) {
    const [theme, setTheme] = useState('fantasy');
    const [visaoAtual, setVisaoAtual] = useState(cargoInicial);

    // Persistência de Tema
    useEffect(() => {
        const savedTheme = localStorage.getItem('rpg-theme') || 'fantasy';
        setTheme(savedTheme);
    }, []);

    const handleThemeChange = (newTheme) => {
        setTheme(newTheme);
        localStorage.setItem('rpg-theme', newTheme);
    };

    return (
        <div className={`theme-${theme} min-h-screen bg-rpgBg text-rpgText transition-all duration-500 antialiased text-lg pb-10`}>
            <nav className="border-b border-slate-800/80 bg-rpgCard/90 backdrop-blur px-10 py-6 flex justify-between items-center sticky top-0 z-40 shadow-lg">
                <div>
                    <span className="text-xs font-bold text-amber-500 uppercase tracking-widest block mb-1">Campanha Ativa</span>
                    <h1 className="text-2xl font-bold text-white tracking-tight">O Destino de Durosh</h1>
                    <Link href="/home" className="text-xs text-rpgMuted hover:text-rpgText mt-1 inline-block transition-colors">
                        ← Voltar para o Lobby
                    </Link>
                </div>
                
                <div className="flex items-center gap-6">
                    {cargoInicial !== 'player' && (
                        <div className="flex items-center gap-2 bg-slate-950/60 px-3 py-1.5 rounded-xl border border-slate-800/60 shadow-inner">
                            <span className="text-xs font-mono text-slate-500 uppercase tracking-wider mr-1 select-none">Visão:</span>
                            <button
                                onClick={() => setVisaoAtual('mestre')}
                                className={`px-3 py-1.5 text-xs font-mono font-bold rounded-lg border transition-all ${visaoAtual === 'mestre' ? 'bg-amber-500/10 text-amber-400 border-amber-500/30' : 'text-slate-400 border-slate-800/60'}`}
                            >Mestre</button>
                            <button
                                onClick={() => setVisaoAtual('player')}
                                className={`px-3 py-1.5 text-xs font-mono font-bold rounded-lg border transition-all ${visaoAtual === 'player' ? 'bg-red-950/40 text-red-400 border-red-900/30' : 'text-slate-400 border-slate-800/60'}`}
                            >Player</button>
                        </div>
                    )}

                    <div className="flex items-center gap-3 bg-slate-900 p-1.5 rounded-xl border border-slate-800">
                        <button onClick={() => handleThemeChange('fantasy')} className={`text-sm px-4 py-2 rounded-lg transition-all ${theme === 'fantasy' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'text-slate-400'}`}>⚔️ Fantasia</button>
                        <button onClick={() => handleThemeChange('cyberpunk')} className={`text-sm px-4 py-2 rounded-lg transition-all ${theme === 'cyberpunk' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' : 'text-slate-400'}`}>⚡ Cyberpunk</button>
                    </div>
                </div>
            </nav>

            <div className="max-w-[1600px] mx-auto p-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="space-y-10">
                    <EstruturaMundo cargoUsuario={visaoAtual} />
                    <OrganizacoesPoliticas cargoUsuario={visaoAtual} />
                </div>
                <div className="lg:col-span-2 space-y-10">
                    <HubSessao cargoUsuario={visaoAtual} />
                    <ListaPersonagens cargoUsuario={visaoAtual} />
                    <CriadorPersonagemCard cargoUsuario={visaoAtual} />
                </div>
            </div>
            <ModalDadoVirtual theme={theme} />
        </div>
    );
}