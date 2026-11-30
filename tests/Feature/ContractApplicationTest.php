<?php

namespace Tests\Feature;

use App\Enums\ApplicationStatus;
use App\Models\Contract;
use App\Models\ContractApplication;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia;
use Tests\TestCase;

class ContractApplicationTest extends TestCase
{
    use RefreshDatabase;

    public function test_a_guest_is_sent_to_the_login_page_and_brought_back_to_the_contract(): void
    {
        $contract = Contract::factory()->create();

        $response = $this->get(route('contracts.apply.create', $contract));

        $response->assertRedirect(route('login.worker'));
        $this->assertSame(
            route('contracts.apply.create', $contract),
            session('url.intended'),
        );
    }

    public function test_a_worker_sees_the_confirmation_screen(): void
    {
        $contract = Contract::factory()->create();

        $response = $this->actingAs(User::factory()->worker()->create())
            ->get(route('contracts.apply.create', $contract));

        $response->assertOk();
        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->component('contracts/apply')
            ->where('contract.id', $contract->id),
        );
    }

    public function test_a_worker_can_apply_and_the_application_waits_for_the_company(): void
    {
        $worker = User::factory()->worker()->create();
        $contract = Contract::factory()->create();

        $response = $this->actingAs($worker)
            ->post(route('contracts.apply.store', $contract));

        $response->assertRedirect(route('dashboard'));

        $application = ContractApplication::sole();
        $this->assertSame($worker->id, $application->user_id);
        $this->assertSame($contract->id, $application->contract_id);
        $this->assertSame(ApplicationStatus::PendingReview, $application->status);
    }

    public function test_a_company_account_cannot_apply(): void
    {
        $contract = Contract::factory()->create();

        $this->actingAs(User::factory()->company()->create())
            ->post(route('contracts.apply.store', $contract))
            ->assertForbidden();

        $this->assertSame(0, ContractApplication::count());
    }

    public function test_a_worker_cannot_apply_twice_to_the_same_contract(): void
    {
        $worker = User::factory()->worker()->create();
        $contract = Contract::factory()->create();

        $this->actingAs($worker)->post(route('contracts.apply.store', $contract));

        $this->actingAs($worker)
            ->post(route('contracts.apply.store', $contract))
            ->assertForbidden();

        $this->assertSame(1, ContractApplication::count());
    }

    public function test_an_unpublished_contract_cannot_be_applied_to(): void
    {
        $contract = Contract::factory()->unpublished()->create();

        $this->actingAs(User::factory()->worker()->create())
            ->post(route('contracts.apply.store', $contract))
            ->assertForbidden();
    }

    public function test_the_applications_show_up_on_the_worker_dashboard(): void
    {
        $worker = User::factory()->worker()->create();
        $contract = Contract::factory()->create(['title' => 'Chef de partie']);

        $this->actingAs($worker)->post(route('contracts.apply.store', $contract));

        $response = $this->actingAs($worker)->get(route('dashboard'));

        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->has('applications', 1)
            ->where('applications.0.contract.title', 'Chef de partie')
            ->where('applications.0.status', ApplicationStatus::PendingReview->value),
        );
    }

    public function test_the_search_screen_marks_the_contracts_already_applied_to(): void
    {
        $worker = User::factory()->worker()->create();
        $contract = Contract::factory()->create();
        Contract::factory()->create();

        $this->actingAs($worker)->post(route('contracts.apply.store', $contract));

        $response = $this->actingAs($worker)->get(route('contracts.index'));

        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->where('canApply', true)
            ->where('appliedContractIds', [$contract->id]),
        );
    }
}
