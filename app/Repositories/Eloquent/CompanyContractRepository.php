<?php

namespace App\Repositories\Eloquent;

use App\Models\Contract;
use App\Models\User;
use App\Repositories\Contracts\CompanyContractRepositoryInterface;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Str;

/**
 * Eloquent implementation backed by the Contract model. Every read and write
 * is scoped to the owning company, so an identifier from another restaurant
 * simply does not match.
 */
class CompanyContractRepository implements CompanyContractRepositoryInterface
{
    public function __construct(private readonly Contract $model) {}

    /**
     * @return Collection<int, Contract>
     */
    public function forCompany(User $company): Collection
    {
        return $this->model->newQuery()
            ->ownedBy($company)
            ->withCount('applications')
            ->orderByDesc('created_at')
            ->orderByDesc('id')
            ->get();
    }

    /**
     * @param  array<string, mixed>  $attributes
     */
    public function create(User $company, array $attributes): Contract
    {
        $contract = $this->model->newInstance();
        $contract->company_id = $company->id;
        $contract->restaurant_name = $company->name;
        $contract->image_seed = Str::lower(Str::random(16));

        return $this->fillAndSave($contract, $attributes);
    }

    /**
     * @param  array<string, mixed>  $attributes
     */
    public function update(Contract $contract, array $attributes): Contract
    {
        return $this->fillAndSave($contract, $attributes);
    }

    public function delete(Contract $contract): void
    {
        $contract->delete();
    }

    /**
     * @param  list<string>  $ids
     * @return list<Contract>
     */
    public function deleteManyOwnedBy(User $company, array $ids): array
    {
        $contracts = $this->model->newQuery()
            ->ownedBy($company)
            ->whereIn('id', $ids)
            ->get()
            ->all();

        foreach ($contracts as $contract) {
            $contract->delete();
        }

        return array_values($contracts);
    }

    /**
     * @param  array<string, mixed>  $attributes
     */
    private function fillAndSave(Contract $contract, array $attributes): Contract
    {
        foreach ($attributes as $column => $value) {
            $contract->setAttribute($column, $value);
        }

        $contract->save();

        return $contract;
    }
}
