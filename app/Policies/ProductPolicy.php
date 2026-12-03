<?php

namespace App\Policies;

use App\Models\Product;
use App\Models\User;
use Illuminate\Auth\Access\Response;

class ProductPolicy
{
    public function update(User $user, Product $product): Response
    {
        return $this->owns($user, $product);
    }

    public function delete(User $user, Product $product): Response
    {
        return $this->owns($user, $product);
    }

    private function owns(User $user, Product $product): Response
    {
        if (! $user->isCompany()) {
            return Response::deny('Espace réservé aux comptes entreprise.');
        }

        return $product->company_id === $user->id
            ? Response::allow()
            : Response::deny('Ce produit appartient à un autre restaurant.');
    }
}
