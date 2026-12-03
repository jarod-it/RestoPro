<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('products', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('company_id')->constrained('users')->cascadeOnDelete();
            $table->string('name');
            $table->unsignedInteger('quantity')->default(0);
            // Les montants sont stockes en centimes: un flottant ne represente
            // pas 19,99 exactement et la derive se voit des la premiere somme.
            $table->unsignedInteger('purchase_price_cents')->default(0);
            $table->unsignedInteger('selling_price_cents')->default(0);
            $table->timestamps();

            // L'inventaire se lit par date d'entree, c'est le tri par defaut.
            $table->index(['company_id', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
