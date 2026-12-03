<?php

namespace App\Support;

use App\Enums\AvailabilityType;
use Carbon\CarbonImmutable;
use Carbon\Exceptions\InvalidFormatException;

/**
 * The criteria a restaurant applied when looking for staff.
 *
 * @phpstan-type WorkerProfileFiltersShape array{search: string|null, city: string|null, availability: string|null, max_hourly_rate: float|null, available_from: string|null, weekdays: bool, weekends: bool}
 */
final readonly class WorkerProfileFilters
{
    public function __construct(
        public ?string $search = null,
        public ?string $city = null,
        public ?AvailabilityType $availability = null,
        public ?float $maxHourlyRate = null,
        public ?CarbonImmutable $availableFrom = null,
        public bool $weekdays = false,
        public bool $weekends = false,
    ) {}

    /**
     * @param  array<string, mixed>  $input
     */
    public static function fromArray(array $input): self
    {
        return new self(
            search: self::trimmedOrNull($input['search'] ?? null),
            city: self::trimmedOrNull($input['city'] ?? null),
            availability: is_string($input['availability'] ?? null)
                ? AvailabilityType::tryFrom($input['availability'])
                : null,
            maxHourlyRate: isset($input['max_hourly_rate']) && $input['max_hourly_rate'] !== ''
                ? (float) $input['max_hourly_rate']
                : null,
            availableFrom: self::dateOrNull($input['available_from'] ?? null),
            weekdays: filter_var($input['weekdays'] ?? false, FILTER_VALIDATE_BOOL),
            weekends: filter_var($input['weekends'] ?? false, FILTER_VALIDATE_BOOL),
        );
    }

    /**
     * @return WorkerProfileFiltersShape
     */
    public function toArray(): array
    {
        return [
            'search' => $this->search,
            'city' => $this->city,
            'availability' => $this->availability?->value,
            'max_hourly_rate' => $this->maxHourlyRate,
            'available_from' => $this->availableFrom?->toDateString(),
            'weekdays' => $this->weekdays,
            'weekends' => $this->weekends,
        ];
    }

    public function isEmpty(): bool
    {
        return $this->search === null
            && $this->city === null
            && $this->availability === null
            && $this->maxHourlyRate === null
            && $this->availableFrom === null
            && ! $this->weekdays
            && ! $this->weekends;
    }

    private static function trimmedOrNull(mixed $value): ?string
    {
        if (! is_string($value)) {
            return null;
        }

        $trimmed = trim($value);

        return $trimmed === '' ? null : $trimmed;
    }

    private static function dateOrNull(mixed $value): ?CarbonImmutable
    {
        $date = self::trimmedOrNull($value);

        if ($date === null) {
            return null;
        }

        try {
            return CarbonImmutable::createFromFormat('!Y-m-d', $date);
        } catch (InvalidFormatException) {
            return null;
        }
    }
}
