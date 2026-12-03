<?php

namespace App\Http\Controllers\Company;

use App\Http\Controllers\Controller;
use App\Models\ContractApplication;
use App\Models\User;
use App\Services\CvService;
use App\Services\HiringRequestService;
use Illuminate\Container\Attributes\CurrentUser;
use Illuminate\Support\Facades\Gate;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

/**
 * Applications received by the signed in restaurant, grouped by offer.
 */
class HiringRequestController extends Controller
{
    public function __construct(
        private readonly HiringRequestService $requests,
        private readonly CvService $cv,
    ) {}

    public function index(#[CurrentUser('web')] User $company): Response
    {
        return inertia('company/hiring-requests/index', $this->requests->indexProps($company));
    }

    public function downloadCv(ContractApplication $application): StreamedResponse
    {
        Gate::authorize('view', $application);

        abort_unless($this->cv->exists($application->user), 404, 'Ce candidat n a pas de CV en ligne.');

        return $this->cv->download($application->user);
    }
}
