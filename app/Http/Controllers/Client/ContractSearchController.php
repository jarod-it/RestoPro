<?php

namespace App\Http\Controllers\Client;

use App\Http\Controllers\Controller;
use App\Http\Requests\ContractSearchRequest;
use App\Models\User;
use App\Services\ContractSearchService;
use Illuminate\Container\Attributes\CurrentUser;
use Inertia\Response;

/**
 * Search screen for the restaurant job offers, reserved to signed in users.
 */
class ContractSearchController extends Controller
{
    public function __construct(private readonly ContractSearchService $search) {}

    public function __invoke(
        ContractSearchRequest $request,
        #[CurrentUser('web')] ?User $user,
    ): Response {
        return inertia('contracts/index', $this->search->searchProps($request->filters(), $user));
    }
}
