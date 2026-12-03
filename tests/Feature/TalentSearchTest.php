<?php

namespace Tests\Feature;

use App\Enums\AvailabilityType;
use App\Models\User;
use App\Models\WorkerProfile;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia;
use Tests\TestCase;

class TalentSearchTest extends TestCase
{
    use RefreshDatabase;

    public function test_a_worker_cannot_browse_the_talent_marketplace(): void
    {
        $this->actingAs(User::factory()->worker()->create())
            ->get(route('company.talents.index'))
            ->assertForbidden();
    }

    public function test_only_published_profiles_are_listed(): void
    {
        WorkerProfile::factory()->count(2)->create();
        WorkerProfile::factory()->unpublished()->create();

        $response = $this->actingAs(User::factory()->company()->create())
            ->get(route('company.talents.index'));

        $response->assertOk();
        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->component('company/talents/index')
            ->has('profiles.data', 2),
        );
    }

    public function test_profiles_are_filtered_by_availability_and_rate(): void
    {
        WorkerProfile::factory()->create([
            'availability_type' => AvailabilityType::FullTime,
            'desired_hourly_rate' => 22.5,
        ]);
        WorkerProfile::factory()->create([
            'availability_type' => AvailabilityType::FullTime,
            'desired_hourly_rate' => 33,
        ]);
        WorkerProfile::factory()->create([
            'availability_type' => AvailabilityType::PartTime,
            'desired_hourly_rate' => 20,
        ]);

        $response = $this->actingAs(User::factory()->company()->create())
            ->get(route('company.talents.index', [
                'availability' => AvailabilityType::FullTime->value,
                'max_hourly_rate' => 25,
            ]));

        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->has('profiles.data', 1)
            ->where('profiles.data.0.desired_hourly_rate', 22.5),
        );
    }

    public function test_profiles_are_filtered_by_working_period(): void
    {
        WorkerProfile::factory()->create([
            'works_weekdays' => true,
            'works_weekends' => false,
        ]);
        WorkerProfile::factory()->create([
            'works_weekdays' => false,
            'works_weekends' => true,
        ]);

        $response = $this->actingAs(User::factory()->company()->create())
            ->get(route('company.talents.index', ['weekends' => '1']));

        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->has('profiles.data', 1)
            ->where('profiles.data.0.works_weekends', true),
        );
    }

    public function test_the_neutral_option_of_a_dropdown_is_treated_as_no_filter(): void
    {
        WorkerProfile::factory()->count(3)->create();

        $response = $this->actingAs(User::factory()->company()->create())
            ->get(route('company.talents.index', [
                'city' => 'tous',
                'availability' => 'tous',
            ]));

        $response->assertSessionHasNoErrors();
        $response->assertInertia(fn (AssertableInertia $page) => $page->has('profiles.data', 3));
    }

    public function test_a_worker_publishes_a_profile(): void
    {
        $worker = User::factory()->worker()->create();

        $this->actingAs($worker)->put(route('worker-profile.update'), [
            'headline' => 'Chef de partie, cuisine du marche',
            'bio' => 'Dix ans en cuisine chaude, habitue aux services de cent couverts.',
            'city' => 'Montréal',
            'desired_hourly_rate' => 26.5,
            'availability_type' => AvailabilityType::FullTime->value,
            'available_from' => '2027-02-01',
            'available_to' => null,
            'works_weekdays' => true,
            'works_weekends' => false,
            'years_experience' => 10,
            'is_published' => true,
        ])->assertRedirect(route('worker-profile.edit'));

        $profile = WorkerProfile::sole();
        $this->assertSame($worker->id, $profile->user_id);
        $this->assertNotNull($profile->published_at);
        $this->assertFalse($profile->works_weekends);
    }

    public function test_an_unpublished_profile_stays_hidden(): void
    {
        $worker = User::factory()->worker()->create();

        $this->actingAs($worker)->put(route('worker-profile.update'), [
            'headline' => 'Plongeur disponible',
            'bio' => 'Disponible rapidement, serieux et ponctuel, experience en brasserie.',
            'city' => 'Laval',
            'desired_hourly_rate' => 18,
            'availability_type' => AvailabilityType::PartTime->value,
            'available_from' => '2027-01-05',
            'works_weekdays' => true,
            'works_weekends' => true,
            'years_experience' => 2,
            'is_published' => false,
        ]);

        $this->assertNull(WorkerProfile::sole()->published_at);

        $this->actingAs(User::factory()->company()->create())
            ->get(route('company.talents.index'))
            ->assertInertia(fn (AssertableInertia $page) => $page->has('profiles.data', 0));
    }
}
