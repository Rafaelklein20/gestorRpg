import React, { useState } from 'react';
import { Head } from '@inertiajs/react';
import FichaDeD5e from '@/Components/Fichas/FichaDeD5e';
import FichaCyberpunk2020 from '@/Components/Fichas/FichaCyberpunk';

export default function Criar() {
    const [passo, setPasso] = useState('selecao'); 
    const [sistema, setSistema] = useState(null);

    return (
        <div className="min-h-screen bg-[#050505] text-[#e2d5c5] font-serif overflow-hidden">
            <Head title="Nexus Character Forge" />

            <nav className="bg-[#0a0a0a] border-b border-[#2a241e] px-10 py-4 flex justify-between items-center sticky top-0 z-50">
                <button 
                    onClick={() => passo === 'formulario' ? setPasso('selecao') : window.history.back()} 
                    className="text-[#85705a] hover:text-[#d4af37] transition-colors text-[10px] font-black uppercase tracking-[0.2em]"
                >
                    ← {passo === 'formulario' ? 'Trocar Sistema' : 'Sair'}
                </button>
                <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#d4af37] shadow-[0_0_8px_#d4af37]"></div>
                    <h1 className="text-white font-black uppercase tracking-[0.3em] text-[10px] italic">Nexus Forge</h1>
                </div>
                <div className="w-20"></div>
            </nav>

            <main className="max-w-[1200px] mx-auto p-10 flex items-center justify-center min-h-[calc(100vh-100px)]">
                {passo === 'selecao' ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-4xl animate-in fade-in zoom-in duration-500">
                        <button onClick={() => {setSistema('ded'); setPasso('formulario');}} 
                            className="group relative p-16 bg-[#0d0c0b] border border-[#2a241e] rounded-sm hover:border-[#d4af37] transition-all overflow-hidden text-center">
                            <span className="block text-2xl font-black uppercase tracking-[0.4em] text-[#85705a] group-hover:text-[#d4af37] mb-2">Fantasia</span>
                            <span className="text-[10px] uppercase text-[#3a322a] block">Dungeons & Dragons 5E</span>
                        </button>
                        <button onClick={() => {setSistema('cyberpunk'); setPasso('formulario');}} 
                            className="group relative p-16 bg-[#0d0c0b] border border-[#2a241e] rounded-sm hover:border-cyan-500 transition-all text-center">
                            <span className="block text-2xl font-black uppercase tracking-[0.4em] text-[#85705a] group-hover:text-cyan-500 mb-2 text-slate-700">Cyberpunk</span>
                            <span className="text-[10px] uppercase text-[#3a322a] block">Protocolo 2020</span>
                        </button>
                    </div>
                ) : (
                    <div className="w-full">
                        {sistema === 'cyberpunk' ? <FichaCyberpunk2020 /> : <FichaDeD5e />}
                    </div>
                )}
            </main>
        </div>
    );
}