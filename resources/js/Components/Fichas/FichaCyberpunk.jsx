import React, { useState, useEffect } from 'react';

const CAREER_DATA = {
    'Solo': { special: 'SENTIDO DE COMBATE', skills: ['ARMAS DE FOGO', 'LUTA', 'FURTIVIDADE', 'PERCEPÇÃO', 'ESQUIVA', 'ARREMESSO', 'FACA', 'ARMAS BRANCAS', 'INTIMIDAÇÃO'], salary: [2000, 3000, 4500, 7000, 9000, 12000] },
    'Netrunner': { special: 'INTERFACE', skills: ['PROGRAMAÇÃO', 'ELETRÔNICA', 'CIBERTECNOLOGIA', 'INGLÊS', 'PROJETO DE SISTEMAS', 'REDAÇÃO', 'EDUCAÇÃO', 'CONSERTO AMADOR', 'PERCEPÇÃO'], salary: [1000, 2000, 3000, 5000, 7000, 9000] },
    'Cop': { special: 'AUTORIDADE', skills: ['PERCEPÇÃO', 'INTERROGATÓRIO', 'ARMAS DE FOGO', 'LUTA', 'EDUCAÇÃO', 'ESQUIVA', 'DIREÇÃO', 'LÁBIA', 'CRIMINOLOGIA'], salary: [1000, 1200, 1500, 2500, 4500, 7000] },
    'Corp': { special: 'RECURSOS', skills: ['FINANÇAS', 'ETIQUETA', 'BOLSA DE VALORES', 'LÁBIA', 'PERCEPÇÃO', 'EDUCAÇÃO', 'VESTUÁRIO', 'DIPLOMACIA', 'ESTRATÉGIA'], salary: [1500, 3000, 5000, 9000, 15000, 20000] }
};

const PICKUP_LIST = ["CONDUÇÃO", "ATLETISMO", "CONVENCER", "LABIA", "MÃOS LEVES", "NOTAR", "OCULTAR", "SEGURANÇA", "ESQUIVA", "LUTA"];

export default function FichaCyberpunk2020() {
    const [etapa, setEtapa] = useState(1);
    const [modalCyber, setModalCyber] = useState(false);
    const [attrPool, setAttrPool] = useState(60); // Padrão oficial: Operativos Médios
    const [newCyber, setNewCyber] = useState({ nome: '', hc: '', eb: '' });
    
    const [ficha, setFicha] = useState({
        handle: '', role: 'Solo', idade: '20', ebTotal: 0, ebRestante: 0,
        stats: { INT: 5, REF: 5, TECH: 5, COOL: 5, ATTR: 5, LUCK: 5, MA: 5, BODY: 5, EMP: 5 },
        skills: {},
        pickupSkills: {},
        cyberware: [],
        derived: { btm: -1, save: 5, humanity: 50, curHumanity: 50, pickupPoints: 10, careerPoints: 40 }
    });

    // Sincroniza Skills ao mudar Role
    useEffect(() => {
        const career = CAREER_DATA[ficha.role] || CAREER_DATA['Solo'];
        const skillsBase = { [career.special]: 0 };
        career.skills.forEach(s => skillsBase[s] = 0);
        const pickupBase = {};
        PICKUP_LIST.forEach(s => pickupBase[s] = 0);

        setFicha(prev => ({ ...prev, skills: skillsBase, pickupSkills: pickupBase }));
    }, [ficha.role]);

    // Cálculos de Atributos Gastos
    const totalStatsGasto = Object.values(ficha.stats).reduce((a, b) => a + b, 0);
    const statsRestantes = attrPool - totalStatsGasto;

    // Lógica de Atualização Global
    useEffect(() => {
        const body = Math.min(Math.max(parseInt(ficha.stats.BODY || 2), 2), 10);
        const emp = Math.min(Math.max(parseInt(ficha.stats.EMP || 2), 2), 10);
        const specialLevel = ficha.skills[CAREER_DATA[ficha.role]?.special] || 0;
        
        const btm = body <= 2 ? 0 : body <= 4 ? -1 : body <= 7 ? -2 : body <= 9 ? -3 : -4;
        const salaryIdx = Math.min(Math.floor(specialLevel / 2), 5);
        const salary = CAREER_DATA[ficha.role]?.salary[salaryIdx] || 1000;
        
        const totalEb = ficha.cyberware.reduce((acc, item) => acc + (parseInt(item.eb) || 0), 0);
        const totalHC = ficha.cyberware.reduce((acc, item) => acc + (parseInt(item.hc) || 0), 0);

        setFicha(prev => ({
            ...prev,
            ebTotal: salary,
            ebRestante: salary - totalEb,
            derived: {
                ...prev.derived,
                btm, save: body,
                humanity: emp * 10,
                curHumanity: (emp * 10) - totalHC,
                pickupPoints: (parseInt(prev.stats.INT) + parseInt(prev.stats.REF)) - Object.values(prev.pickupSkills).reduce((a,b)=>a+b, 0)
            }
        }));
    }, [ficha.stats, ficha.skills, ficha.cyberware, ficha.role]);

    const updateSkill = (name, delta, type) => {
        const isCareer = type === 'career';
        const skillKey = isCareer ? 'skills' : 'pickupSkills';
        const pointsKey = isCareer ? 'careerPoints' : 'pickupPoints';
        const currentLevel = ficha[skillKey][name] || 0;

        if (delta > 0 && (ficha.derived[pointsKey] <= 0 || currentLevel >= 10)) return;
        if (delta < 0 && currentLevel <= 0) return;

        setFicha(prev => ({
            ...prev,
            [skillKey]: { ...prev[skillKey], [name]: currentLevel + delta },
            derived: { ...prev.derived, [pointsKey]: prev.derived[pointsKey] - delta }
        }));
    };

    const tema = {
        card: "bg-black p-10 border-2 border-cyan-600 shadow-[0_0_60px_rgba(6,182,212,0.1)] w-full max-w-6xl font-mono text-left",
        input: "bg-zinc-950 border border-cyan-900 p-3 text-cyan-400 outline-none focus:border-cyan-500",
        label: "text-[10px] font-black text-cyan-600 uppercase tracking-tighter mb-2 block"
    };

    return (
        <div className="w-full flex flex-col items-center gap-6 pb-20 font-mono">
            <style>{`
                input[type=number]::-webkit-inner-spin-button { display: none; }
                .custom-scroll::-webkit-scrollbar { width: 4px; }
                .custom-scroll::-webkit-scrollbar-thumb { background: #06b6d4; }
            `}</style>

            <div className={tema.card}>
                {etapa === 1 && (
                    <div className="animate-in fade-in space-y-10">
                        <h2 className="text-4xl font-black text-white italic border-l-8 border-cyan-600 pl-6 uppercase tracking-tighter">01. Login_Auth</h2>
                        <div className="grid md:grid-cols-2 gap-10">
                            <div className="space-y-6">
                                <div><label className={tema.label}>Handle (Codinome)</label><input className={tema.input + " w-full font-black uppercase"} value={ficha.handle} onChange={e => setFicha({...ficha, handle: e.target.value})} /></div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div><label className={tema.label}>Função</label>
                                        <select className={tema.input + " w-full font-black"} value={ficha.role} onChange={e => setFicha({...ficha, role: e.target.value})}>
                                            {Object.keys(CAREER_DATA).map(r => <option key={r} value={r}>{r}</option>)}
                                        </select>
                                    </div>
                                    <div><label className={tema.label}>Idade</label><input className={tema.input + " w-full text-center font-black"} value={ficha.idade} onChange={e => setFicha({...ficha, idade: e.target.value})} /></div>
                                </div>
                            </div>
                            <div className="bg-cyan-950/10 p-8 border border-cyan-900/50 flex items-center">
                                <p className="text-[11px] text-cyan-500 font-bold uppercase leading-relaxed italic">SCANNING NETWORK... BIOMETRIC DATA RECOGNIZED. WELCOME TO NIGHT CITY.</p>
                            </div>
                        </div>
                        <div className="flex justify-end"><button onClick={() => setEtapa(2)} className="bg-cyan-600 text-black px-12 py-4 font-black uppercase text-[11px] hover:bg-cyan-400">Attributes Setup {"->"}</button></div>
                    </div>
                )}

                {etapa === 2 && (
                    <div className="animate-in fade-in space-y-12">
                        {/* CONFIGURAÇÃO DO POOL DE PONTOS */}
                        <div className="flex justify-between items-center bg-cyan-950/10 p-6 border border-cyan-900">
                            <div>
                                <h3 className="text-white font-black uppercase italic tracking-tighter">Attribute Configuration</h3>
                                <p className="text-[10px] text-cyan-700 font-bold mt-1 uppercase">Define o total de pontos permitidos pelo seu Mestre.</p>
                            </div>
                            <div className="flex items-center gap-4">
                                <label className="text-[10px] font-black text-cyan-500 uppercase">Total Pool:</label>
                                <input type="number" className="w-20 bg-black border border-cyan-500 p-2 text-center text-white font-black" 
                                    value={attrPool} onChange={e => setAttrPool(parseInt(e.target.value) || 0)} />
                            </div>
                        </div>

                        <div className="grid lg:grid-cols-3 gap-12">
                            {/* ATRIBUTOS */}
                            <div className="space-y-6">
                                <div className="flex justify-between items-end">
                                    <h4 className={tema.label}>Stats (2-10)</h4>
                                    <span className={`text-xl font-black ${statsRestantes < 0 ? 'text-red-500' : 'text-cyan-400'}`}>
                                        {statsRestantes} LEFT
                                    </span>
                                </div>
                                <div className="grid grid-cols-3 gap-3">
                                    {Object.entries(ficha.stats).map(([key, val]) => (
                                        <div key={key} className="bg-zinc-950 border border-cyan-900/40 p-4 text-center hover:border-cyan-500 transition-colors">
                                            <span className="text-[10px] text-cyan-800 block mb-2 font-black tracking-widest">{key}</span>
                                            <input type="number" className="bg-transparent text-3xl font-black text-white text-center w-full outline-none" 
                                                value={val} 
                                                onChange={e => {
                                                    const v = Math.min(Math.max(parseInt(e.target.value) || 2, 2), 10);
                                                    setFicha({...ficha, stats: {...ficha.stats, [key]: v}});
                                                }} />
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* SKILLS CARREIRA */}
                            <div className="space-y-6">
                                <div className="flex justify-between items-end"><h4 className={tema.label}>Career Skills</h4><span className="text-xl font-black text-white">{ficha.derived.careerPoints}</span></div>
                                <div className="space-y-1 h-[350px] overflow-y-auto pr-2 custom-scroll">
                                    {Object.entries(ficha.skills).map(([s, lvl]) => (
                                        <div key={s} className="flex justify-between items-center p-3 border-b border-cyan-900/20 hover:bg-cyan-500/5 transition-all">
                                            <span className="text-[10px] text-zinc-400 font-bold uppercase">{s}</span>
                                            <div className="flex gap-4">
                                                <button onClick={() => updateSkill(s, -1, 'career')} className="text-cyan-700 font-black hover:text-cyan-400">-</button>
                                                <span className="text-white font-black w-4 text-center">{lvl}</span>
                                                <button onClick={() => updateSkill(s, 1, 'career')} className="text-cyan-700 font-black hover:text-cyan-400">+</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* PICKUP SKILLS */}
                            <div className="space-y-6">
                                <div className="flex justify-between items-end"><h4 className={tema.label}>Pickup Skills</h4><span className="text-xl font-black text-white">{ficha.derived.pickupPoints}</span></div>
                                <div className="space-y-1 h-[350px] overflow-y-auto pr-2 custom-scroll">
                                    {PICKUP_LIST.map(s => (
                                        <div key={s} className="flex justify-between items-center p-3 border-b border-cyan-900/20 hover:bg-cyan-500/5 transition-all">
                                            <span className="text-[10px] text-zinc-500 uppercase">{s}</span>
                                            <div className="flex gap-4">
                                                <button onClick={() => updateSkill(s, -1, 'pickup')} className="text-cyan-900 font-black hover:text-cyan-400">-</button>
                                                <span className="text-white font-black w-4 text-center">{ficha.pickupSkills[s] || 0}</span>
                                                <button onClick={() => updateSkill(s, 1, 'pickup')} className="text-cyan-900 font-black hover:text-cyan-400">+</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-between pt-8"><button onClick={() => setEtapa(1)} className="text-cyan-900 font-black uppercase text-xs">Back</button><button onClick={() => setEtapa(3)} className="bg-cyan-600 text-black px-12 py-4 font-black uppercase text-[11px]">Hardware Installs {"->"}</button></div>
                    </div>
                )}

                {/* ETAPA 3: CIBERNÉTICA (MODAL INTEGRADO) */}
                {etapa === 3 && (
                    <div className="animate-in fade-in space-y-10 relative">
                        <div className="flex justify-between items-center border-b border-cyan-900 pb-6">
                            <h2 className="text-3xl font-black text-white italic uppercase tracking-tighter">03. Cyber_Enhancements</h2>
                            <div className="flex gap-10 items-center">
                                <div className="text-right"><span className={tema.label}>Current Credits</span><span className="text-2xl font-black text-white">eb {ficha.ebRestante}</span></div>
                                <button onClick={() => setModalCyber(true)} className="bg-cyan-500 text-black px-8 py-3 font-black uppercase text-[10px] hover:bg-white transition-all">New Hardware</button>
                            </div>
                        </div>

                        {modalCyber && (
                            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-6">
                                <div className="bg-black border-2 border-cyan-500 p-10 w-full max-w-md shadow-[0_0_80px_rgba(6,182,212,0.3)] animate-in zoom-in">
                                    <h3 className="text-cyan-500 font-black uppercase mb-8 italic text-xl tracking-tighter">Cyber-Surgery Request</h3>
                                    <div className="space-y-6">
                                        <div><label className={tema.label}>Model Name</label><input className={tema.input + " w-full uppercase font-black"} value={newCyber.nome} onChange={e => setNewCyber({...newCyber, nome: e.target.value})} placeholder="Ex: KERENZIKOV" /></div>
                                        <div className="grid grid-cols-2 gap-6">
                                            <div><label className={tema.label}>Humanity Cost</label><input type="number" className={tema.input + " w-full text-center font-black"} value={newCyber.hc} onChange={e => setNewCyber({...newCyber, hc: e.target.value})} /></div>
                                            <div><label className={tema.label}>Cost (EB)</label><input type="number" className={tema.input + " w-full text-center font-black"} value={newCyber.eb} onChange={e => setNewCyber({...newCyber, eb: e.target.value})} /></div>
                                        </div>
                                        <div className="flex gap-4 pt-8">
                                            <button onClick={() => setModalCyber(false)} className="flex-1 text-zinc-600 uppercase font-black text-xs">Abort</button>
                                            <button onClick={() => { if(!newCyber.nome) return; setFicha(p => ({...p, cyberware: [...p.cyberware, newCyber]})); setModalCyber(false); setNewCyber({nome:'',hc:'',eb:''}); }} className="flex-1 bg-cyan-600 text-black py-4 font-black uppercase text-xs hover:bg-cyan-400">Install</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="grid md:grid-cols-2 gap-12">
                            <div className="space-y-4">
                                <h4 className={tema.label}>Installed Hardware</h4>
                                <div className="min-h-[300px] border border-cyan-900/30 p-6 bg-zinc-950/50 custom-scroll overflow-y-auto">
                                    {ficha.cyberware.map((c, i) => (
                                        <div key={i} className="flex justify-between items-center py-4 border-b border-cyan-900/10">
                                            <span className="font-black text-cyan-400 italic">{c.nome.toUpperCase()}</span>
                                            <span className="text-[10px] text-zinc-500 font-bold tracking-widest uppercase">HC: {c.hc} // EB {c.eb}</span>
                                        </div>
                                    ))}
                                    {ficha.cyberware.length === 0 && <p className="text-zinc-800 italic uppercase text-[10px]">No implants detected.</p>}
                                </div>
                            </div>
                            <div className="flex flex-col justify-center items-center p-12 bg-cyan-950/5 border border-cyan-900/50 shadow-inner">
                                <span className={tema.label}>Humanity Interface Status</span>
                                <span className={`text-8xl font-black tracking-tighter ${ficha.derived.curHumanity < 10 ? 'text-red-600 animate-pulse' : 'text-white'}`}>{ficha.derived.curHumanity}</span>
                                <div className="w-full bg-zinc-900 h-1 mt-10"><div className="bg-cyan-500 h-full transition-all duration-700" style={{ width: `${Math.max(0, (ficha.derived.curHumanity / (ficha.derived.humanity || 1)) * 100)}%` }}></div></div>
                            </div>
                        </div>
                        <div className="flex justify-between pt-10"><button onClick={() => setEtapa(2)} className="text-cyan-900 font-black uppercase text-xs">Back</button><button onClick={() => setEtapa(5)} className="bg-cyan-600 text-black px-12 py-4 font-black uppercase text-[11px]">Jack In {"->"}</button></div>
                    </div>
                )}

                {/* ETAPA 5: RESUMO FINAL */}
                {etapa === 5 && (
                    <div className="animate-in zoom-in space-y-12 py-10 font-mono text-center">
                        <div className="border-b-4 border-white pb-8 inline-block px-10">
                            <h1 className="text-7xl font-black text-white italic uppercase tracking-tighter" style={{ textShadow: '4px 4px #044' }}>{ficha.handle || 'CITIZEN_00'}</h1>
                            <p className="text-cyan-500 tracking-[1.5em] text-[10px] font-black mt-2 uppercase">{ficha.role} // BIO-SYNC STABLE</p>
                        </div>
                        
                        <div className="grid lg:grid-cols-2 gap-12 text-left mt-10">
                            <div className="p-8 bg-zinc-950 border border-cyan-600 shadow-[10px_10px_0_#022]">
                                <h4 className={tema.label}>Vital Signs / Damage Track</h4>
                                <div className="grid grid-cols-4 gap-6 mt-8">
                                    {['Leve', 'Grave', 'Crítico', 'Mortal'].map(d => (
                                        <div key={d} className="space-y-3">
                                            <span className="text-[9px] text-cyan-800 font-black uppercase italic">{d}</span>
                                            <div className="flex gap-1.5">
                                                {[1,2,3,4].map(x => <div key={x} className="w-5 h-5 border border-cyan-500/50"></div>)}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="grid grid-cols-3 gap-6 mt-10 border-t border-cyan-900 pt-8">
                                    <div><span className={tema.label}>Humanity</span><span className="text-3xl font-black text-white">{ficha.derived.curHumanity}</span></div>
                                    <div><span className={tema.label}>BTM</span><span className="text-3xl font-black text-white">{ficha.derived.btm}</span></div>
                                    <div><span className={tema.label}>Save</span><span className="text-3xl font-black text-white">{ficha.derived.save}</span></div>
                                </div>
                            </div>

                            <div className="p-8 bg-zinc-950 border border-cyan-600 shadow-[10px_10px_0_#022]">
                                <h4 className={tema.label}>Skill_Matrix Active</h4>
                                <div className="grid grid-cols-2 gap-x-12 gap-y-3 mt-4 max-h-[350px] overflow-y-auto custom-scroll pr-4">
                                    {Object.entries({...ficha.skills, ...ficha.pickupSkills}).filter(([_, lvl]) => lvl > 0).map(([s, lvl]) => (
                                        <div key={s} className="flex justify-between border-b border-cyan-900/30 pb-1">
                                            <span className="text-[10px] text-zinc-500 font-bold uppercase">{s}</span>
                                            <span className="text-lg font-black text-white">{lvl}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <button className="w-full bg-white text-black font-black py-10 uppercase tracking-[1em] text-xs hover:bg-cyan-500 transition-all shadow-[15px_15px_0_#000]">Connect to Mainframe</button>
                    </div>
                )}
            </div>
        </div>
    );
}