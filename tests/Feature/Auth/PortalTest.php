<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia;
use Tests\TestCase;

/**
 * Each restaurant reaches its login screens through its own key.
 */
class PortalTest extends TestCase
{
    use RefreshDatabase;

    public function test_a_known_key_opens_the_company_login(): void
    {
        $company = User::factory()->company()->create(['name' => 'Brasserie Mont-Royal']);

        $response = $this->get(route('login.company', ['accessKey' => $company->access_key]));

        $response->assertOk();
        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->component('auth/login')
            ->where('accountType', 'company')
            ->where('restaurantName', 'Brasserie Mont-Royal')
            ->where('accessKey', $company->access_key),
        );
    }

    public function test_an_unknown_key_has_no_login_screen(): void
    {
        $this->get(route('login.company', ['accessKey' => 'inexistant123456aa']))
            ->assertNotFound();

        $this->get(route('login.worker', ['accessKey' => 'inexistant123456aa']))
            ->assertNotFound();
    }

    public function test_the_portal_refuses_an_unknown_key(): void
    {
        $this->post(route('login.enter'), [
            'access_key' => 'inexistant123456aa',
            'space' => 'company',
        ])->assertSessionHasErrors('access_key');
    }

    public function test_the_portal_sends_a_known_key_to_its_login(): void
    {
        $company = User::factory()->company()->create();

        $this->post(route('login.enter'), [
            'access_key' => $company->access_key,
            'space' => 'worker',
        ])->assertRedirect(route('login.worker', ['accessKey' => $company->access_key]));
    }

    public function test_a_company_cannot_sign_in_through_another_portal(): void
    {
        $company = User::factory()->company()->create();
        $other = User::factory()->company()->create();

        $response = $this->post(route('login.store'), [
            'email' => $company->email,
            'password' => 'password',
            'account_type' => 'company',
            'access_key' => $other->access_key,
        ]);

        $response->assertSessionHasErrors('email');
        $this->assertGuest();
    }

    public function test_a_company_signs_in_through_its_own_portal(): void
    {
        $company = User::factory()->company()->create();

        $this->post(route('login.store'), [
            'email' => $company->email,
            'password' => 'password',
            'account_type' => 'company',
            'access_key' => $company->access_key,
        ]);

        $this->assertAuthenticatedAs($company);
    }
}
