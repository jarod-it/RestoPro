<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('worker_profiles', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('user_id')->unique()->constrained()->cascadeOnDelete();
            $table->string('headline');
            $table->text('bio');
            $table->string('city');
            $table->decimal('desired_hourly_rate', 5, 2);
            $table->string('availability_type');
            $table->date('available_from');
            $table->date('available_to')->nullable();
            $table->boolean('works_weekdays')->default(true);
            $table->boolean('works_weekends')->default(true);
            $table->unsignedSmallInteger('years_experience')->default(0);
            $table->timestamp('published_at')->nullable();
            $table->timestamps();

            $table->index('city');
            $table->index('availability_type');
            $table->index('published_at');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('worker_profiles');
    }
};
