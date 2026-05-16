import React, { useState, useEffect, useMemo } from 'react';

// --- CONFIGURAÇÕES DE DADOS ---
const CLASSES_DED = {
    'Bárbaro': { dv: 12, magia: false }, 'Bardo': { dv: 8, magia: true }, 
    'Bruxo': { dv: 8, magia: true }, 'Clérigo': { dv: 8, magia: true },
    'Druida': { dv: 8, magia: true }, 'Feiticeiro': { dv: 6, magia: true }, 
    'Guerreiro': { dv: 10, magia: false }, 'Ladino': { dv: 8, magia: false },
    'Mago': { dv: 6, magia: true }, 'Monge': { dv: 8, magia: false }, 
    'Paladino': { dv: 10, magia: true }, 'Patrulheiro': { dv: 10, magia: true }
};

const TODAS_PERICIAS = [
    { n: 'Acrobacia', a: 'DES' }, { n: 'Adestrar Animais', a: 'SAB' }, { n: 'Arcanismo', a: 'INT' },
    { n: 'Atletismo', a: 'FOR' }, { n: 'Atuação', a: 'CAR' }, { n: 'Enganação', a: 'CAR' },
    { n: 'Furtividade', a: 'DES' }, { n: 'História', a: 'INT' }, { n: 'Intimidação', a: 'CAR' },
    { n: 'Intuição', a: 'SAB' }, { n: 'Investigação', a: 'INT' }, { n: 'Medicina', a: 'SAB' },
    { n: 'Natureza', a: 'INT' }, { n: 'Percepção', a: 'SAB' }, { n: 'Persuasão', a: 'CAR' },
    { n: 'Prestidigitação', a: 'DES' }, { n: 'Religião', a: 'INT' }, { n: 'Sobrevivência', a: 'SAB' }
];

export default function FichaDeD5e() {
    const [etapa, setEtapa] = useState(1);
    const [metodoVida, setMetodoVida] = useState('fixo');
    const [ficha, setFicha] = useState({
        nome: '', raca: '', classe: 'Guerreiro', nivel: 1, antecedente: '',
        atributos: { FOR: 10, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 },
        pericias: [], idiomas: '', ferramentas: '', hpMax: 0,
        rp: { personalidade: '', ideais: '', vinculos: '', fraquezas: '', aliados: '', backstory: '' },
        habilidades: [], magias: [] 
    });

    // --- CÁLCULOS ---
    const calcMod = (val) => Math.floor((parseInt(val || 10) - 10) / 2);
    const bonusProf = useMemo(() => Math.ceil(ficha.nivel / 4) + 1, [ficha.nivel]);

    const calcularVida = (metodo = metodoVida) => {
        const dv = CLASSES_DED[ficha.classe]?.dv || 8;
        const modCon = calcMod(ficha.atributos.CON);
        let total = dv + modCon; 

        if (metodo === 'rolar') {
            for (let i = 1; i < ficha.nivel; i++) {
                let roll = Math.floor(Math.random() * dv) + 1;
                while (roll <= 2) roll = Math.floor(Math.random() * dv) + 1;
                total += (roll + modCon);
            }
        } else {
            const media = Math.floor(dv / 2) + 1;
            total += (media + modCon) * (ficha.nivel - 1);
        }
        setFicha(prev => ({ ...prev, hpMax: total }));
        setMetodoVida(metodo);
    };

    useEffect(() => calcularVida(), [ficha.atributos.CON, ficha.nivel, ficha.classe]);

    const updateFicha = (path, value) => {
        const keys = path.split('.');
        if (keys.length > 1) {
            setFicha(prev => ({ ...prev, [keys[0]]: { ...prev[keys[0]], [keys[1]]: value } }));
        } else {
            setFicha(prev => ({ ...prev, [path]: value }));
        }
    };

    const tema = {
        card: "bg-[#0d0c0b] p-8 md:p-12 rounded-sm border border-white/5 shadow-2xl w-full max-w-5xl",
        input: "bg-transparent border border-[#2a241e] rounded-xl p-4 text-[#e2d5c5] outline-none transition-all appearance-none focus:border-[#d4af37]/40",
        select: "bg-[#0d0c0b] border border-[#2a241e] rounded-xl p-4 text-[#e2d5c5] outline-none cursor-pointer appearance-none",
        label: "text-[10px] font-black uppercase tracking-[0.2em] text-[#85705a] mb-2 block",
        btn: "bg-[#d4af37] hover:bg-[#b8962e] text-[#0d0c0b] font-black px-10 py-4 rounded-full uppercase tracking-widest text-[10px] transition-all",
        text: "bg-transparent border border-[#2a241e] rounded-xl p-4 text-[#e2d5c5] h-32 resize-none w-full focus:border-[#d4af37]/40 outline-none"
    };

    return (
        <div className="w-full flex flex-col items-center gap-6 pb-20 overflow-x-hidden">
            {/* CSS PARA ELIMINAR O BRANCO DOS SELECTS E SCROLLS */}
            <style>{`
                input::-webkit-outer-spin-button, input::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
                input[type=number] { -moz-appearance: textfield; }
                *::-webkit-scrollbar { width: 0px; }
                
                /* Estilização do Select e das Options para evitar o fundo branco */
                select { background-image: none; }
                select option {
                    background-color: #0d0c0b !important;
                    color: #e2d5c5 !important;
                    padding: 10px;
                }
                select:focus { border-color: rgba(212, 175, 55, 0.4) !important; }
            `}</style>

            <div className="w-full max-w-5xl flex h-1 gap-2">
                {[1, 2, 3, 4, 5, 6, 7].map(i => (
                    <div key={i} className={`flex-1 transition-all duration-700 ${etapa >= i ? 'bg-[#d4af37]' : 'bg-[#1a1612]'}`} />
                ))}
            </div>

            <div className={tema.card}>
                
                {etapa === 1 && (
                    <div className="animate-in fade-in duration-500 space-y-12 text-left">
                        <div className="flex items-center gap-4"><div className="h-10 w-1.5 bg-[#d4af37]" /><h2 className="text-3xl font-bold text-[#e2d5c5] italic uppercase tracking-tighter">01. Identidade</h2></div>
                        <div className="grid md:grid-cols-2 gap-12">
                            <div className="space-y-8">
                                <div><label className={tema.label}>Nome do Herói</label><input className={`${tema.input} w-full text-xl`} value={ficha.nome} onChange={e => updateFicha('nome', e.target.value)} /></div>
                                <div className="grid grid-cols-2 gap-6">
                                    <div><label className={tema.label}>Classe</label>
                                        <select className={`${tema.select} w-full`} value={ficha.classe} onChange={e => updateFicha('classe', e.target.value)}>
                                            {Object.keys(CLASSES_DED).map(c => <option key={c} value={c}>{c}</option>)}
                                        </select>
                                    </div>
                                    <div><label className={tema.label}>Nível</label>
                                        <select className={`${tema.select} w-full text-center`} value={ficha.nivel} onChange={e => updateFicha('nivel', parseInt(e.target.value))}>
                                            {Array.from({length: 20}, (_, i) => i + 1).map(n => <option key={n} value={n}>Nível {n}</option>)}
                                        </select>
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-8">
                                <div><label className={tema.label}>Raça</label><input className={`${tema.input} w-full`} value={ficha.raca} onChange={e => updateFicha('raca', e.target.value)} /></div>
                                <div><label className={tema.label}>Antecedente</label><input className={`${tema.input} w-full`} value={ficha.antecedente} onChange={e => updateFicha('antecedente', e.target.value)} /></div>
                            </div>
                        </div>
                        <div className="flex justify-end pt-8"><button onClick={() => setEtapa(2)} className={tema.btn}>Atributos →</button></div>
                    </div>
                )}

                {etapa === 2 && (
                    <div className="animate-in fade-in duration-500 text-left">
                        <h2 className="text-2xl font-black text-[#e2d5c5] mb-12 italic uppercase border-l-4 border-[#d4af37] pl-4">02. Atributos</h2>
                        <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
                            {Object.entries(ficha.atributos).map(([key, val]) => (
                                <div key={key} className="bg-black/20 border border-[#2a241e] p-6 rounded-2xl flex flex-col items-center">
                                    <label className={tema.label}>{key}</label>
                                    <input type="number" className="bg-transparent text-5xl font-black text-[#e2d5c5] text-center w-full outline-none" value={val} onChange={e => updateFicha(`atributos.${key}`, e.target.value)} />
                                    <span className="text-[11px] font-black text-[#d4af37] mt-3 uppercase tracking-widest">Mod {calcMod(val) >= 0 ? `+${calcMod(val)}` : calcMod(val)}</span>
                                </div>
                            ))}
                        </div>
                        <div className="flex justify-between mt-12 pt-8 border-t border-white/5"><button onClick={() => setEtapa(1)} className="text-[10px] font-black text-[#5c4d3e] uppercase">Voltar</button><button onClick={() => setEtapa(3)} className={tema.btn}>Perícias →</button></div>
                    </div>
                )}

                {etapa === 3 && (
                    <div className="animate-in fade-in duration-500 text-left space-y-12">
                        <div className="flex justify-between items-end border-b border-[#2a241e] pb-6">
                            <h2 className="text-2xl font-black text-[#e2d5c5] italic uppercase tracking-widest">03. Perícias</h2>
                            <span className="text-[10px] font-black text-[#d4af37] uppercase tracking-[0.3em]">Bônus Proficiência +{bonusProf}</span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-4">
                            {TODAS_PERICIAS.map(p => {
                                const isProf = ficha.pericias.includes(p.n);
                                const total = calcMod(ficha.atributos[p.a]) + (isProf ? bonusProf : 0);
                                return (
                                    <div key={p.n} onClick={() => updateFicha('pericias', isProf ? ficha.pericias.filter(i => i !== p.n) : [...ficha.pericias, p.n])} 
                                        className={`flex items-center justify-between p-4 rounded-xl cursor-pointer border transition-all ${isProf ? 'border-[#d4af37] bg-[#d4af37]/5' : 'border-transparent hover:bg-white/5'}`}>
                                        <div className="flex items-center gap-4"><div className={`w-3 h-3 rounded-sm border ${isProf ? 'bg-[#d4af37] border-[#d4af37]' : 'border-[#3a322a]'}`} /><span className={`text-[11px] font-bold uppercase ${isProf ? 'text-[#e2d5c5]' : 'text-[#85705a]'}`}>{p.n}</span></div>
                                        <span className={`text-2xl font-black ${isProf ? 'text-[#d4af37]' : 'text-[#3a322a]'}`}>{total >= 0 ? `+${total}` : total}</span>
                                    </div>
                                );
                            })}
                        </div>
                        <div className="grid md:grid-cols-2 gap-8">
                            <div><label className={tema.label}>Linguagens</label><textarea className={tema.text} value={ficha.idiomas} onChange={e => updateFicha('idiomas', e.target.value)} /></div>
                            <div><label className={tema.label}>Ferramentas</label><textarea className={tema.text} value={ficha.ferramentas} onChange={e => updateFicha('ferramentas', e.target.value)} /></div>
                        </div>
                        <div className="flex justify-between"><button onClick={() => setEtapa(2)} className="text-[10px] font-black text-[#5c4d3e] uppercase">Voltar</button><button onClick={() => setEtapa(4)} className={tema.btn}>Vitalidade →</button></div>
                    </div>
                )}

                {etapa === 4 && (
                    <div className="animate-in fade-in duration-500 text-left space-y-12">
                        <h2 className="text-2xl font-black text-[#e2d5c5] mb-12 italic uppercase border-l-4 border-[#d4af37] pl-4">04. Vitalidade</h2>
                        <div className="grid md:grid-cols-2 gap-16 items-center">
                            <div className="space-y-6">
                                <button onClick={() => calcularVida('rolar')} className={`w-full p-8 rounded-2xl border text-left transition-all ${metodoVida === 'rolar' ? 'border-[#d4af37] bg-[#d4af37]/5' : 'border-[#2a241e] hover:bg-white/5'}`}>
                                    <span className="block font-black uppercase text-xs text-[#e2d5c5] mb-1 italic">Rolar Dados</span>
                                    <span className="block text-[10px] text-[#5c4d3e] uppercase tracking-widest font-bold font-sans">Regra Nexus: Reroll 1 e 2</span>
                                </button>
                                <button onClick={() => calcularVida('fixo')} className={`w-full p-8 rounded-2xl border text-left transition-all ${metodoVida === 'fixo' ? 'border-[#d4af37] bg-[#d4af37]/5' : 'border-[#2a241e] hover:bg-white/5'}`}>
                                    <span className="block font-black uppercase text-xs text-[#e2d5c5] mb-1 italic">Valor Médio</span>
                                    <span className="block text-[10px] text-[#5c4d3e] uppercase tracking-widest font-bold font-sans">Progressão fixa do livro</span>
                                </button>
                            </div>
                            <div className="flex flex-col items-center bg-black/30 p-12 rounded-[3rem] border border-white/5 shadow-inner">
                                <label className={tema.label}>PV Totais</label>
                                <input type="number" className="bg-transparent text-[10rem] font-black text-[#d4af37] text-center outline-none leading-none w-full" value={ficha.hpMax} onChange={e => updateFicha('hpMax', parseInt(e.target.value) || 0)} />
                                <div className="mt-10 text-center"><span className="text-[14px] font-black text-white italic block uppercase">{ficha.nivel}x D{CLASSES_DED[ficha.classe]?.dv}</span></div>
                            </div>
                        </div>
                        <div className="flex justify-between pt-10 border-t border-white/5"><button onClick={() => setEtapa(3)} className="text-[10px] font-black text-[#5c4d3e] uppercase">Voltar</button><button onClick={() => setEtapa(5)} className={tema.btn}>Essência →</button></div>
                    </div>
                )}

                {etapa === 5 && (
                    <div className="animate-in fade-in duration-500 text-left space-y-8">
                        <h2 className="text-2xl font-black text-[#e2d5c5] mb-12 italic uppercase border-l-4 border-[#d4af37] pl-4">05. Essência</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            {['personalidade', 'ideais', 'vinculos', 'fraquezas'].map(key => (
                                <div key={key}><label className={tema.label}>{key}</label><textarea className={tema.text + " h-24"} value={ficha.rp[key]} onChange={e => updateFicha(`rp.${key}`, e.target.value)} /></div>
                            ))}
                            <div className="md:col-span-2"><label className={tema.label}>Backstory</label><textarea className={tema.text + " h-40"} value={ficha.rp.backstory} onChange={e => updateFicha('rp.backstory', e.target.value)} /></div>
                        </div>
                        <div className="flex justify-between mt-10"><button onClick={() => setEtapa(4)} className="text-[10px] font-black text-[#5c4d3e] uppercase">Voltar</button><button onClick={() => setEtapa(6)} className={tema.btn}>Habilidades →</button></div>
                    </div>
                )}

                {etapa === 6 && (
                    <div className="animate-in fade-in duration-500 text-left space-y-10">
                        <h2 className="text-2xl font-black text-[#e2d5c5] mb-12 italic uppercase border-l-4 border-[#d4af37] pl-4">06. Habilidades</h2>
                        <button onClick={() => setFicha(p => ({ ...p, habilidades: [{ nome: '', desc: '' }, ...p.habilidades] }))} className="w-full py-8 border-2 border-dashed border-[#2a241e] rounded-2xl text-[#5c4d3e] font-black uppercase text-[10px] tracking-widest hover:border-[#d4af37]/40 hover:text-[#d4af37] transition-all">+ Manifestar Talento</button>
                        <div className="space-y-4 max-h-[400px] overflow-y-auto no-scrollbar pr-2">
                            {ficha.habilidades.map((hab, idx) => (
                                <div key={idx} className="p-6 bg-black/20 border border-[#2a241e] rounded-2xl space-y-4">
                                    <div className="flex justify-between">
                                        <input className="bg-transparent text-lg font-black text-[#d4af37] outline-none uppercase tracking-tighter w-full" placeholder="Título da Habilidade" value={hab.nome} onChange={e => {
                                            const n = [...ficha.habilidades]; n[idx].nome = e.target.value; updateFicha('habilidades', n);
                                        }} />
                                        <button onClick={() => updateFicha('habilidades', ficha.habilidades.filter((_, i) => i !== idx))} className="text-red-900 text-[10px] font-bold uppercase">Remover</button>
                                    </div>
                                    <textarea className={tema.text + " h-20 border-none p-0"} placeholder="Descrição..." value={hab.desc} onChange={e => {
                                        const n = [...ficha.habilidades]; n[idx].desc = e.target.value; updateFicha('habilidades', n);
                                    }} />
                                </div>
                            ))}
                        </div>
                        <div className="mt-12 pt-10 border-t border-white/5 flex justify-between items-center">
                            <button onClick={() => setEtapa(5)} className="text-[10px] font-black text-[#5c4d3e] uppercase">Voltar</button>
                            <div className="flex gap-4">
                                <button onClick={() => setEtapa(7)} className="border border-[#2a241e] text-[#85705a] px-8 py-3 rounded-full text-[10px] font-black uppercase hover:border-[#d4af37] hover:text-[#d4af37]">Magias</button>
                                <button className={tema.btn}>Finalizar</button>
                            </div>
                        </div>
                    </div>
                )}

                {etapa === 7 && (
                    <div className="animate-in fade-in duration-500 text-left space-y-8">
                        <h2 className="text-2xl font-black text-[#e2d5c5] mb-12 italic uppercase border-l-4 border-[#d4af37] pl-4">07. Grimório</h2>
                        <button onClick={() => setFicha(p => ({ ...p, magias: [{ nome: '', desc: '', nivel: 0 }, ...p.magias] }))} className="w-full py-8 border-2 border-dashed border-[#2a241e] rounded-2xl text-[#5c4d3e] font-black uppercase text-[10px] tracking-widest hover:border-[#d4af37]/40 hover:text-[#d4af37] transition-all">+ Memorizar Feitiço</button>
                        <div className="space-y-4 max-h-[500px] overflow-y-auto no-scrollbar pr-2">
                            {ficha.magias.map((mag, idx) => (
                                <div key={idx} className="p-6 bg-black/20 border border-[#2a241e] rounded-2xl grid grid-cols-12 gap-4">
                                    <div className="col-span-8"><input className="bg-transparent border-none text-[#e2d5c5] font-bold outline-none w-full" placeholder="Nome da Magia" value={mag.nome} onChange={e => {
                                        const n = [...ficha.magias]; n[idx].nome = e.target.value; updateFicha('magias', n);
                                    }} /></div>
                                    <div className="col-span-3">
                                        <select className="bg-transparent text-[#d4af37] font-bold text-xs outline-none cursor-pointer w-full" value={mag.nivel} onChange={e => {
                                            const n = [...ficha.magias]; n[idx].nivel = e.target.value; updateFicha('magias', n);
                                        }}>
                                            <option value="0">Truque</option>
                                            {[1,2,3,4,5,6,7,8,9].map(n => <option key={n} value={n}>{n}º Círculo</option>)}
                                        </select>
                                    </div>
                                    <button onClick={() => updateFicha('magias', ficha.magias.filter((_, i) => i !== idx))} className="col-span-1 text-red-900 font-bold">×</button>
                                    <div className="col-span-12"><textarea className={tema.text + " h-20 border-none p-0"} placeholder="Descrição..." value={mag.desc} onChange={e => {
                                        const n = [...ficha.magias]; n[idx].desc = e.target.value; updateFicha('magias', n);
                                    }} /></div>
                                </div>
                            ))}
                        </div>
                        <div className="flex justify-between mt-12 pt-10 border-t border-white/5"><button onClick={() => setEtapa(6)} className="text-[10px] font-black text-[#5c4d3e] uppercase">Voltar</button><button className={tema.btn}>Concluir</button></div>
                    </div>
                )}

            </div>
        </div>
    );
}