<?php

namespace App\Enums;

enum AccountType: string
{
    case Worker = 'worker';
    case Company = 'company';

    public function label(): string
    {
        return match ($this) {
            self::Worker => 'Travailleur',
            self::Company => 'Entreprise',
        };
    }

    public function description(): string
    {
        return match ($this) {
            self::Worker => 'Je cherche des contrats en restauration.',
            self::Company => 'Je publie des offres et je recrute.',
        };
    }

    /**
     * @return list<array{value: string, label: string, description: string}>
     */
    public static function options(): array
    {
        return array_map(
            fn (self $type): array => [
                'value' => $type->value,
                'label' => $type->label(),
                'description' => $type->description(),
            ],
            self::cases(),
        );
    }
}
