<?php

namespace App\Services;

use App\Models\ContractApplication;
use App\Models\User;
use App\Repositories\Contracts\ContractApplicationRepositoryInterface;
use App\Repositories\Contracts\WorkerProfileRepositoryInterface;

/**
 * The months of a worker: the contracts they applied to, and the window of
 * availability they published.
 */
class WorkerCalendarService
{
    public function __construct(
        private readonly ContractApplicationRepositoryInterface $applications,
        private readonly WorkerProfileRepositoryInterface $profiles,
    ) {}

    /**
     * @return array{events: list<array<string, mixed>>, availability: array{from: string, to: string|null}|null}
     */
    public function props(User $worker): array
    {
        $profile = $this->profiles->forWorker($worker);

        return [
            'events' => array_values(
                $this->applications->forWorker($worker)
                    ->map($this->toEvent(...))
                    ->all(),
            ),
            'availability' => $profile === null ? null : [
                'from' => $profile->available_from->toDateString(),
                'to' => $profile->available_to?->toDateString(),
            ],
        ];
    }

    /**
     * @return array<string, mixed>
     */
    private function toEvent(ContractApplication $application): array
    {
        $contract = $application->contract;

        return [
            'id' => $application->id,
            'title' => $contract->title,
            'restaurant_name' => $contract->restaurant_name,
            'city' => $contract->city,
            'status' => $application->status->value,
            'status_label' => $application->status->label(),
            'starts_on' => $contract->starts_on->toDateString(),
            'ends_on' => $contract->ends_on?->toDateString(),
            'hourly_rate' => (float) $contract->hourly_rate,
        ];
    }
}
