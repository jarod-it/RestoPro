<?php

namespace Tests\Feature\Company;

use App\Enums\ContractType;
use App\Models\Contract;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia;
use Tests\TestCase;

class OfferTest extends TestCase
{
    use RefreshDatabase;

    /**
     * @return array<string, mixed>
     */
    private function payload(array $overrides = []): array
    {
        return array_merge([
            'title' => 'Chef de partie',
            'city' => 'Montréal',
            'description' => 'Un poste en cuisine chaude, service du soir, equipe de huit personnes.',
            'hourly_rate' => 24.5,
            'contract_type' => ContractType::Cdi->value,
            'weekly_hours' => 35,
            'starts_on' => '2027-01-11',
            'ends_on' => null,
            'is_published' => true,
        ], $overrides);
    }

    public function test_a_worker_cannot_reach_the_company_area(): void
    {
        $this->actingAs(User::factory()->worker()->create())
            ->get(route('company.offers.index'))
            ->assertForbidden();
    }

    public function test_a_guest_is_sent_to_the_company_login(): void
    {
        $this->get(route('company.offers.index'))
            ->assertRedirect(route('login.company'));
    }

    public function test_a_company_only_sees_its_own_offers(): void
    {
        $company = User::factory()->company()->create();
        Contract::factory()->count(2)->publishedBy($company)->create();
        Contract::factory()->count(3)->create();

        $response = $this->actingAs($company)->get(route('company.offers.index'));

        $response->assertOk();
        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->component('company/offers/index')
            ->has('offers', 2),
        );
    }

    public function test_a_company_can_create_an_offer_with_a_picture(): void
    {
        Storage::fake('public');
        $company = User::factory()->company()->create();

        $response = $this->actingAs($company)->post(route('company.offers.store'), $this->payload([
            'image' => UploadedFile::fake()->image('cuisine.jpg', 800, 600),
        ]));

        $response->assertRedirect(route('company.offers.index'));

        $offer = Contract::sole();
        $this->assertSame('Chef de partie', $offer->title);
        $this->assertSame($company->id, $offer->company_id);
        $this->assertSame($company->name, $offer->restaurant_name);
        $this->assertNotNull($offer->published_at);
        $this->assertNotNull($offer->image_path);
        Storage::disk('public')->assertExists($offer->image_path);
    }

    public function test_an_unpublished_offer_stays_a_draft(): void
    {
        $company = User::factory()->company()->create();

        $this->actingAs($company)->post(
            route('company.offers.store'),
            $this->payload(['is_published' => false]),
        );

        $this->assertNull(Contract::sole()->published_at);
    }

    public function test_the_offer_payload_is_validated(): void
    {
        $company = User::factory()->company()->create();

        $this->actingAs($company)->post(route('company.offers.store'), $this->payload([
            'title' => '',
            'description' => 'trop court',
            'hourly_rate' => 2,
            'ends_on' => '2026-01-01',
        ]))->assertSessionHasErrors(['title', 'description', 'hourly_rate', 'ends_on']);

        $this->assertSame(0, Contract::count());
    }

    public function test_a_company_can_update_its_own_offer(): void
    {
        $company = User::factory()->company()->create();
        $offer = Contract::factory()->publishedBy($company)->create();

        $this->actingAs($company)->put(
            route('company.offers.update', $offer),
            $this->payload(['title' => 'Second de cuisine']),
        )->assertRedirect(route('company.offers.index'));

        $this->assertSame('Second de cuisine', $offer->refresh()->title);
    }

    public function test_a_company_cannot_touch_an_offer_of_another_restaurant(): void
    {
        $company = User::factory()->company()->create();
        $other = Contract::factory()->publishedBy(User::factory()->company()->create())->create();

        $this->actingAs($company)
            ->put(route('company.offers.update', $other), $this->payload())
            ->assertForbidden();

        $this->actingAs($company)
            ->delete(route('company.offers.destroy', $other))
            ->assertForbidden();

        $this->assertSame(1, Contract::count());
    }

    public function test_a_company_can_delete_one_of_its_offers(): void
    {
        $company = User::factory()->company()->create();
        $offer = Contract::factory()->publishedBy($company)->create();

        $this->actingAs($company)
            ->delete(route('company.offers.destroy', $offer))
            ->assertRedirect(route('company.offers.index'));

        $this->assertSame(0, Contract::count());
    }

    public function test_bulk_delete_only_removes_the_offers_of_the_signed_in_company(): void
    {
        $company = User::factory()->company()->create();
        $mine = Contract::factory()->count(2)->publishedBy($company)->create();
        $theirs = Contract::factory()->publishedBy(User::factory()->company()->create())->create();

        $this->actingAs($company)->delete(route('company.offers.destroy-many'), [
            'ids' => [...$mine->pluck('id')->all(), $theirs->id],
        ])->assertRedirect(route('company.offers.index'));

        $this->assertSame(1, Contract::count());
        $this->assertTrue(Contract::whereKey($theirs->id)->exists());
    }
}
