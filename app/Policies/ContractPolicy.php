<?php

namespace App\Policies;

use App\Models\Contract;
use App\Models\User;
use Illuminate\Auth\Access\Response;

class ContractPolicy
{
    /**
     * A restaurant only ever touches the offers it published itself.
     */
    public function update(User $user, Contract $contract): Response
    {
        return $this->owns($user, $contract);
    }

    public function delete(User $user, Contract $contract): Response
    {
        return $this->owns($user, $contract);
    }

    private function owns(User $user, Contract $contract): Response
    {
        if (! $user->isCompany()) {
            return Response::deny('Espace réservé aux comptes entreprise.');
        }

        return $contract->company_id === $user->id
            ? Response::allow()
            : Response::deny('Cette offre appartient à un autre restaurant.');
    }
}
