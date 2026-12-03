<?php

namespace App\Http\Requests;

use App\Enums\AvailabilityType;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class WorkerProfileRequest extends FormRequest
{
    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'headline' => ['required', 'string', 'max:120'],
            'bio' => ['required', 'string', 'min:30', 'max:2000'],
            'city' => ['required', 'string', 'max:120'],
            'desired_hourly_rate' => ['required', 'numeric', 'min:15', 'max:200'],
            'availability_type' => ['required', Rule::enum(AvailabilityType::class)],
            'available_from' => ['required', 'date_format:Y-m-d'],
            'available_to' => ['nullable', 'date_format:Y-m-d', 'after_or_equal:available_from'],
            'works_weekdays' => ['required', 'boolean'],
            'works_weekends' => ['required', 'boolean'],
            'years_experience' => ['required', 'integer', 'min:0', 'max:60'],
            'is_published' => ['required', 'boolean'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function attributes(): array
    {
        return [
            'headline' => 'titre du profil',
            'bio' => 'présentation',
            'city' => 'ville',
            'desired_hourly_rate' => 'taux horaire souhaité',
            'availability_type' => 'disponibilité',
            'available_from' => 'disponible à partir du',
            'available_to' => 'disponible jusqu au',
            'years_experience' => 'années d expérience',
        ];
    }
}
