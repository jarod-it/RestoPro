<?php

namespace App\Repositories\Contracts;

use App\Models\Contract;
use App\Models\ContractApplication;
use App\Models\User;
use Illuminate\Database\Eloquent\Collection;

/**
 * Read and write access to the applications filed by workers.
 */
interface ContractApplicationRepositoryInterface
{
    public function create(User $worker, Contract $contract): ContractApplication;

    /**
     * Every application of a worker, newest first, with its contract loaded.
     *
     * @return Collection<int, ContractApplication>
     */
    public function forWorker(User $worker): Collection;

    /**
     * Every application filed on the offers a company owns, newest first,
     * with the worker and the contract loaded.
     *
     * @return Collection<int, ContractApplication>
     */
    public function forCompany(User $company): Collection;

    /**
     * Identifiers of the contracts a worker already applied to.
     *
     * @return list<string>
     */
    public function appliedContractIds(User $worker): array;
}
