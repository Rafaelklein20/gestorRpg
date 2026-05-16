<?php

use App\Http\Controllers\DashboardMestreController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\CampanhaController; // <--- Importação Corrigida aqui
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/home', function () {
    return Inertia::render('CampanhasLobby');
})->middleware(['auth', 'verified'])->name('campanhasLobby');

Route::get('/personagem/criar', function () {
    return inertia('Personagem/Criar');
})->name('personagem.criar');

// GRUPO DE ROTAS DA CAMPANHA (Apontando para o nome exato do seu controller em português)
Route::middleware(['auth'])->group(function () {
    Route::get('/campanha/{id}/mestre', [CampanhaController::class, 'painelMestre'])->name('campanha.mestre');
    Route::get('/campanha/{id}/jogar', [CampanhaController::class, 'painelPlayer'])->name('campanha.player');
});

Route::middleware('auth')->group(function () {
    Route::resource('/mestre', DashboardMestreController::class);
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';