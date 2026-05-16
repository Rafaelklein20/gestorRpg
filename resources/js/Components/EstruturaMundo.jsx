// resources/js/Components/EstruturaMundo.jsx
import React, { useState } from 'react';
import ModalCodexDetalhes from './ModalCodexDetalhes';
import ModalInputSimples from './ModalInputSimples';
import LinhaCodexItem from './LinhaCodexItem';

export default function EstruturaMundo({ cargoUsuario }) {
    const [modalCodexAberto, setModalCodexAberto] = useState(false);
    const [modalSubtopicoAberto, setModalSubtopicoAberto] = useState(false);
    const [noSelecionado, setNoSelecionado] = useState(null);
    const [idPaiParaNovoSubtopico, setIdPaiParaNovoSubtopico] = useState(null);
    const [nosExpandidos, setNosExpandidos] = useState(new Set([1, 2, 3]));

    const [loreNodes, setLoreNodes] = useState([
        { 
            id: 1, tipo: 'Mundo', nome: 'Durosh', descricao: 'Mundo antigo cindido por magia.', imagens: [], secreto: false,
            subNodes: [
                { 
                    id: 2, tipo: 'Continente', nome: 'Valenor', descricao: 'Continente central.', imagens: [], secreto: false,
                    subNodes: [
                        {
                            id: 3, tipo: 'Reino', nome: 'Valência', descricao: 'Um reino próspero.', imagens: [], secreto: false,
                            subNodes: [
                                { id: 4, tipo: 'Cidade', nome: 'Ponta da Areia', descricao: 'Cidade portuária.', imagens: [], secreto: false },
                                { id: 5, tipo: 'Ponto de Interesse', nome: 'Torre Macabra', descricao: 'Antiga torre abandonada.', imagens: [], secreto: true }
                            ]
                        }
                    ]
                }
            ]
        }
    ]);

    const alterarPropriedadeRecursiva = (nodes, idAlvo, callback) => {
        return nodes.map(n => {
            if (n.id === idAlvo) return callback(n);
            if (n.subNodes) return { ...n, subNodes: alterarPropriedadeRecursiva(n.subNodes, idAlvo, callback) };
            return n;
        });
    };

    const toggleExpandirNo = (e, id) => {
        e.stopPropagation();
        const proximos = new Set(nosExpandidos);
        proximos.has(id) ? proximos.delete(id) : proximos.add(id);
        setNosExpandidos(proximos);
    };

    // Renderização com filtro em cascata rigoroso
    const renderizarLore = (nodes, paiSecreto = false) => {
        return nodes.map(node => {
            const herdaSecreto = node.secreto || paiSecreto;
            
            // SE O USUÁRIO FOR PLAYER E O NÓ FOR SECRETO, PROIBIDO EXIBIR
            if (cargoUsuario === 'player' && herdaSecreto) return null;

            const temFilhos = node.subNodes && node.subNodes.length > 0;
            const estaExpandido = nosExpandidos.has(node.id);

            return (
                <div key={node.id} className="pl-3 border-l border-slate-800/60 my-1">
                    <LinhaCodexItem 
                        nome={node.nome}
                        badge={node.tipo}
                        secreto={node.secreto}
                        cargoUsuario={cargoUsuario}
                        estaExpandido={estaExpandido}
                        temFilhos={temFilhos}
                        onToggleExpandir={(e) => toggleExpandirNo(e, node.id)}
                        onInspecionar={() => { setNoSelecionado(node); setModalCodexAberto(true); }}
                        onToggleSegredo={(e) => {
                            e.stopPropagation();
                            setLoreNodes(alterarPropriedadeRecursiva(loreNodes, node.id, n => ({ ...n, secreto: !n.secreto })));
                        }}
                        onAdicionarFilho={(e) => {
                            e.stopPropagation();
                            setIdPaiParaNovoSubtopico(node.id);
                            setModalSubtopicoAberto(true);
                        }}
                    />
                    {temFilhos && estaExpandido && <div className="mt-0.5">{renderizarLore(node.subNodes, herdaSecreto)}</div>}
                </div>
            );
        });
    };

    return (
        <div className="bg-rpgCard border border-slate-800/60 rounded-rpgRadius p-8 shadow-2xl h-fit">
            <div className="mb-6 border-b border-slate-800 pb-4 select-none">
                <h2 className="text-base font-bold text-rpgMuted uppercase tracking-widest">Estrutura do Mundo</h2>
                <p className="text-xs text-slate-500 mt-0.5">Gerenciamento de ramificacao e cenario geografico</p>
            </div>

            <div className="mt-4 select-none">{renderizarLore(loreNodes)}</div>

            {noSelecionado && (
                <ModalCodexDetalhes 
                    isOpen={modalCodexAberto} 
                    onClose={() => setModalCodexAberto(false)} 
                    cargoUsuario={cargoUsuario}
                    subtitulo={`Codex Iluminado • ${noSelecionado.tipo}`} 
                    nome={noSelecionado.nome}
                    descricaoInicial={noSelecionado.descricao} 
                    imagensIniciais={noSelecionado.imagens}
                    onSalvar={(dados) => {
                        setLoreNodes(alterarPropriedadeRecursiva(loreNodes, noSelecionado.id, n => ({ ...n, ...dados })));
                        setModalCodexAberto(false);
                    }}
                />
            )}

            <ModalInputSimples 
                isOpen={modalSubtopicoAberto} 
                onClose={() => setModalSubtopicoAberto(false)}
                title="Novo Subtopico" 
                placeholder="Nome do local..."
                onConfirm={(nome) => {
                    setLoreNodes(alterarPropriedadeRecursiva(loreNodes, idPaiParaNovoSubtopico, n => ({
                        ...n, subNodes: [...(n.subNodes || []), { id: Date.now(), tipo: 'Subtopico', nome, descricao: '', imagens: [], subNodes: [], secreto: false }]
                    })));
                    setNosExpandidos(new Set([...nosExpandidos, idPaiParaNovoSubtopico]));
                    setModalSubtopicoAberto(false);
                }}
            />
        </div>
    );
}
