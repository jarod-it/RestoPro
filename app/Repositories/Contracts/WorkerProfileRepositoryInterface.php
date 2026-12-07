<?php

namespace App\Repositories\Contracts;

use App\Models\User;
use App\Models\WorkerProfile;
use App\Support\WorkerProfileFilters;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

/**
 * Read and write access to the availability profiles published by workers.
 */
interface WorkerProfileRepositoryInterface
{
    public function forWorker(User $worker): ?WorkerProfile;

    /**
     * Number of profiles a restaurant can currently browse.
     */
    public function publishedCount(): int;

    /**
     * @param  array<string, mixed>  $attributes
     */
    public function save(User $worker, array $attributes, bool $published): WorkerProfile;

    /**
     * @return LengthAwarePaginator<int, WorkerProfile>
     */
    public function paginateMatching(WorkerProfileFilters $filters, int $perPage = 9): LengthAwarePaginator;

    /**
     * @return list<string>
     */
    public function availableCities(): array;
}
