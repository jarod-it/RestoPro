<?php

namespace Tests\Feature;

use App\Models\DemoRequest;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia;
use Tests\TestCase;

class DemoRequestTest extends TestCase
{
    use RefreshDatabase;

    public function test_the_demo_form_is_public(): void
    {
        $response = $this->get(route('demo.create'));

        $response->assertOk();
        $response->assertInertia(fn (AssertableInertia $page) => $page->component('demo/create'));
    }

    public function test_a_prospect_can_send_a_request(): void
    {
        $response = $this->post(route('demo.store'), [
            'restaurant_name' => 'Brasserie Mont-Royal',
            'contact_name' => 'Camille Tremblay',
            'email' => 'camille@example.com',
            'phone' => '514 555 0199',
            'city' => 'Montréal',
            'message' => 'Quarante couverts, equipe de douze.',
        ]);

        $response->assertRedirect();

        $demo = DemoRequest::sole();
        $this->assertSame('Brasserie Mont-Royal', $demo->restaurant_name);
        $this->assertNull($demo->handled_at);
    }

    public function test_the_request_is_validated(): void
    {
        $this->post(route('demo.store'), [
            'restaurant_name' => '',
            'contact_name' => '',
            'email' => 'pas-un-email',
        ])->assertSessionHasErrors(['restaurant_name', 'contact_name', 'email']);

        $this->assertSame(0, DemoRequest::count());
    }

    public function test_self_service_registration_is_closed(): void
    {
        $this->assertFalse(
            app('router')->has('register'),
            'La route d inscription ne doit plus exister.',
        );
    }
}
