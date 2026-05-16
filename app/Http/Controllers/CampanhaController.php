<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class CampanhaController extends Controller
{
    // Método disparado quando você entra como Mestre
    public function painelMestre($id)
    {
        // Aqui futuramente você pode buscar os dados reais do banco usando o $id
        
        return Inertia::render('DashboardMestre', [
            'cargoInicial' => 'mestre' // O Laravel define o privilégio aqui
        ]);
    }

    // Método disparado quando o jogador clica para entrar na mesa
    public function painelPlayer($id)
    {
        return Inertia::render('DashboardMestre', [
            'cargoInicial' => 'player' // O jogador recebe restrição total aqui
        ]);
    }
}
