<?php

namespace App\Repositories\Eloquent;

use App\Models\User;
use App\Models\WorkerProfile;
use App\Repositories\Contracts\WorkerProfileRepositoryInterface;
use App\Support\WorkerProfileFilters;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Builder;

/**
 * Eloquent implementation backed by the WorkerProfile model.
 */
class WorkerProfileRepository implements WorkerProfileRepositoryInterface
{
    public function __construct(private readonly WorkerProfile $model) {}

    public function forWorker(User $worker): ?WorkerProfile
    {
        return $this->model->newQuery()->where('user_id', $worker->id)->first();
    }

    public function publishedCount(): int
    {
        return $this->model->newQuery()->published()->count();
    }

    /**
     * @param  array<string, mixed>  $attributes
     */
    public function save(User $worker, array $attributes, bool $published): WorkerProfile
    {
        $profile = $this->forWorker($worker) ?? $this->model->newInstance();

        $profile->fill($attributes);
        $profile->user_id = $worker->id;
        $profile->published_at = $published ? ($profile->published_at ?? now()) : null;
        $profile->save();

        return $profile;
    }

    /**
     * @return LengthAwarePaginator<int, WorkerProfile>
     */
    public function paginateMatching(WorkerProfileFilters $filters, int $perPage = 9): LengthAwarePaginator
    {
        return $this->model->newQuery()
            ->published()
            ->with('user')
            ->when($filters->search, fn (Builder $query, string $search): Builder => $query->where(
                fn (Builder $scoped): Builder => $scoped
                    ->where('headline', 'like', "%{$search}%")
                    ->orWhere('bio', 'like', "%{$search}%")
                    ->orWhereHas('user', fn (Builder $user) => $user->where('name', 'like', "%{$search}%")),
            ))
            ->when($filters->city, fn (Builder $query, string $city): Builder => $query->where('city', $city))
            ->when($filters->availability, fn (Builder $query): Builder => $query->where(
                'availability_type',
                $filters->availability?->value,
            ))
            ->when($filters->maxHourlyRate, fn (Builder $query, float $rate): Builder => $query->where('desired_hourly_rate', '<=', $rate))
            ->when($filters->availableFrom, fn (Builder $query): Builder => $query->where('available_from', '<=', $filters->availableFrom))
            ->when($filters->weekdays, fn (Builder $query): Builder => $query->where('works_weekdays', true))
            ->when($filters->weekends, fn (Builder $query): Builder => $query->where('works_weekends', true))
            ->orderByDesc('published_at')
            ->orderByDesc('id')
            ->paginate($perPage)
            ->withQueryString();
    }

    /**
     * @return list<string>
     */
    public function availableCities(): array
    {
        /** @var list<string> $cities */
        $cities = $this->model->newQuery()
            ->published()
            ->distinct()
            ->orderBy('city')
            ->pluck('city')
            ->all();

        return $cities;
    }
}
