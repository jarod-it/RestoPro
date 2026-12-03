<?php

namespace App\Repositories\Eloquent;

use App\Models\DemoRequest;
use App\Repositories\Contracts\DemoRequestRepositoryInterface;

class DemoRequestRepository implements DemoRequestRepositoryInterface
{
    public function __construct(private readonly DemoRequest $model) {}

    /**
     * @param  array<string, mixed>  $attributes
     */
    public function create(array $attributes): DemoRequest
    {
        return $this->model->newQuery()->create($attributes);
    }

    public function pendingCount(): int
    {
        return $this->model->newQuery()->whereNull('handled_at')->count();
    }
}
