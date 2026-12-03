<?php

namespace App\Models;

use App\Enums\AvailabilityType;
use Carbon\CarbonImmutable;
use Database\Factories\WorkerProfileFactory;
use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * The availability a worker publishes so restaurants can find them.
 *
 * @property string $id
 * @property string $user_id
 * @property string $headline
 * @property string $bio
 * @property string $city
 * @property string $desired_hourly_rate
 * @property AvailabilityType $availability_type
 * @property Carbon $available_from
 * @property Carbon|null $available_to
 * @property bool $works_weekdays
 * @property bool $works_weekends
 * @property int $years_experience
 * @property CarbonImmutable|null $published_at
 * @property-read User $user
 */
class WorkerProfile extends Model
{
    /** @use HasFactory<WorkerProfileFactory> */
    use HasFactory, HasUuids;

    protected $fillable = [
        'headline',
        'bio',
        'city',
        'desired_hourly_rate',
        'availability_type',
        'available_from',
        'available_to',
        'works_weekdays',
        'works_weekends',
        'years_experience',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'availability_type' => AvailabilityType::class,
            'desired_hourly_rate' => 'decimal:2',
            'available_from' => 'date',
            'available_to' => 'date',
            'works_weekdays' => 'boolean',
            'works_weekends' => 'boolean',
            'years_experience' => 'integer',
            'published_at' => 'datetime',
        ];
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * @param  Builder<WorkerProfile>  $query
     * @return Builder<WorkerProfile>
     */
    #[Scope]
    protected function published(Builder $query): Builder
    {
        return $query->whereNotNull('published_at')->where('published_at', '<=', now());
    }
}
