<?php

namespace App\Repositories\Contracts;

use App\Models\Product;
use App\Models\User;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;

/**
 * Read and write access to the inventory of a restaurant.
 *
 * @phpstan-type InventoryFilters array{search?: string|null, from?: string|null, to?: string|null}
 */
interface ProductRepositoryInterface
{
    /**
     * @param  InventoryFilters  $filters
     * @return LengthAwarePaginator<int, Product>
     */
    public function paginateFor(User $company, array $filters, int $perPage = 20): LengthAwarePaginator;

    /**
     * Totals computed in the database: the page only shows one slice, summing
     * in PHP would only total the current page.
     *
     * @param  InventoryFilters  $filters
     * @return array{units: int, purchase_cents: int, selling_cents: int, lines: int}
     */
    public function totalsFor(User $company, array $filters): array;

    /**
     * The lines that weigh the most in the stock, by selling value.
     *
     * @return Collection<int, Product>
     */
    public function highlightsFor(User $company, int $limit = 5): Collection;

    /**
     * @param  array<string, mixed>  $attributes
     */
    public function create(User $company, array $attributes): Product;

    /**
     * @param  array<string, mixed>  $attributes
     */
    public function update(Product $product, array $attributes): Product;

    public function delete(Product $product): void;
}
