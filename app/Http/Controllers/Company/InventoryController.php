<?php

namespace App\Http\Controllers\Company;

use App\Http\Controllers\Controller;
use App\Http\Requests\Company\ProductRequest;
use App\Models\Product;
use App\Models\User;
use App\Services\InventoryService;
use Illuminate\Container\Attributes\CurrentUser;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Inventory of the signed in restaurant.
 */
class InventoryController extends Controller
{
    public function __construct(private readonly InventoryService $inventory) {}

    public function index(Request $request, #[CurrentUser('web')] User $company): Response
    {
        $filters = [
            'search' => $request->string('search')->trim()->toString() ?: null,
            'from' => $request->date('from')?->toDateString(),
            'to' => $request->date('to')?->toDateString(),
        ];

        return inertia('company/inventory/index', $this->inventory->indexProps($company, $filters));
    }

    public function create(): Response
    {
        return inertia('company/inventory/create', $this->inventory->formProps());
    }

    public function store(ProductRequest $request, #[CurrentUser('web')] User $company): RedirectResponse
    {
        $product = $this->inventory->create($company, $request->toAttributes());

        return $this->back($product->name.' ajouté à l inventaire.');
    }

    public function edit(Product $product): Response
    {
        Gate::authorize('update', $product);

        return inertia('company/inventory/edit', $this->inventory->formProps($product));
    }

    public function update(ProductRequest $request, Product $product): RedirectResponse
    {
        Gate::authorize('update', $product);

        $this->inventory->update($product, $request->toAttributes());

        return $this->back($product->name.' mis à jour.');
    }

    public function destroy(Product $product): RedirectResponse
    {
        Gate::authorize('delete', $product);

        $name = $product->name;

        $this->inventory->delete($product);

        return $this->back($name.' retiré de l inventaire.');
    }

    private function back(string $message): RedirectResponse
    {
        Inertia::flash('toast', ['type' => 'success', 'message' => $message]);

        return to_route('company.inventory.index');
    }
}
