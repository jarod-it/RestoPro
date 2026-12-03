<?php

namespace App\Http\Controllers\Client;

use App\Http\Controllers\Controller;
use App\Http\Requests\WorkerProfileRequest;
use App\Models\User;
use App\Services\WorkerProfileService;
use Illuminate\Container\Attributes\CurrentUser;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

/**
 * The availability a worker publishes so restaurants can find them.
 */
class WorkerProfileController extends Controller
{
    public function __construct(private readonly WorkerProfileService $profiles) {}

    public function edit(#[CurrentUser('web')] User $worker): Response
    {
        abort_unless($worker->isWorker(), 403, 'Espace réservé aux comptes travailleur.');

        return inertia('client/profile/edit', $this->profiles->editProps($worker));
    }

    public function update(WorkerProfileRequest $request, #[CurrentUser('web')] User $worker): RedirectResponse
    {
        abort_unless($worker->isWorker(), 403, 'Espace réservé aux comptes travailleur.');

        $profile = $this->profiles->save($worker, $request->validated());

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => $profile->published_at !== null
                ? 'Profil publié. Les restaurants peuvent vous trouver.'
                : 'Profil enregistré en brouillon, il reste invisible.',
        ]);

        return to_route('worker-profile.edit');
    }
}
