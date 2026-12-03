<?php

namespace App\Http\Controllers\Company;

use App\Http\Controllers\Controller;
use App\Http\Requests\WorkerProfileSearchRequest;
use App\Services\WorkerProfileService;
use Inertia\Response;

/**
 * Marketplace of available workers, reserved to restaurants.
 */
class TalentSearchController extends Controller
{
    public function __construct(private readonly WorkerProfileService $profiles) {}

    public function __invoke(WorkerProfileSearchRequest $request): Response
    {
        return inertia('company/talents/index', $this->profiles->searchProps($request->filters()));
    }
}
