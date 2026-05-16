// resources/js/Components/ModalCodexDetalhes.jsx
import React, { useState, useEffect } from 'react';

export default function ModalCodexDetalhes({ 
    isOpen, 
    onClose, 
    cargoUsuario, 
    subtitulo, 
    nome, 
    descricaoInicial, 
    imagensIniciais = [], 
    onSalvar 
}) {
    const [textoEdicao, setTextoEdicao] = useState('');
    const [imagens, setImagens] = useState([]);

    // Sempre que o modal abrir com um item novo, atualiza os campos internos
    useEffect(() => {
        setTextoEdicao(descricaoInicial || '');
        setImagens(imagensIniciais || []);
    }, [descricaoInicial, imagensIniciais, isOpen]);

    // Manipula o upload de arquivos locais de imagem
    const handleUploadArquivo = (e) => {
        const arquivos = Array.from(e.target.files);
        if (arquivos.length === 0) return;

        // Cria URLs temporárias na memória do navegador para exibição imediata
        const novasUrls = arquivos.map(file => URL.createObjectURL(file));
        setImagens([...imagens, ...novasUrls]);
    };

    const handleRemoverImagem = (indexParaRemover) => {
        setImagens(imagens.filter((_, index) => index !== indexParaRemover));
    };

    const handleSalvarClick = () => {
        onSalvar({ descricao: textoEdicao, imagens: imagens });
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 transition-all duration-300">
            {/* Cortina de fundo */}
            <div onClick={onClose} className="absolute inset-0 bg-black/90 backdrop-blur-sm"></div>
            
            {/* Corpo do Modal */}
            <div className="bg-[#0d1321] border border-slate-800 rounded-rpgRadius max-w-4xl w-full max-h-[85vh] shadow-2xl relative z-10 transition-all duration-300 transform flex flex-col scale-100">
                
                <button onClick={onClose} className="absolute top-5 right-6 text-rpgMuted hover:text-rpgText text-xs font-mono font-bold z-20 bg-slate-950/80 px-2 py-1 rounded border border-slate-800">
                    [ESC] X
                </button>

                <div className="p-8 overflow-y-auto rpg-scroll flex-1 space-y-6">
                    
                    {/* CABEÇALHO */}
                    <div>
                        <span className="text-xs font-bold font-mono uppercase text-rpgAccent tracking-widest">{subtitulo}</span>
                        <h3 className="text-3xl font-black tracking-tight text-rpgText mt-1">{nome}</h3>
                    </div>

                    {/* GALERIA DE ARTWORKS (Arquivos locais ou URLs) */}
                    {imagens.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                            {imagens.map((imgUrl, idx) => (
                                <div key={idx} className="relative rounded-rpgRadius overflow-hidden border border-slate-800/80 shadow-md group h-48 bg-slate-950">
                                    <img src={imgUrl} alt="Visual Record" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                    {cargoUsuario === 'mestre' && (
                                        <button 
                                            onClick={() => handleRemoverImagem(idx)}
                                            className="absolute top-2 right-2 bg-red-600/90 hover:bg-red-700 text-white font-mono text-[10px] px-2 py-1 rounded shadow-md"
                                        >
                                            Remover
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}

                    {/* SEÇÃO DO MESTRE (EDIÇÃO + FILE PICKER) */}
                    {cargoUsuario === 'mestre' ? (
                        <div className="space-y-6 pt-2">
                            
                            {/* INPUT DE ARQUIVO FÍSICO REAL */}
                            <div className="bg-slate-950/40 p-5 rounded-rpgRadius border border-slate-800/60">
                                <label className="text-xs font-bold uppercase text-rpgMuted block mb-2 font-mono">Upload de Ilustrações (Arquivos de Imagem)</label>
                                <input 
                                    type="file" 
                                    multiple 
                                    accept="image/*"
                                    onChange={handleUploadArquivo}
                                    className="block w-full text-xs text-slate-400
                                        file:mr-4 file:py-2 file:px-4
                                        file:rounded-rpgRadius file:border-0
                                        file:text-xs file:font-semibold
                                        file:bg-slate-800 file:text-rpgText
                                        hover:file:bg-slate-700 file:cursor-pointer"
                                />
                            </div>

                            {/* MANUSCRITO */}
                            <div>
                                <label className="text-xs font-bold uppercase text-rpgMuted block mb-2 font-mono">Manuscrito do Registro</label>
                                <textarea
                                    rows="8"
                                    value={textoEdicao}
                                    onChange={(e) => setTextoEdicao(e.target.value)}
                                    placeholder="Escreva crônicas, anotações de campanha ou segredos..."
                                    className="w-full bg-slate-950/40 border border-slate-800 rounded-rpgRadius p-5 text-base focus:outline-none focus:border-rpgAccent text-rpgText font-sans leading-relaxed resize-none rpg-scroll"
                                />
                            </div>
                            
                            {/* AÇÕES */}
                            <div className="flex gap-4 pt-2">
                                <button onClick={onClose} className="w-1/2 bg-slate-900 text-rpgMuted font-semibold py-3 rounded-rpgRadius text-sm border border-slate-800">Cancelar</button>
                                <button onClick={handleSalvarClick} className="w-1/2 bg-rpgAccent hover:bg-rpgAccentHover text-slate-950 font-bold py-3 rounded-rpgRadius text-sm shadow-md">Salvar Registro</button>
                            </div>
                        </div>
                    ) : (
                        /* SEÇÃO DO JOGADOR */
                        <div className="space-y-4 pt-2">
                            <div className="p-6 bg-slate-950/30 border border-slate-900 rounded-rpgRadius text-lg text-slate-300 leading-relaxed font-sans max-h-96 overflow-y-auto rpg-scroll">
                                {descricaoInicial || <span className="text-slate-600 italic">Nenhum registro público disponível no momento.</span>}
                            </div>
                            <button onClick={onClose} className="w-full bg-slate-900 text-slate-300 font-semibold py-3 rounded-rpgRadius text-sm border border-slate-800">Concluir Leitura</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}