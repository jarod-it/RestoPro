<?php

namespace App\Http\Controllers;

use App\Http\Requests\DemoRequestFormRequest;
use App\Services\DemoRequestService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Public contact form. Accounts are not self served, so this is the entry
 * point for a restaurant that wants to join.
 */
class DemoRequestController extends Controller
{
    public function __construct(private readonly DemoRequestService $demos) {}

    public function create(): Response
    {
        return inertia('demo/create');
    }

    public function store(DemoRequestFormRequest $request): RedirectResponse
    {
        $this->demos->record($request->validated());

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Demande envoyée. Nous revenons vers vous sous deux jours ouvrables.',
        ]);

        return to_route('demo.create', ['envoye' => 1]);
    }
}
