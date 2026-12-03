<?php

namespace App\Repositories\Eloquent;

use App\Models\Product;
use App\Models\User;
use App\Repositories\Contracts\ProductRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Builder;

/**
 * @phpstan-import-type InventoryFilters from ProductRepositoryInterface
 */
class ProductRepository implements ProductRepositoryInterface
{
    public function __construct(private readonly Product $model) {}

    /**
     * @param  InventoryFilters  $filters
     * @return LengthAwarePaginator<int, Product>
     */
    public function paginateFor(User $company, array $filters, int $perPage = 20): LengthAwarePaginator
    {
        return $this->scoped($company, $filters)
            ->orderByDesc('created_at')
            ->orderByDesc('id')
            ->paginate($perPage)
            ->withQueryString();
    }

    /**
     * @param  InventoryFilters  $filters
     * @return array{units: int, purchase_cents: int, selling_cents: int, lines: int}
     */
    public function totalsFor(User $company, array $filters): array
    {
        $row = $this->scoped($company, $filters)
            ->selectRaw('COUNT(*) as lines')
            ->selectRaw('COALESCE(SUM(quantity), 0) as units')
            ->selectRaw('COALESCE(SUM(quantity * purchase_price_cents), 0) as purchase_cents')
            ->selectRaw('COALESCE(SUM(quantity * selling_price_cents), 0) as selling_cents')
            ->first();

        return [
            'lines' => (int) ($row->lines ?? 0),
            'units' => (int) ($row->units ?? 0),
            'purchase_cents' => (int) ($row->purchase_cents ?? 0),
            'selling_cents' => (int) ($row->selling_cents ?? 0),
        ];
    }

    /**
     * @param  array<string, mixed>  $attributes
     */
    public function create(User $company, array $attributes): Product
    {
        $product = $this->model->newInstance($attributes);
        $product->company_id = $company->id;
        $product->save();

        return $product;
    }

    /**
     * @param  array<string, mixed>  $attributes
     */
    public function update(Product $product, array $attributes): Product
    {
        $product->update($attributes);

        return $product;
    }

    public function delete(Product $product): void
    {
        $product->delete();
    }

    /**
     * @param  InventoryFilters  $filters
     * @return Builder<Product>
     */
    private function scoped(User $company, array $filters): Builder
    {
        return $this->model->newQuery()
            ->ownedBy($company)
            ->nameMatching($filters['search'] ?? null)
            ->enteredBetween($filters['from'] ?? null, $filters['to'] ?? null);
    }
}
