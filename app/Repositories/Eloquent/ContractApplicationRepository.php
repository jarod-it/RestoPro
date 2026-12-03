<?php

namespace App\Repositories\Eloquent;

use App\Enums\ApplicationStatus;
use App\Models\Contract;
use App\Models\ContractApplication;
use App\Models\User;
use App\Repositories\Contracts\ContractApplicationRepositoryInterface;
use Illuminate\Database\Eloquent\Collection;

/**
 * Eloquent implementation backed by the ContractApplication model.
 */
class ContractApplicationRepository implements ContractApplicationRepositoryInterface
{
    public function __construct(private readonly ContractApplication $model) {}

    public function create(User $worker, Contract $contract): ContractApplication
    {
        $application = $this->model->newInstance();

        $application->user_id = $worker->id;
        $application->contract_id = $contract->id;
        $application->status = ApplicationStatus::PendingReview;
        $application->applied_at = now();
        $application->save();

        return $application;
    }

    /**
     * @return Collection<int, ContractApplication>
     */
    public function forWorker(User $worker): Collection
    {
        return $this->model->newQuery()
            ->with('contract')
            ->where('user_id', $worker->id)
            ->orderByDesc('applied_at')
            ->orderByDesc('id')
            ->get();
    }

    /**
     * @return Collection<int, ContractApplication>
     */
    public function forCompany(User $company): Collection
    {
        return $this->model->newQuery()
            ->with(['contract', 'user'])
            ->whereHas('contract', fn ($query) => $query->where('company_id', $company->id))
            ->orderByDesc('applied_at')
            ->orderByDesc('id')
            ->get();
    }

    /**
     * @return list<string>
     */
    public function appliedContractIds(User $worker): array
    {
        /** @var list<string> $ids */
        $ids = $this->model->newQuery()
            ->where('user_id', $worker->id)
            ->pluck('contract_id')
            ->all();

        return $ids;
    }
}
