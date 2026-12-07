<?php

namespace App\Http\Controllers\Client;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Services\WorkerCalendarService;
use Illuminate\Container\Attributes\CurrentUser;
use Inertia\Response;

/**
 * Month view of the contracts a worker applied to.
 */
class CalendarController extends Controller
{
    public function __construct(private readonly WorkerCalendarService $calendar) {}

    public function __invoke(#[CurrentUser('web')] User $worker): Response
    {
        abort_unless($worker->isWorker(), 403, 'Espace réservé aux comptes travailleur.');

        return inertia('client/calendar/index', $this->calendar->props($worker));
    }
}
