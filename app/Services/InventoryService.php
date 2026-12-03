<?php

namespace App\Services;

use App\Models\Product;
use App\Models\User;
use App\Repositories\Contracts\ProductRepositoryInterface;

/**
 * The inventory of a restaurant: stock levels, prices and the value of the
 * whole selection.
 *
 * @phpstan-import-type InventoryFilters from ProductRepositoryInterface
 */
class InventoryService
{
    private const PER_PAGE = 20;

    public function __construct(
        private readonly ProductRepositoryInterface $products,
    ) {}

    /**
     * @param  InventoryFilters  $filters
     * @return array<string, mixed>
     */
    public function indexProps(User $company, array $filters): array
    {
        $page = $this->products->paginateFor($company, $filters, self::PER_PAGE);

        return [
            'products' => [
                'data' => array_map($this->toRow(...), $page->items()),
                'meta' => [
                    'current_page' => $page->currentPage(),
                    'last_page' => $page->lastPage(),
                    'total' => $page->total(),
                ],
                'links' => [
                    'previous' => $page->previousPageUrl(),
                    'next' => $page->nextPageUrl(),
                ],
            ],
            'totals' => $this->products->totalsFor($company, $filters),
            'filters' => [
                'search' => $filters['search'] ?? null,
                'from' => $filters['from'] ?? null,
                'to' => $filters['to'] ?? null,
            ],
        ];
    }

    /**
     * @return array{product: array<string, mixed>|null}
     */
    public function formProps(?Product $product = null): array
    {
        return [
            'product' => $product === null ? null : $this->toRow($product),
        ];
    }

    /**
     * @param  array<string, mixed>  $attributes
     */
    public function create(User $company, array $attributes): Product
    {
        return $this->products->create($company, $attributes);
    }

    /**
     * @param  array<string, mixed>  $attributes
     */
    public function update(Product $product, array $attributes): Product
    {
        return $this->products->update($product, $attributes);
    }

    public function delete(Product $product): void
    {
        $this->products->delete($product);
    }

    /**
     * @return array<string, mixed>
     */
    private function toRow(Product $product): array
    {
        return [
            'id' => $product->id,
            'name' => $product->name,
            'quantity' => $product->quantity,
            'purchase_price_cents' => $product->purchase_price_cents,
            'selling_price_cents' => $product->selling_price_cents,
            'entered_on' => $product->created_at->toDateString(),
        ];
    }
}
