<?php

use App\Http\Controllers\Company\OfferController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'verified', 'company'])
    ->prefix('entreprise')
    ->name('company.')
    ->group(function () {
        Route::get('offres', [OfferController::class, 'index'])->name('offers.index');
        Route::get('offres/creer', [OfferController::class, 'create'])->name('offers.create');
        Route::post('offres', [OfferController::class, 'store'])->name('offers.store');
        Route::delete('offres', [OfferController::class, 'destroyMany'])->name('offers.destroy-many');

        Route::get('offres/{offer}/modifier', [OfferController::class, 'edit'])->name('offers.edit');
        Route::put('offres/{offer}', [OfferController::class, 'update'])->name('offers.update');
        Route::delete('offres/{offer}', [OfferController::class, 'destroy'])->name('offers.destroy');
    });
