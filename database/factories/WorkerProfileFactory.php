<?php

namespace Database\Factories;

use App\Enums\AvailabilityType;
use App\Models\User;
use App\Models\WorkerProfile;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<WorkerProfile>
 */
class WorkerProfileFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $from = fake()->dateTimeBetween('now', '+2 months');

        return [
            'user_id' => User::factory()->worker(),
            'headline' => fake()->randomElement([
                'Chef de partie, cuisine du marche',
                'Serveur experimente, service du soir',
                'Barman, cocktails et vins nature',
                'Plongeur disponible rapidement',
                'Patissier, desserts a l assiette',
            ]),
            'bio' => fake()->paragraph(3),
            'city' => fake()->randomElement([
                'Montréal', 'Québec', 'Laval', 'Gatineau', 'Longueuil',
                'Sherbrooke', 'Trois-Rivières', 'Lévis',
            ]),
            'desired_hourly_rate' => fake()->randomFloat(2, 16.5, 34),
            'availability_type' => fake()->randomElement(AvailabilityType::cases()),
            'available_from' => $from,
            'available_to' => fake()->boolean(40)
                ? fake()->dateTimeBetween($from, '+8 months')
                : null,
            'works_weekdays' => fake()->boolean(80),
            'works_weekends' => fake()->boolean(70),
            'years_experience' => fake()->numberBetween(0, 18),
            'published_at' => now(),
        ];
    }

    public function unpublished(): static
    {
        return $this->state(fn (array $attributes): array => ['published_at' => null]);
    }

    public function ownedBy(User $worker): static
    {
        return $this->state(fn (array $attributes): array => ['user_id' => $worker->id]);
    }
}
