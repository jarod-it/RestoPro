<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use RuntimeException;
use Symfony\Component\HttpFoundation\StreamedResponse;

/**
 * The CV a worker keeps on file. It is stored on the private disk: only the
 * restaurants a worker applied to may read it, never the public web root.
 */
class CvService
{
    private const DIRECTORY = 'cv';

    private const DISK = 'local';

    public function store(User $worker, UploadedFile $file): User
    {
        $previous = $worker->cv_path;

        $stored = $file->store(self::DIRECTORY, self::DISK);

        if ($stored === false) {
            throw new RuntimeException('Le CV n a pas pu être enregistré.');
        }

        $worker->cv_path = $stored;
        $worker->cv_original_name = $file->getClientOriginalName();
        $worker->cv_uploaded_at = now();
        $worker->save();

        if ($previous !== null) {
            Storage::disk(self::DISK)->delete($previous);
        }

        return $worker;
    }

    public function remove(User $worker): void
    {
        $path = $worker->cv_path;

        $worker->cv_path = null;
        $worker->cv_original_name = null;
        $worker->cv_uploaded_at = null;
        $worker->save();

        if ($path !== null) {
            Storage::disk(self::DISK)->delete($path);
        }
    }

    public function exists(User $worker): bool
    {
        return $worker->cv_path !== null
            && Storage::disk(self::DISK)->exists($worker->cv_path);
    }

    public function download(User $worker): StreamedResponse
    {
        return Storage::disk(self::DISK)->download(
            (string) $worker->cv_path,
            $worker->cv_original_name ?? 'cv.pdf',
        );
    }

    /**
     * @return array{has_cv: bool, original_name: string|null, uploaded_at: string|null}
     */
    public function props(User $worker): array
    {
        return [
            'has_cv' => $worker->hasCv(),
            'original_name' => $worker->cv_original_name,
            'uploaded_at' => $worker->cv_uploaded_at?->toDateString(),
        ];
    }
}
