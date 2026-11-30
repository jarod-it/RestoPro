<?php

namespace Database\Factories;

use App\Enums\ApplicationStatus;
use App\Models\Contract;
use App\Models\ContractApplication;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<ContractApplication>
 */
class ContractApplicationFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => User::factory()->worker(),
            'contract_id' => Contract::factory(),
            'status' => ApplicationStatus::PendingReview,
            'applied_at' => now(),
        ];
    }

    public function withStatus(ApplicationStatus $status): static
    {
        return $this->state(fn (array $attributes): array => [
            'status' => $status,
        ]);
    }
}
