<?php

namespace App\Repositories\Contracts;

use App\Models\DemoRequest;

interface DemoRequestRepositoryInterface
{
    /**
     * @param  array<string, mixed>  $attributes
     */
    public function create(array $attributes): DemoRequest;

    public function pendingCount(): int;
}
