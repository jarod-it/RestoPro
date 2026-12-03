<?php

namespace Tests\Feature\Company;

use App\Models\Product;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia;
use Tests\TestCase;

class InventoryTest extends TestCase
{
    use RefreshDatabase;

    public function test_a_worker_cannot_reach_the_inventory(): void
    {
        $this->actingAs(User::factory()->worker()->create())
            ->get(route('company.inventory.index'))
            ->assertForbidden();
    }

    public function test_a_company_only_sees_its_own_inventory(): void
    {
        $company = User::factory()->company()->create();
        Product::factory()->count(2)->ownedBy($company)->create();
        Product::factory()->count(3)->create();

        $response = $this->actingAs($company)->get(route('company.inventory.index'));

        $response->assertOk();
        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->component('company/inventory/index')
            ->has('products.data', 2)
            ->where('totals.lines', 2),
        );
    }

    public function test_the_totals_are_computed_over_the_whole_selection(): void
    {
        $company = User::factory()->company()->create();
        Product::factory()->ownedBy($company)->create([
            'quantity' => 10,
            'purchase_price_cents' => 500,
            'selling_price_cents' => 900,
        ]);
        Product::factory()->ownedBy($company)->create([
            'quantity' => 4,
            'purchase_price_cents' => 250,
            'selling_price_cents' => 400,
        ]);

        $response = $this->actingAs($company)->get(route('company.inventory.index'));

        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->where('totals.units', 14)
            ->where('totals.purchase_cents', 6000)
            ->where('totals.selling_cents', 10600),
        );
    }

    public function test_a_company_adds_a_product_with_prices_in_dollars(): void
    {
        $company = User::factory()->company()->create();

        $this->actingAs($company)->post(route('company.inventory.store'), [
            'name' => 'Huile d olive',
            'quantity' => 12,
            'purchase_price' => 18.75,
            'selling_price' => 32.5,
        ])->assertRedirect(route('company.inventory.index'));

        $product = Product::sole();
        $this->assertSame(1875, $product->purchase_price_cents);
        $this->assertSame(3250, $product->selling_price_cents);
        $this->assertSame($company->id, $product->company_id);
    }

    public function test_the_product_payload_is_validated(): void
    {
        $this->actingAs(User::factory()->company()->create())
            ->post(route('company.inventory.store'), [
                'name' => '',
                'quantity' => -3,
                'purchase_price' => 'beaucoup',
                'selling_price' => null,
            ])
            ->assertSessionHasErrors(['name', 'quantity', 'purchase_price', 'selling_price']);

        $this->assertSame(0, Product::count());
    }

    public function test_a_company_cannot_touch_the_inventory_of_another_restaurant(): void
    {
        $company = User::factory()->company()->create();
        $other = Product::factory()->create();

        $this->actingAs($company)
            ->put(route('company.inventory.update', $other), [
                'name' => 'Vole',
                'quantity' => 1,
                'purchase_price' => 1,
                'selling_price' => 2,
            ])
            ->assertForbidden();

        $this->actingAs($company)
            ->delete(route('company.inventory.destroy', $other))
            ->assertForbidden();
    }

    public function test_the_inventory_can_be_filtered_by_name(): void
    {
        $company = User::factory()->company()->create();
        Product::factory()->ownedBy($company)->create(['name' => 'Farine T55']);
        Product::factory()->ownedBy($company)->create(['name' => 'Beurre doux']);

        $response = $this->actingAs($company)
            ->get(route('company.inventory.index', ['search' => 'Farine']));

        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->has('products.data', 1)
            ->where('products.data.0.name', 'Farine T55'),
        );
    }
}
