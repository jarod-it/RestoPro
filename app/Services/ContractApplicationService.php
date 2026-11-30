<?php

namespace App\Services;

use App\Models\Contract;
use App\Models\ContractApplication;
use App\Models\User;
use App\Repositories\Contracts\ContractApplicationRepositoryInterface;

/**
 * Business operations around the applications a worker files on contracts.
 */
class ContractApplicationService
{
    public function __construct(
        private readonly ContractApplicationRepositoryInterface $applications,
    ) {}

    public function apply(User $worker, Contract $contract): ContractApplication
    {
        return $this->applications->create($worker, $contract);
    }

    /**
     * @return list<string>
     */
    public function appliedContractIds(User $worker): array
    {
        return $worker->isWorker()
            ? $this->applications->appliedContractIds($worker)
            : [];
    }

    /**
     * @return list<array<string, mixed>>
     */
    public function listForWorker(User $worker): array
    {
        return array_values($this->applications->forWorker($worker)
            ->map(fn (ContractApplication $application): array => [
                'id' => $application->id,
                'status' => $application->status->value,
                'status_label' => $application->status->label(),
                'applied_at' => $application->applied_at->toDateString(),
                'contract' => [
                    'id' => $application->contract->id,
                    'title' => $application->contract->title,
                    'restaurant_name' => $application->contract->restaurant_name,
                    'city' => $application->contract->city,
                    'description' => $application->contract->description,
                    'hourly_rate' => (float) $application->contract->hourly_rate,
                    'contract_type' => $application->contract->contract_type->label(),
                    'weekly_hours' => $application->contract->weekly_hours,
                    'starts_on' => $application->contract->starts_on->toDateString(),
                    'ends_on' => $application->contract->ends_on?->toDateString(),
                    'image_url' => $application->contract->imageUrl(),
                ],
            ])
            ->all());
    }

    /**
     * @return array{contract: array{id: string, title: string, restaurant_name: string, city: string, hourly_rate: float, contract_type: string, weekly_hours: int, starts_on: string, ends_on: string|null}}
     */
    public function confirmationProps(Contract $contract): array
    {
        return [
            'contract' => [
                'id' => $contract->id,
                'title' => $contract->title,
                'restaurant_name' => $contract->restaurant_name,
                'city' => $contract->city,
                'hourly_rate' => (float) $contract->hourly_rate,
                'contract_type' => $contract->contract_type->label(),
                'weekly_hours' => $contract->weekly_hours,
                'starts_on' => $contract->starts_on->toDateString(),
                'ends_on' => $contract->ends_on?->toDateString(),
            ],
        ];
    }
}
