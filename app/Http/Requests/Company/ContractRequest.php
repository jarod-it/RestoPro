<?php

namespace App\Http\Requests\Company;

use App\Enums\ContractType;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ContractRequest extends FormRequest
{
    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:120'],
            'city' => ['required', 'string', 'max:120'],
            'description' => ['required', 'string', 'min:30', 'max:2000'],
            'hourly_rate' => ['required', 'numeric', 'min:15', 'max:200'],
            'contract_type' => ['required', Rule::enum(ContractType::class)],
            'weekly_hours' => ['required', 'integer', 'min:1', 'max:60'],
            'starts_on' => ['required', 'date_format:Y-m-d'],
            'ends_on' => ['nullable', 'date_format:Y-m-d', 'after_or_equal:starts_on'],
            'is_published' => ['required', 'boolean'],
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function attributes(): array
    {
        return [
            'title' => 'intitule du poste',
            'city' => 'ville',
            'description' => 'description',
            'hourly_rate' => 'taux horaire',
            'contract_type' => 'type de contrat',
            'weekly_hours' => 'heures par semaine',
            'starts_on' => 'date de debut',
            'ends_on' => 'date de fin',
            'image' => 'photo',
        ];
    }
}
