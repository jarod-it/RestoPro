<?php

namespace App\Http\Controllers\Client;

use App\Http\Controllers\Controller;
use App\Models\Contract;
use App\Models\ContractApplication;
use App\Models\User;
use App\Services\ContractApplicationService;
use Illuminate\Container\Attributes\CurrentUser;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Lets a signed in worker apply to a published contract.
 *
 * A guest who presses "Postuler" is sent to the login screen by the auth
 * middleware, which remembers this URL and brings them back to the very
 * contract they picked.
 */
class ContractApplicationController extends Controller
{
    public function __construct(
        private readonly ContractApplicationService $applications,
    ) {}

    public function create(Contract $contract, #[CurrentUser('web')] User $user): Response
    {
        Gate::authorize('create', [ContractApplication::class, $contract]);

        return inertia(
            'contracts/apply',
            $this->applications->confirmationProps($contract),
        );
    }

    public function store(Contract $contract, #[CurrentUser('web')] User $user): RedirectResponse
    {
        Gate::authorize('create', [ContractApplication::class, $contract]);

        $this->applications->apply($user, $contract);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => "Candidature envoyée pour {$contract->title}, en attente de vérification par l entreprise.",
        ]);

        return redirect()->route('dashboard');
    }
}
