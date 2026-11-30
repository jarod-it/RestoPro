<?php

namespace App\Policies;

use App\Enums\AccountType;
use App\Models\Contract;
use App\Models\User;
use Illuminate\Auth\Access\Response;

class ContractApplicationPolicy
{
    /**
     * Only a worker account may apply, and only once per contract.
     */
    public function create(User $user, Contract $contract): Response
    {
        if ($user->account_type !== AccountType::Worker) {
            return Response::deny('Seul un compte travailleur peut postuler à une offre.');
        }

        if ($contract->published_at === null) {
            return Response::deny('Cette offre n est plus disponible.');
        }

        $alreadyApplied = $contract->applications()
            ->where('user_id', $user->id)
            ->exists();

        return $alreadyApplied
            ? Response::deny('Vous avez déjà postulé à cette offre.')
            : Response::allow();
    }
}
