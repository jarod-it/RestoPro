<?php

namespace App\Models;

use Database\Factories\ProductFactory;
use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * A line of the inventory held by a restaurant.
 *
 * @property string $id
 * @property string $company_id
 * @property string $name
 * @property int $quantity
 * @property int $purchase_price_cents
 * @property int $selling_price_cents
 * @property Carbon $created_at
 * @property Carbon $updated_at
 */
class Product extends Model
{
    /** @use HasFactory<ProductFactory> */
    use HasFactory, HasUuids;

    protected $fillable = [
        'name',
        'quantity',
        'purchase_price_cents',
        'selling_price_cents',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'quantity' => 'integer',
            'purchase_price_cents' => 'integer',
            'selling_price_cents' => 'integer',
        ];
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function company(): BelongsTo
    {
        return $this->belongsTo(User::class, 'company_id');
    }

    /**
     * @param  Builder<Product>  $query
     * @return Builder<Product>
     */
    #[Scope]
    protected function ownedBy(Builder $query, User $company): Builder
    {
        return $query->where('company_id', $company->id);
    }

    /**
     * Restreint aux produits entres dans l'inventaire sur une periode. Les deux
     * bornes sont optionnelles, pour que la page accepte une date seule.
     *
     * @param  Builder<Product>  $query
     * @return Builder<Product>
     */
    #[Scope]
    protected function enteredBetween(Builder $query, ?string $from, ?string $to): Builder
    {
        return $query
            ->when($from !== null, fn (Builder $q): Builder => $q->whereDate('created_at', '>=', $from))
            ->when($to !== null, fn (Builder $q): Builder => $q->whereDate('created_at', '<=', $to));
    }

    /**
     * @param  Builder<Product>  $query
     * @return Builder<Product>
     */
    #[Scope]
    protected function nameMatching(Builder $query, ?string $term): Builder
    {
        return $query->when(
            filled($term),
            fn (Builder $q): Builder => $q->where('name', 'like', '%'.$term.'%'),
        );
    }
}
