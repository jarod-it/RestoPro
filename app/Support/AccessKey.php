<?php

namespace App\Support;

use Illuminate\Support\Str;

/**
 * The key that prefixes the login URLs of a restaurant. Mixed case and digits,
 * long enough that it cannot be guessed, short enough to be typed once.
 */
final class AccessKey
{
    public const LENGTH = 18;

    private const ALPHABET = 'abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789';

    public static function generate(): string
    {
        $alphabet = self::ALPHABET;
        $max = mb_strlen($alphabet) - 1;
        $key = '';

        for ($index = 0; $index < self::LENGTH; $index++) {
            $key .= $alphabet[random_int(0, $max)];
        }

        return $key;
    }

    public static function looksValid(string $candidate): bool
    {
        return Str::length($candidate) === self::LENGTH
            && preg_match('/^[a-zA-Z0-9]+$/', $candidate) === 1;
    }
}
