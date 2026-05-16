// resources/js/Components/OrganizacoesPoliticas.jsx
import React, { useState } from 'react';
import ModalCodexDetalhes from './ModalCodexDetalhes';
import ModalInputSimples from './ModalInputSimples';
import LinhaCodexItem from './LinhaCodexItem';

export default function OrganizacoesPoliticas({ cargoUsuario }) {
    const [modalCodexAberto, setModalCodexAberto] = useState(false);
    const [modalNomeAberto, setModalNomeAberto] = useState(false);
    const [modalCargoAberto, setModalCargoAberto] = useState(false);
    
    const [itemSelecionado, setItemSelecionado] = useState(null);
    const [idOrganizacaoParaNovoMembro, setIdOrganizacaoParaNovoMembro] = useState(null);
    const [nomeTemporarioMembro, setNomeTemporarioMembro] = useState('');
    const [organizacoesExpandidas, setOrganizacoesExpandidas] = useState(new Set([1]));

    const [faccoes, setFaccoes] = useState([
        {
            id: 1, alinhamento: 'Aliados', corAlinhamento: 'text-emerald-400 border-emerald-900/30 bg-emerald-950/10',
            nome: 'Ordem dos Corvos', descricao: 'Sociedade de cavaleiros e magos focados em proteger a coroa.', imagens: [], secreto: false,
            membros: [
                { id: 101, nome: 'Comandante Drake', cargo: 'Grao-Mestre', descricao: 'Lider militar supremo.', imagens: [], secreto: false },
                { id: 102, nome: 'Espiao Rael', cargo: 'Infiltrador', descricao: 'Agente de contra-informacao.', imagens: [], secreto: true }
            ]
        },
        {
            id: 2, alinhamento: 'Neutros', corAlinhamento: 'text-slate-400 border-slate-800 bg-slate-900/40',
            nome: 'Sindicato dos Mercadores', descricao: 'Controladores das rotas de ouro e suprimentos.', imagens: [], secreto: false,
            membros: []
        }
    ]);

    const toggleExpandirFacao = (id) => {
        const proximos = new Set(organizacoesExpandidas);
        proximos.has(id) ? proximos.delete(id) : proximos.add(id);
        setOrganizacoesExpandidas(proximos);
    };

    return (
        <div className="bg-rpgCard border border-slate-800/60 rounded-rpgRadius p-8 shadow-2xl h-fit">
            <div className="mb-6 border-b border-slate-800 pb-4 select-none">
                <h2 className="text-base font-bold text-rpgMuted uppercase tracking-widest">Organizacoes e Crencas</h2>
                <p className="text-xs text-slate-500 mt-0.5">Influencia politica e fichas de integrantes</p>
            </div>

            <div className="space-y-4 select-none">
                {faccoes.map((facao) => {
                    // SE FOR VISÃO DO PLAYER E A FACÇÃO FOR SECRETA, NÃO RENDERIZA NADA
                    if (cargoUsuario === 'player' && facao.secreto) return null;

                    const estaExpandida = organizacoesExpandidas.has(facao.id);
                    const temMembros = facao.membros.length > 0;

                    return (
                        <div key={facao.id} className="space-y-2">
                            <div onClick={() => toggleExpandirFacao(facao.id)} className="bg-slate-950/20 border border-slate-800/60 rounded-rpgRadius p-2 cursor-pointer hover:border-slate-700/60 transition-all">
                                <div className="pl-2 pb-1">
                                    <span className={`text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded border ${facao.corAlinhamento}`}>
                                        {facao.alinhamento}
                                    </span>
                                </div>
                                <LinhaCodexItem 
                                    nome={facao.nome} 
                                    secreto={facao.secreto} 
                                    cargoUsuario={cargoUsuario} 
                                    estaExpandido={estaExpandida} 
                                    temFilhos={temMembros} 
                                    textoBotaoFilho="+ Membro"
                                    onToggleExpandir={() => toggleExpandirFacao(facao.id)}
                                    onInspecionar={(e) => { e.stopPropagation(); setItemSelecionado(facao); setModalCodexAberto(true); }}
                                    onToggleSegredo={() => setFaccoes(faccoes.map(f => f.id === facao.id ? { ...f, secreto: !f.secreto } : f))}
                                    onAdicionarFilho={() => { setIdOrganizacaoParaNovoMembro(facao.id); setModalNomeAberto(true); }}
                                />
                            </div>

                            {estaExpandida && temMembros && (
                                <div className="pl-6 space-y-1.5 border-l border-slate-800/80 ml-5">
                                    {facao.membros.map((membro) => {
                                        // SE FOR VISÃO DO PLAYER E O INTEGRANTE FOR SECRETO, BLOQUEIA EXIBIÇÃO
                                        if (cargoUsuario === 'player' && membro.secreto) return null;

                                        return (
                                            <LinhaCodexItem 
                                                key={membro.id} 
                                                nome={membro.nome} 
                                                badge={membro.cargo} 
                                                secreto={membro.secreto} 
                                                cargoUsuario={cargoUsuario} 
                                                temFilhos={false}
                                                onInspecionar={() => { setItemSelecionado(membro); setModalCodexAberto(true); }}
                                                onToggleSegredo={() => setFaccoes(faccoes.map(f => f.id === facao.id ? {
                                                    ...f, membros: f.membros.map(m => m.id === membro.id ? { ...m, secreto: !m.secreto } : m)
                                                } : f))}
                                            />
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* MODAL DE INSPEÇÃO E EDIT DE DETALHES DO LORE */}
            {modalCodexAberto && itemSelecionado && (
                <ModalCodexDetalhes 
                    isOpen={modalCodexAberto} 
                    onClose={() => setModalCodexAberto(false)} 
                    cargoUsuario={cargoUsuario}
                    subtitulo={itemSelecionado.cargo ? `Dossie • ${itemSelecionado.cargo}` : "Registro de Faccao"} 
                    nome={itemSelecionado.nome}
                    descricaoInicial={itemSelecionado.descricao} 
                    imagensIniciais={itemSelecionado.imagens}
                    onSalvar={(dados) => {
                        setFaccoes(faccoes.map(f => {
                            if (f.id === itemSelecionado.id && !itemSelecionado.cargo) return { ...f, ...dados };
                            return { ...f, membros: f.membros.map(m => m.id === itemSelecionado.id ? { ...m, ...dados } : m) };
                        }));
                        setModalCodexAberto(false);
                    }}
                />
            )}

            {/* FLUXO COMPLETO DE CRIAÇÃO DE NOVOS INTEGRANTES POR ETAPA */}
            <ModalInputSimples 
                isOpen={modalNomeAberto} 
                onClose={() => setModalNomeAberto(false)}
                title="Novo Integrante (Nome)" 
                placeholder="Nome..."
                onConfirm={(nome) => { setNomeTemporarioMembro(nome); setModalNomeAberto(false); setModalCargoAberto(true); }}
            />

            <ModalInputSimples 
                isOpen={modalCargoAberto} 
                onClose={() => setModalCargoAberto(false)}
                title={`Cargo de: ${nomeTemporarioMembro}`} 
                placeholder="Ex: General..."
                onConfirm={(cargoDigitado) => {
                    setFaccoes(faccoes.map(f => f.id === idOrganizacaoParaNovoMembro ? {
                        ...f, membros: [...f.membros, { id: Date.now(), nome: nomeTemporarioMembro, cargo: cargoDigitado, descricao: '', imagens: [], secreto: false }]
                    } : f));
                    setOrganizacoesExpandidas(new Set([...organizacoesExpandidas, idOrganizacaoParaNovoMembro]));
                    setModalCargoAberto(false);
                }}
            />
        </div>
    );
}