<?php

namespace App\Enums;

enum ApplicationStatus: string
{
    case PendingReview = 'pending_review';
    case Accepted = 'accepted';
    case Rejected = 'rejected';

    public function label(): string
    {
        return match ($this) {
            self::PendingReview => 'En attente de vérification par l entreprise',
            self::Accepted => 'Acceptée',
            self::Rejected => 'Refusée',
        };
    }
}
