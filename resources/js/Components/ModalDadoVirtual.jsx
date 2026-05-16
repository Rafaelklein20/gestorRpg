import React, { useState, useMemo } from 'react';

export default function ModalDadoVirtual({ theme }) {
    const [modalAberto, setModalAberto] = useState(false);
    const [animandoDado, setAnimandoDado] = useState(false);
    const [config, setConfig] = useState({ dado: 'd20', qtd: 1, bonus: 0 });
    
    const [resultado, setResultado] = useState({
        total: null,
        bruto: null,
        bonus: 0,
        individuais: []
    });

    // Otimização: Calcula a fórmula apenas quando as configurações mudam
    const formulaTexto = useMemo(() => {
        const b = parseInt(config.bonus) || 0;
        const sinal = b >= 0 ? '+' : '-';
        return `${config.qtd}${config.dado} ${sinal} ${Math.abs(b)}`;
    }, [config]);

    const rolarDados = () => {
        if (animandoDado) return;
        
        setAnimandoDado(true);
        setResultado(prev => ({ ...prev, total: null }));

        setTimeout(() => {
            const lados = parseInt(config.dado.replace('d', ''));
            const qtd = Math.max(1, parseInt(config.qtd) || 1);
            const bonus = parseInt(config.bonus) || 0;
            
            let somaBruta = 0;
            const novosIndividuais = Array.from({ length: qtd }, () => {
                const valor = Math.floor(Math.random() * lados) + 1;
                somaBruta += valor;
                
                // Formatação de Críticos
                if (lados === 20) {
                    if (valor === 20) return <b className="text-green-500">20</b>;
                    if (valor === 1) return <b className="text-red-500">1</b>;
                }
                return valor;
            });

            setResultado({
                total: somaBruta + bonus,
                bruto: somaBruta,
                bonus: bonus,
                individuais: novosIndividuais
            });
            setAnimandoDado(false);
        }, 600);
    };

    const updateConfig = (field, value) => {
        setConfig(prev => ({ ...prev, [field]: value }));
    };

    return (
        <>
            <button 
                onClick={() => setModalAberto(true)} 
                className={`fixed bottom-8 right-8 z-50 p-4 rounded-full shadow-2xl transition-all active:scale-90 ${theme === 'cyberpunk' ? 'bg-cyan-500' : 'bg-amber-500'}`}
            >
                <span className="text-2xl">🎲</span>
            </button>

            {modalAberto && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 backdrop-blur-sm">
                    <div onClick={() => !animandoDado && setModalAberto(false)} className="absolute inset-0 bg-black/80" />
                    
                    <div className="bg-rpgCard border border-slate-800 p-8 rounded-rpgRadius max-w-md w-full relative z-10 shadow-2xl">
                        <div className="grid grid-cols-3 gap-4 mb-6">
                            {[
                                { label: 'Qtd', field: 'qtd', type: 'number' },
                                { label: 'Dado', field: 'dado', type: 'select', options: ['d4','d6','d8','d10','d12','d20','d100'] },
                                { label: 'Bônus', field: 'bonus', type: 'number' }
                            ].map(input => (
                                <div key={input.field} className="flex flex-col gap-1">
                                    <label className="text-[10px] uppercase text-slate-500 font-bold font-mono">{input.label}</label>
                                    {input.type === 'select' ? (
                                        <select 
                                            value={config[input.field]} 
                                            onChange={e => updateConfig(input.field, e.target.value)}
                                            className="bg-slate-950 border border-slate-800 p-2 rounded text-rpgText font-mono"
                                        >
                                            {input.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                        </select>
                                    ) : (
                                        <input 
                                            type="number" 
                                            value={config[input.field]} 
                                            onChange={e => updateConfig(input.field, e.target.value)}
                                            className="bg-slate-950 border border-slate-800 p-2 rounded text-center text-rpgText font-mono"
                                        />
                                    )}
                                </div>
                            ))}
                        </div>

                        <div className="h-40 flex flex-col items-center justify-center bg-black/60 rounded-xl border border-slate-800 mb-6 shadow-inner">
                            {animandoDado ? (
                                <div className="text-5xl animate-bounce">🎲</div>
                            ) : resultado.total !== null ? (
                                <div className="text-center animate-in fade-in zoom-in duration-300">
                                    <div className="flex items-baseline justify-center gap-2">
                                        <span className="text-6xl font-black text-rpgAccent font-mono">{resultado.total}</span>
                                        <span className="text-xs text-slate-500 font-mono uppercase tracking-widest">Total</span>
                                    </div>
                                    
                                    <div className="mt-3 px-3 py-1 bg-slate-900 rounded-full border border-slate-800 text-[11px] font-mono inline-flex gap-3">
                                        <span>Dados: <b>{resultado.bruto}</b></span>
                                        <span className="text-slate-700">|</span>
                                        <span>Bônus: <b className="text-rpgAccent">{resultado.bonus >= 0 ? `+${resultado.bonus}` : resultado.bonus}</b></span>
                                    </div>

                                    <div className="text-[10px] text-slate-600 mt-2 font-mono italic">
                                        [{resultado.individuais.map((val, i) => <span key={i}>{val}{i < resultado.individuais.length -1 && ', '}</span>)}]
                                    </div>
                                </div>
                            ) : (
                                <div className="text-slate-600 font-mono text-[10px] uppercase tracking-widest">
                                    Fórmula: {formulaTexto}
                                </div>
                            )}
                        </div>

                        <button 
                            onClick={rolarDados}
                            disabled={animandoDado}
                            className={`w-full py-4 rounded-rpgRadius font-bold text-slate-950 uppercase tracking-widest transition-all ${animandoDado ? 'bg-slate-800 opacity-50' : 'bg-rpgAccent hover:brightness-110 active:scale-95'}`}
                        >
                            {animandoDado ? 'Lançando...' : 'Lançar Dados'}
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}