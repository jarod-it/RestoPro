<?php

namespace Tests\Feature;

use App\Models\Contract;
use App\Models\User;
use App\Notifications\ApplicationReceived;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Notification;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia;
use Tests\TestCase;

/**
 * The CV a worker keeps on file, the notification the restaurant receives and
 * the hiring requests screen, end to end.
 */
class HiringPipelineTest extends TestCase
{
    use RefreshDatabase;

    public function test_a_worker_uploads_a_cv(): void
    {
        Storage::fake('local');
        $worker = User::factory()->worker()->create();

        $this->actingAs($worker)
            ->post(route('cv.update'), [
                'cv' => UploadedFile::fake()->create('cv-camille.pdf', 120, 'application/pdf'),
            ])
            ->assertRedirect(route('cv.edit'));

        $worker->refresh();
        $this->assertTrue($worker->hasCv());
        $this->assertSame('cv-camille.pdf', $worker->cv_original_name);
        Storage::disk('local')->assertExists($worker->cv_path);
    }

    public function test_a_company_has_no_cv_page(): void
    {
        $this->actingAs(User::factory()->company()->create())
            ->get(route('cv.edit'))
            ->assertForbidden();
    }

    public function test_applying_notifies_the_restaurant_that_owns_the_offer(): void
    {
        Notification::fake();

        $company = User::factory()->company()->create();
        $worker = User::factory()->worker()->create();
        $contract = Contract::factory()->publishedBy($company)->create();

        $this->actingAs($worker)->post(route('contracts.apply.store', $contract));

        Notification::assertSentTo($company, ApplicationReceived::class);
    }

    public function test_the_notification_lands_in_the_notification_center(): void
    {
        $company = User::factory()->company()->create();
        $worker = User::factory()->worker()->create(['name' => 'Camille Tremblay']);
        $contract = Contract::factory()->publishedBy($company)->create();

        $this->actingAs($worker)->post(route('contracts.apply.store', $contract));

        $response = $this->actingAs($company)->get(route('company.offers.index'));

        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->where('notifications.unread', 1)
            ->has('notifications.items', 1)
            ->where('notifications.items.0.data.worker_name', 'Camille Tremblay'),
        );
    }

    public function test_hiring_requests_are_grouped_by_contract(): void
    {
        $company = User::factory()->company()->create();
        $contract = Contract::factory()->publishedBy($company)->create(['title' => 'Chef de partie']);

        foreach (User::factory()->worker()->count(2)->create() as $worker) {
            $this->actingAs($worker)->post(route('contracts.apply.store', $contract));
        }

        $response = $this->actingAs($company)->get(route('company.hiring-requests.index'));

        $response->assertOk();
        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->component('company/hiring-requests/index')
            ->where('total', 2)
            ->has('groups', 1)
            ->where('groups.0.contract.title', 'Chef de partie')
            ->has('groups.0.applications', 2),
        );
    }

    public function test_a_restaurant_only_reads_the_cv_of_its_own_applicants(): void
    {
        Storage::fake('local');

        $company = User::factory()->company()->create();
        $intruder = User::factory()->company()->create();
        $worker = User::factory()->worker()->create();
        $contract = Contract::factory()->publishedBy($company)->create();

        $this->actingAs($worker)->post(route('cv.update'), [
            'cv' => UploadedFile::fake()->create('cv.pdf', 40, 'application/pdf'),
        ]);
        $this->actingAs($worker)->post(route('contracts.apply.store', $contract));

        $application = $worker->applications()->sole();

        $this->actingAs($company)
            ->get(route('company.hiring-requests.cv', $application))
            ->assertOk();

        $this->actingAs($intruder)
            ->get(route('company.hiring-requests.cv', $application))
            ->assertForbidden();
    }

    public function test_a_worker_cannot_reach_the_hiring_requests(): void
    {
        $this->actingAs(User::factory()->worker()->create())
            ->get(route('company.hiring-requests.index'))
            ->assertForbidden();
    }
}
