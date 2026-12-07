<?php

namespace App\Services;

use App\Models\User;

/**
 * Business operations and view data for the authenticated client area.
 */
class ClientAccountService
{
    public function __construct(
        private readonly ContractApplicationService $applications,
        private readonly DashboardSummaryService $summaries,
    ) {}

    /**
     * @return array<string, mixed>
     */
    public function overviewProps(User $user): array
    {
        $summary = $user->isWorker()
            ? $this->summaries->forWorker($user)
            : $this->summaries->forCompany($user);

        return [
            ...$summary,
            'account' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'account_type' => $user->account_type->value,
                'account_type_label' => $user->account_type->label(),
                'email_verified' => $user->email_verified_at !== null,
                'two_factor_enabled' => $user->two_factor_confirmed_at !== null,
                'member_since' => $user->created_at?->toDateString(),
            ],
            'applications' => $user->isWorker()
                ? $this->applications->listForWorker($user)
                : [],
        ];
    }
}
