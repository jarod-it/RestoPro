<?php

namespace App\Providers;

use App\Repositories\Config\LegalDocumentRepository;
use App\Repositories\Contracts\CompanyContractRepositoryInterface;
use App\Repositories\Contracts\ContractApplicationRepositoryInterface;
use App\Repositories\Contracts\ContractRepositoryInterface;
use App\Repositories\Contracts\DemoRequestRepositoryInterface;
use App\Repositories\Contracts\LegalDocumentRepositoryInterface;
use App\Repositories\Contracts\ProductRepositoryInterface;
use App\Repositories\Contracts\UserRepositoryInterface;
use App\Repositories\Contracts\WorkerProfileRepositoryInterface;
use App\Repositories\Eloquent\CompanyContractRepository;
use App\Repositories\Eloquent\ContractApplicationRepository;
use App\Repositories\Eloquent\ContractRepository;
use App\Repositories\Eloquent\DemoRequestRepository;
use App\Repositories\Eloquent\ProductRepository;
use App\Repositories\Eloquent\UserRepository;
use App\Repositories\Eloquent\WorkerProfileRepository;
use Illuminate\Support\ServiceProvider;

/**
 * Binds every repository contract to the implementation the application uses.
 *
 * Services depend on the contracts only, so an implementation can be replaced
 * here without touching a service or a controller.
 */
class RepositoryServiceProvider extends ServiceProvider
{
    /**
     * All of the container bindings that should be registered.
     *
     * @var array<class-string, class-string>
     */
    public array $bindings = [
        UserRepositoryInterface::class => UserRepository::class,
        LegalDocumentRepositoryInterface::class => LegalDocumentRepository::class,
        ContractRepositoryInterface::class => ContractRepository::class,
        ContractApplicationRepositoryInterface::class => ContractApplicationRepository::class,
        CompanyContractRepositoryInterface::class => CompanyContractRepository::class,
        DemoRequestRepositoryInterface::class => DemoRequestRepository::class,
        ProductRepositoryInterface::class => ProductRepository::class,
        WorkerProfileRepositoryInterface::class => WorkerProfileRepository::class,
    ];
}
