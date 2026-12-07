<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            // Cle du portail d'un restaurant: elle prefixe ses URL de connexion.
            $table->string('access_key', 32)->nullable()->unique()->after('account_type');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropUnique(['access_key']);
            $table->dropColumn('access_key');
        });
    }
};
