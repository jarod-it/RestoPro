<?php

namespace App\Services;

use App\Enums\ContractType;
use App\Models\Contract;
use App\Models\User;
use App\Repositories\Contracts\CompanyContractRepositoryInterface;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

/**
 * Everything a restaurant does with its own offers: list, create, update and
 * delete, including the cover picture stored on the public disk.
 */
class CompanyOfferService
{
    private const IMAGE_DIRECTORY = 'offers';

    public function __construct(
        private readonly CompanyContractRepositoryInterface $contracts,
    ) {}

    /**
     * @return array{offers: list<array<string, mixed>>, types: list<array{value: string, label: string}>}
     */
    public function listProps(User $company): array
    {
        return [
            'offers' => array_values(
                $this->contracts->forCompany($company)
                    ->map($this->toCard(...))
                    ->all(),
            ),
            'types' => ContractType::options(),
        ];
    }

    /**
     * @return array{offer: array<string, mixed>|null, types: list<array{value: string, label: string}>}
     */
    public function formProps(?Contract $contract = null): array
    {
        return [
            'offer' => $contract === null ? null : $this->toForm($contract),
            'types' => ContractType::options(),
        ];
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function create(User $company, array $data, ?UploadedFile $image): Contract
    {
        return $this->contracts->create($company, $this->toAttributes($data, $image));
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function update(Contract $contract, array $data, ?UploadedFile $image): Contract
    {
        $previous = $contract->image_path;

        $updated = $this->contracts->update($contract, $this->toAttributes($data, $image));

        if ($image !== null && $previous !== null) {
            Storage::disk('public')->delete($previous);
        }

        return $updated;
    }

    public function delete(Contract $contract): void
    {
        $path = $contract->image_path;

        $this->contracts->delete($contract);

        if ($path !== null) {
            Storage::disk('public')->delete($path);
        }
    }

    /**
     * @param  list<string>  $ids
     */
    public function deleteMany(User $company, array $ids): int
    {
        $deleted = $this->contracts->deleteManyOwnedBy($company, $ids);

        foreach ($deleted as $contract) {
            if ($contract->image_path !== null) {
                Storage::disk('public')->delete($contract->image_path);
            }
        }

        return count($deleted);
    }

    /**
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     */
    private function toAttributes(array $data, ?UploadedFile $image): array
    {
        $attributes = [
            'title' => $data['title'],
            'city' => $data['city'],
            'description' => $data['description'],
            'hourly_rate' => $data['hourly_rate'],
            'contract_type' => ContractType::from($data['contract_type']),
            'weekly_hours' => $data['weekly_hours'],
            'starts_on' => $data['starts_on'],
            'ends_on' => $data['ends_on'] ?? null,
            'published_at' => $data['is_published'] ? now() : null,
        ];

        if ($image !== null) {
            $attributes['image_path'] = $image->store(self::IMAGE_DIRECTORY, 'public');
        }

        return $attributes;
    }

    /**
     * @return array<string, mixed>
     */
    private function toCard(Contract $contract): array
    {
        return [
            'id' => $contract->id,
            'title' => $contract->title,
            'city' => $contract->city,
            'description' => $contract->description,
            'hourly_rate' => (float) $contract->hourly_rate,
            'contract_type' => $contract->contract_type->label(),
            'contract_type_value' => $contract->contract_type->value,
            'weekly_hours' => $contract->weekly_hours,
            'starts_on' => $contract->starts_on->toDateString(),
            'ends_on' => $contract->ends_on?->toDateString(),
            'is_published' => $contract->published_at !== null,
            'applications_count' => (int) ($contract->applications_count ?? 0),
            'image_url' => $contract->imageUrl(),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    private function toForm(Contract $contract): array
    {
        return [
            'id' => $contract->id,
            'title' => $contract->title,
            'city' => $contract->city,
            'description' => $contract->description,
            'hourly_rate' => (float) $contract->hourly_rate,
            'contract_type' => $contract->contract_type->value,
            'weekly_hours' => $contract->weekly_hours,
            'starts_on' => $contract->starts_on->toDateString(),
            'ends_on' => $contract->ends_on?->toDateString(),
            'is_published' => $contract->published_at !== null,
            'image_url' => $contract->imageUrl(),
        ];
    }
}
