// resources/js/Components/ModalInputSimples.jsx
import React, { useState, useEffect } from 'react';

export default function ModalInputSimples({ isOpen, onClose, title, placeholder, onConfirm }) {
    const [valor, setValor] = useState('');

    useEffect(() => {
        if (isOpen) setValor('');
    }, [isOpen]);

    const handleConfirmar = (e) => {
        e.preventDefault();
        if (!valor.trim()) return;
        onConfirm(valor.trim());
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div onClick={onClose} className="absolute inset-0 bg-black/80 backdrop-blur-sm"></div>
            
            <div className="bg-rpgCard border border-slate-800 rounded-rpgRadius p-6 max-w-sm w-full relative z-10 shadow-2xl transition-all scale-100">
                <h3 className="text-base font-bold text-rpgText mb-4 font-mono uppercase tracking-wider">{title}</h3>
                
                <form onSubmit={handleConfirmar} className="space-y-4">
                    <input 
                        type="text"
                        autoFocus
                        value={valor}
                        onChange={(e) => setValor(e.target.value)}
                        placeholder={placeholder}
                        className="w-full bg-slate-950/50 border border-slate-800 rounded-rpgRadius p-3 text-sm text-rpgText focus:outline-none focus:border-rpgAccent transition-all font-sans"
                    />
                    
                    <div className="flex gap-2 justify-end pt-2 text-xs font-semibold">
                        <button 
                            type="button"
                            onClick={onClose} 
                            className="bg-slate-900 border border-slate-800 text-rpgMuted px-4 py-2 rounded-rpgRadius hover:text-rpgText transition-colors"
                        >
                            Cancelar
                        </button>
                        <button 
                            type="submit"
                            className="bg-rpgAccent hover:bg-rpgAccentHover text-slate-950 px-4 py-2 rounded-rpgRadius font-bold transition-all"
                        >
                            Confirmar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}