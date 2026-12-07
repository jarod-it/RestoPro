<?php

use App\Http\Controllers\Auth\ProfileLoginController;
use App\Http\Controllers\Client\ContractApplicationController;
use App\Http\Controllers\Client\ContractSearchController;
use App\Http\Controllers\Client\DashboardController;
use App\Http\Controllers\DemoRequestController;
use App\Http\Controllers\LegalController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'index')->name('home');

Route::get('politique-de-confidentialite', [LegalController::class, 'privacy'])
    ->name('legal.privacy');

Route::get('utilisation-des-donnees', [LegalController::class, 'dataUsage'])
    ->name('legal.data-usage');

Route::get('demander-une-demo', [DemoRequestController::class, 'create'])->name('demo.create');
Route::post('demander-une-demo', [DemoRequestController::class, 'store'])->name('demo.store');

Route::middleware('guest')->group(function () {
    Route::post('login/enter', [ProfileLoginController::class, 'enter'])->name('login.enter');

    // Le portail d'un restaurant vit derriere sa cle: sans elle, aucun ecran
    // de connexion n'est accessible.
    Route::prefix('{accessKey}')
        ->whereAlphaNumeric('accessKey')
        ->group(function () {
            Route::get('login/worker', [ProfileLoginController::class, 'worker'])
                ->name('login.worker');

            Route::get('login/company', [ProfileLoginController::class, 'company'])
                ->name('login.company');
        });
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', DashboardController::class)->name('dashboard');

    Route::get('contrats', ContractSearchController::class)->name('contracts.index');

    Route::get('contrats/{contract}/postuler', [ContractApplicationController::class, 'create'])
        ->name('contracts.apply.create');

    Route::post('contrats/{contract}/postuler', [ContractApplicationController::class, 'store'])
        ->name('contracts.apply.store');
});

require __DIR__.'/settings.php';
require __DIR__.'/company.php';
require __DIR__.'/admin.php';
