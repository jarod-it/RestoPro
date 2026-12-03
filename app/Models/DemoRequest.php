<?php

namespace App\Models;

use Database\Factories\DemoRequestFactory;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

/**
 * A restaurant asking for a demonstration. Accounts are handed out by hand,
 * so this is the only way in for a prospect.
 *
 * @property string $id
 * @property string $restaurant_name
 * @property string $contact_name
 * @property string $email
 * @property string|null $phone
 * @property string|null $city
 * @property string|null $message
 * @property Carbon|null $handled_at
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class DemoRequest extends Model
{
    /** @use HasFactory<DemoRequestFactory> */
    use HasFactory, HasUuids;

    protected $fillable = [
        'restaurant_name',
        'contact_name',
        'email',
        'phone',
        'city',
        'message',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'handled_at' => 'datetime',
        ];
    }
}
