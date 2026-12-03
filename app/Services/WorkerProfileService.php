<?php

namespace App\Services;

use App\Enums\AvailabilityType;
use App\Models\User;
use App\Models\WorkerProfile;
use App\Repositories\Contracts\WorkerProfileRepositoryInterface;
use App\Support\WorkerProfileFilters;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

/**
 * The availability a worker publishes, and the search a restaurant runs over
 * those profiles.
 */
class WorkerProfileService
{
    private const PER_PAGE = 9;

    public function __construct(
        private readonly WorkerProfileRepositoryInterface $profiles,
    ) {}

    /**
     * @return array{profile: array<string, mixed>|null, availabilities: list<array{value: string, label: string}>}
     */
    public function editProps(User $worker): array
    {
        $profile = $this->profiles->forWorker($worker);

        return [
            'profile' => $profile === null ? null : $this->toForm($profile),
            'availabilities' => AvailabilityType::options(),
        ];
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function save(User $worker, array $data): WorkerProfile
    {
        $published = (bool) ($data['is_published'] ?? false);

        unset($data['is_published']);

        return $this->profiles->save($worker, $data, $published);
    }

    /**
     * @return array<string, mixed>
     */
    public function searchProps(WorkerProfileFilters $filters): array
    {
        $page = $this->profiles->paginateMatching($filters, self::PER_PAGE);

        return [
            'profiles' => $this->transform($page),
            'filters' => $filters->toArray(),
            'cities' => $this->profiles->availableCities(),
            'availabilities' => AvailabilityType::options(),
        ];
    }

    /**
     * @param  LengthAwarePaginator<int, WorkerProfile>  $page
     * @return array<string, mixed>
     */
    private function transform(LengthAwarePaginator $page): array
    {
        return [
            'data' => array_map($this->toCard(...), $page->items()),
            'meta' => [
                'current_page' => $page->currentPage(),
                'last_page' => $page->lastPage(),
                'total' => $page->total(),
            ],
            'links' => [
                'previous' => $page->previousPageUrl(),
                'next' => $page->nextPageUrl(),
            ],
        ];
    }

    /**
     * @return array<string, mixed>
     */
    private function toCard(WorkerProfile $profile): array
    {
        return [
            'id' => $profile->id,
            'name' => $profile->user->name,
            'headline' => $profile->headline,
            'bio' => $profile->bio,
            'city' => $profile->city,
            'desired_hourly_rate' => (float) $profile->desired_hourly_rate,
            'availability' => $profile->availability_type->label(),
            'available_from' => $profile->available_from->toDateString(),
            'available_to' => $profile->available_to?->toDateString(),
            'works_weekdays' => $profile->works_weekdays,
            'works_weekends' => $profile->works_weekends,
            'years_experience' => $profile->years_experience,
            'has_cv' => $profile->user->hasCv(),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    private function toForm(WorkerProfile $profile): array
    {
        return [
            'headline' => $profile->headline,
            'bio' => $profile->bio,
            'city' => $profile->city,
            'desired_hourly_rate' => (float) $profile->desired_hourly_rate,
            'availability_type' => $profile->availability_type->value,
            'available_from' => $profile->available_from->toDateString(),
            'available_to' => $profile->available_to?->toDateString(),
            'works_weekdays' => $profile->works_weekdays,
            'works_weekends' => $profile->works_weekends,
            'years_experience' => $profile->years_experience,
            'is_published' => $profile->published_at !== null,
        ];
    }
}
