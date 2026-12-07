<?php

namespace Tests\Feature;

use App\Models\Contract;
use App\Models\Product;
use App\Models\User;
use App\Models\WorkerProfile;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia;
use Tests\TestCase;

class DashboardTest extends TestCase
{
    use RefreshDatabase;

    public function test_guests_are_redirected_to_the_login_page()
    {
        $response = $this->get(route('dashboard'));
        $response->assertRedirect(route('login'));
    }

    public function test_authenticated_users_can_visit_the_dashboard()
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        $response = $this->get(route('dashboard'));
        $response->assertOk();
    }

    public function test_a_company_reads_a_summary_of_each_of_its_sections(): void
    {
        $company = User::factory()->company()->create();
        Contract::factory()->count(2)->publishedBy($company)->create();
        Contract::factory()->publishedBy($company)->unpublished()->create();
        Product::factory()->count(4)->for($company, 'company')->create();
        WorkerProfile::factory()->count(2)->create();

        $response = $this->actingAs($company)->get(route('dashboard'));

        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->has('sections', 4)
            ->where('sections.0.key', 'offers')
            ->where('sections.0.headline', '3')
            ->where('sections.1.key', 'hiring')
            ->where('sections.2.key', 'talents')
            ->where('sections.2.headline', '2')
            ->where('sections.3.key', 'inventory')
            ->where('sections.3.headline', '4'),
        );
    }

    public function test_the_company_dashboard_carries_its_offers_and_stock_highlights(): void
    {
        $company = User::factory()->company()->create();
        Contract::factory()->count(2)->publishedBy($company)->create();
        Product::factory()->count(7)->for($company, 'company')->create();
        Product::factory()->for(User::factory()->company()->create(), 'company')->create();

        $response = $this->actingAs($company)->get(route('dashboard'));

        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->has('offers', 2)
            ->has('offers.0.image_url')
            ->has('offers.0.applications_count')
            // Le tableau du tableau de bord ne montre que le haut du stock.
            ->has('inventoryHighlights', 5)
            ->has('applicants', 0),
        );
    }

    public function test_the_stock_highlights_lead_with_the_most_valuable_line(): void
    {
        $company = User::factory()->company()->create();
        Product::factory()->for($company, 'company')->create([
            'name' => 'Verres a vin',
            'quantity' => 2,
            'selling_price_cents' => 500,
        ]);
        Product::factory()->for($company, 'company')->create([
            'name' => 'Cave a vin',
            'quantity' => 3,
            'selling_price_cents' => 90000,
        ]);

        $response = $this->actingAs($company)->get(route('dashboard'));

        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->where('inventoryHighlights.0.name', 'Cave a vin')
            ->where('inventoryHighlights.0.value', '2 700,00 $'),
        );
    }

    public function test_a_worker_reads_a_summary_of_each_of_its_sections(): void
    {
        $worker = User::factory()->worker()->create();
        $contract = Contract::factory()->create();
        $this->actingAs($worker)->post(route('contracts.apply.store', $contract));

        $response = $this->actingAs($worker)->get(route('dashboard'));

        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->has('sections', 4)
            ->where('sections.0.key', 'applications')
            ->where('sections.0.headline', '1')
            ->where('sections.1.key', 'calendar')
            ->where('sections.2.key', 'profile')
            ->where('sections.2.headline', 'À créer')
            ->where('sections.3.key', 'cv')
            ->where('sections.3.headline', 'Manquant'),
        );
    }
}
