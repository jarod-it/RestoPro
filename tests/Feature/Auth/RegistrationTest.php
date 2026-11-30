<?php

namespace Tests\Feature\Auth;

use App\Enums\AccountType;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Fortify\Features;
use Tests\TestCase;

class RegistrationTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->skipUnlessFortifyHas(Features::registration());
    }

    public function test_registration_screen_can_be_rendered()
    {
        $response = $this->get(route('register'));

        $response->assertOk();
    }

    public function test_new_users_can_register_as_a_worker()
    {
        $response = $this->post(route('register.store'), [
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => 'password',
            'password_confirmation' => 'password',
            'account_type' => AccountType::Worker->value,
        ]);

        $this->assertAuthenticated();
        $response->assertRedirect(route('dashboard', absolute: false));
        $this->assertSame(
            AccountType::Worker,
            User::where('email', 'test@example.com')->sole()->account_type,
        );
    }

    public function test_new_users_can_register_as_a_company()
    {
        $this->post(route('register.store'), [
            'name' => 'Brasserie Mont-Royal',
            'email' => 'contact@example.com',
            'password' => 'password',
            'password_confirmation' => 'password',
            'account_type' => AccountType::Company->value,
        ]);

        $this->assertSame(
            AccountType::Company,
            User::where('email', 'contact@example.com')->sole()->account_type,
        );
    }

    public function test_the_account_type_is_required_and_must_be_known()
    {
        $this->post(route('register.store'), [
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => 'password',
            'password_confirmation' => 'password',
            'account_type' => 'stagiaire',
        ])->assertSessionHasErrors('account_type');

        $this->assertGuest();
    }
}
