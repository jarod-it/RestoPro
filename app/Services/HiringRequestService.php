<?php

namespace App\Services;

use App\Models\ContractApplication;
use App\Models\User;
use App\Repositories\Contracts\ContractApplicationRepositoryInterface;

/**
 * The applications a restaurant received, grouped by the offer they were
 * filed on, which is how a manager reads them.
 */
class HiringRequestService
{
    public function __construct(
        private readonly ContractApplicationRepositoryInterface $applications,
    ) {}

    /**
     * @return array{groups: list<array<string, mixed>>, total: int}
     */
    public function indexProps(User $company): array
    {
        $applications = $this->applications->forCompany($company);

        $groups = [];

        foreach ($applications as $application) {
            $contract = $application->contract;
            $key = $contract->id;

            if (! isset($groups[$key])) {
                $groups[$key] = [
                    'contract' => [
                        'id' => $contract->id,
                        'title' => $contract->title,
                        'city' => $contract->city,
                        'contract_type' => $contract->contract_type->label(),
                        'hourly_rate' => (float) $contract->hourly_rate,
                        'is_published' => $contract->published_at !== null,
                    ],
                    'applications' => [],
                ];
            }

            $groups[$key]['applications'][] = $this->toRow($application);
        }

        return [
            'groups' => array_values($groups),
            'total' => $applications->count(),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    private function toRow(ContractApplication $application): array
    {
        $worker = $application->user;

        return [
            'id' => $application->id,
            'status' => $application->status->value,
            'status_label' => $application->status->label(),
            'applied_at' => $application->applied_at->toDateString(),
            'worker' => [
                'id' => $worker->id,
                'name' => $worker->name,
                'email' => $worker->email,
                'member_since' => $worker->created_at?->toDateString(),
                'has_cv' => $worker->hasCv(),
                'cv_name' => $worker->cv_original_name,
            ],
        ];
    }
}
