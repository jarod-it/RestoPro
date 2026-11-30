<?php

namespace App\Repositories\Contracts;

use App\Models\Contract;
use App\Models\User;
use Illuminate\Database\Eloquent\Collection;

/**
 * Read and write access to the offers a restaurant owns.
 */
interface CompanyContractRepositoryInterface
{
    /**
     * @return Collection<int, Contract>
     */
    public function forCompany(User $company): Collection;

    /**
     * @param  array<string, mixed>  $attributes
     */
    public function create(User $company, array $attributes): Contract;

    /**
     * @param  array<string, mixed>  $attributes
     */
    public function update(Contract $contract, array $attributes): Contract;

    public function delete(Contract $contract): void;

    /**
     * Delete several offers of a company at once.
     *
     * @param  list<string>  $ids
     * @return list<Contract>
     */
    public function deleteManyOwnedBy(User $company, array $ids): array;
}
