<?php

namespace Database\Factories;

use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Product>
 */
class ProductFactory extends Factory
{
    /**
     * @var list<string>
     */
    protected array $items = [
        'Farine T55', 'Huile d olive', 'Beurre doux', 'Saumon frais',
        'Pommes de terre', 'Tomates italiennes', 'Cafe en grains',
        'Vin rouge maison', 'Fromage affine', 'Oeufs calibre moyen',
        'Sirop d erable', 'Boeuf AAA',
    ];

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $purchase = fake()->numberBetween(150, 9000);

        return [
            'company_id' => User::factory()->company(),
            'name' => fake()->unique()->randomElement($this->items),
            'quantity' => fake()->numberBetween(0, 120),
            'purchase_price_cents' => $purchase,
            'selling_price_cents' => (int) round($purchase * fake()->randomFloat(2, 1.2, 2.8)),
        ];
    }

    public function ownedBy(User $company): static
    {
        return $this->state(fn (array $attributes): array => [
            'company_id' => $company->id,
        ]);
    }

    public function outOfStock(): static
    {
        return $this->state(fn (array $attributes): array => ['quantity' => 0]);
    }
}
