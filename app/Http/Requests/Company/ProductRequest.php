<?php

namespace App\Http\Requests\Company;

use Illuminate\Foundation\Http\FormRequest;

class ProductRequest extends FormRequest
{
    /**
     * Les montants arrivent en dollars depuis le formulaire et sont stockes en
     * centimes: la conversion se fait ici, pour que le service ne recoive
     * jamais qu'une seule unite.
     *
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:160'],
            'quantity' => ['required', 'integer', 'min:0', 'max:1000000'],
            'purchase_price' => ['required', 'numeric', 'min:0', 'max:100000'],
            'selling_price' => ['required', 'numeric', 'min:0', 'max:100000'],
        ];
    }

    /**
     * @return array{name: string, quantity: int, purchase_price_cents: int, selling_price_cents: int}
     */
    public function toAttributes(): array
    {
        return [
            'name' => $this->string('name')->trim()->toString(),
            'quantity' => $this->integer('quantity'),
            'purchase_price_cents' => (int) round($this->float('purchase_price') * 100),
            'selling_price_cents' => (int) round($this->float('selling_price') * 100),
        ];
    }

    /**
     * @return array<string, string>
     */
    public function attributes(): array
    {
        return [
            'name' => 'nom du produit',
            'quantity' => 'quantité',
            'purchase_price' => 'prix d achat',
            'selling_price' => 'prix de vente',
        ];
    }
}
