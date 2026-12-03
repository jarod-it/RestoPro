<?php

namespace App\Policies;

use App\Enums\AccountType;
use App\Models\Contract;
use App\Models\ContractApplication;
use App\Models\User;
use Illuminate\Auth\Access\Response;

class ContractApplicationPolicy
{
    /**
     * A restaurant reads an application, and the CV attached to it, only when
     * the offer it was filed on is its own.
     */
    public function view(User $user, ContractApplication $application): Response
    {
        if (! $user->isCompany()) {
            return Response::deny('Espace réservé aux comptes entreprise.');
        }

        return $application->contract->company_id === $user->id
            ? Response::allow()
            : Response::deny('Cette candidature concerne un autre restaurant.');
    }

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
