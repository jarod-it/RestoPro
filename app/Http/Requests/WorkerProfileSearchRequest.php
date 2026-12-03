<?php

namespace App\Http\Requests;

use App\Enums\AvailabilityType;
use App\Support\WorkerProfileFilters;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class WorkerProfileSearchRequest extends FormRequest
{
    private const ANY = 'tous';

    /**
     * Le formulaire envoie « tous » pour une liste deroulante laissee sur son
     * option neutre: Radix interdit la valeur vide. On la traite comme absente
     * avant la validation, sinon la regle enum la refuserait.
     */
    protected function prepareForValidation(): void
    {
        $neutral = [];

        foreach (['city', 'availability'] as $field) {
            if ($this->input($field) === self::ANY) {
                $neutral[$field] = null;
            }
        }

        if ($neutral !== []) {
            $this->merge($neutral);
        }
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'search' => ['nullable', 'string', 'max:120'],
            'city' => ['nullable', 'string', 'max:120'],
            'availability' => ['nullable', Rule::enum(AvailabilityType::class)],
            'max_hourly_rate' => ['nullable', 'numeric', 'min:0', 'max:999'],
            'available_from' => ['nullable', 'date_format:Y-m-d'],
            'weekdays' => ['nullable', 'boolean'],
            'weekends' => ['nullable', 'boolean'],
        ];
    }

    public function filters(): WorkerProfileFilters
    {
        return WorkerProfileFilters::fromArray($this->validated());
    }
}
