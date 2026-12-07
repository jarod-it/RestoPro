<?php

use App\Http\Controllers\Client\CalendarController;
use App\Http\Controllers\Client\WorkerProfileController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\Settings\CvController;
use App\Http\Controllers\Settings\ProfileController;
use App\Http\Controllers\Settings\SecurityController;
use Illuminate\Auth\Middleware\RequirePassword;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth'])->group(function () {
    Route::redirect('settings', '/settings/profile');

    Route::get('settings/profile', [ProfileController::class, 'edit'])->name('profile.edit');

    Route::get('mon-calendrier', CalendarController::class)->name('calendar.index');

    Route::get('mon-profil', [WorkerProfileController::class, 'edit'])->name('worker-profile.edit');
    Route::put('mon-profil', [WorkerProfileController::class, 'update'])->name('worker-profile.update');

    Route::get('reglages/cv', [CvController::class, 'edit'])->name('cv.edit');
    Route::post('reglages/cv', [CvController::class, 'update'])->name('cv.update');
    Route::delete('reglages/cv', [CvController::class, 'destroy'])->name('cv.destroy');
    Route::get('reglages/cv/telecharger', [CvController::class, 'download'])->name('cv.download');

    Route::post('notifications/{notification}/lu', [NotificationController::class, 'read'])->name('notifications.read');
    Route::post('notifications/tout-lu', [NotificationController::class, 'readAll'])->name('notifications.read-all');
    Route::patch('settings/profile', [ProfileController::class, 'update'])->name('profile.update');
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::delete('settings/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::get('settings/security', [SecurityController::class, 'edit'])
        ->middleware(RequirePassword::class)
        ->name('security.edit');

    Route::put('settings/password', [SecurityController::class, 'update'])
        ->middleware('throttle:6,1')
        ->name('user-password.update');

    Route::inertia('settings/appearance', 'settings/appearance')->name('appearance.edit');
});

Route::get('.well-known/passkey-endpoints', function () {
    return response()->json([
        'enroll' => route('security.edit'),
        'manage' => route('security.edit'),
    ]);
})->name('well-known.passkeys');
