<?php

namespace App\Services;

use App\Models\DemoRequest;
use App\Repositories\Contracts\DemoRequestRepositoryInterface;

/**
 * Handles the demonstration requests coming from the public site.
 */
class DemoRequestService
{
    public function __construct(
        private readonly DemoRequestRepositoryInterface $requests,
    ) {}

    /**
     * @param  array<string, mixed>  $data
     */
    public function record(array $data): DemoRequest
    {
        return $this->requests->create($data);
    }
}
