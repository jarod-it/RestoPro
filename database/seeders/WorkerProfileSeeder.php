<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\WorkerProfile;
use Illuminate\Database\Seeder;

class WorkerProfileSeeder extends Seeder
{
    public function run(): void
    {
        User::factory()
            ->worker()
            ->count(18)
            ->create()
            ->each(fn (User $worker) => WorkerProfile::factory()->ownedBy($worker)->create());

        User::factory()
            ->worker()
            ->count(3)
            ->create()
            ->each(fn (User $worker) => WorkerProfile::factory()->ownedBy($worker)->unpublished()->create());
    }
}
