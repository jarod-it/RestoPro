<?php

namespace App\Http\Controllers\Company;

use App\Http\Controllers\Controller;
use App\Http\Requests\Company\ContractRequest;
use App\Models\Contract;
use App\Models\User;
use App\Services\CompanyOfferService;
use Illuminate\Container\Attributes\CurrentUser;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Offers owned by the signed in restaurant.
 */
class OfferController extends Controller
{
    public function __construct(private readonly CompanyOfferService $offers) {}

    public function index(#[CurrentUser('web')] User $company): Response
    {
        return inertia('company/offers/index', $this->offers->listProps($company));
    }

    public function create(): Response
    {
        return inertia('company/offers/create', $this->offers->formProps());
    }

    public function store(ContractRequest $request, #[CurrentUser('web')] User $company): RedirectResponse
    {
        $offer = $this->offers->create($company, $request->validated(), $request->file('image'));

        return $this->back("Offre \"{$offer->title}\" créée.");
    }

    public function edit(Contract $offer): Response
    {
        Gate::authorize('update', $offer);

        return inertia('company/offers/edit', $this->offers->formProps($offer));
    }

    public function update(ContractRequest $request, Contract $offer): RedirectResponse
    {
        Gate::authorize('update', $offer);

        $this->offers->update($offer, $request->validated(), $request->file('image'));

        return $this->back("Offre \"{$offer->title}\" enregistrée.");
    }

    public function destroy(Contract $offer): RedirectResponse
    {
        Gate::authorize('delete', $offer);

        $title = $offer->title;

        $this->offers->delete($offer);

        return $this->back("Offre \"{$title}\" supprimée.");
    }

    public function destroyMany(Request $request, #[CurrentUser('web')] User $company): RedirectResponse
    {
        $validated = $request->validate([
            'ids' => ['required', 'array', 'min:1'],
            'ids.*' => ['uuid'],
        ]);

        /** @var list<string> $ids */
        $ids = array_values($validated['ids']);

        $deleted = $this->offers->deleteMany($company, $ids);

        return $this->back($deleted > 1
            ? "{$deleted} offres supprimées."
            : "{$deleted} offre supprimée.");
    }

    private function back(string $message): RedirectResponse
    {
        Inertia::flash('toast', ['type' => 'success', 'message' => $message]);

        return to_route('company.offers.index');
    }
}
