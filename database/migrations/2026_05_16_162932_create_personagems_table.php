<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('personagens', function (Blueprint $table) {
            $table->id();
            $table->foreignId('campanha_id')->constrained()->onDelete('cascade');
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('nome');
            $table->string('raca');
            $table->string('classe');
            $table->integer('nivel')->default(1);
            
            // Atributos base (D&D 5e)
            $table->integer('forca')->default(10);
            $table->integer('destreza')->default(10);
            $table->integer('constituicao')->default(10);
            $table->integer('inteligencia')->default(10);
            $table->integer('sabedoria')->default(10);
            $table->integer('carisma')->default(10);
            
            $table->integer('hp_max')->default(10);
            $table->integer('hp_atual')->default(10);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('personagens');
    }
};