<?php

use App\Http\Controllers\Company\HiringRequestController;
use App\Http\Controllers\Company\InventoryController;
use App\Http\Controllers\Company\OfferController;
use App\Http\Controllers\Company\TalentSearchController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'verified', 'company'])
    ->prefix('entreprise')
    ->name('company.')
    ->group(function () {
        Route::get('offres', [OfferController::class, 'index'])->name('offers.index');
        Route::get('offres/creer', [OfferController::class, 'create'])->name('offers.create');
        Route::post('offres', [OfferController::class, 'store'])->name('offers.store');
        Route::delete('offres', [OfferController::class, 'destroyMany'])->name('offers.destroy-many');

        Route::get('profils', TalentSearchController::class)->name('talents.index');

        Route::get('demandes-embauche', [HiringRequestController::class, 'index'])
            ->name('hiring-requests.index');

        Route::get('demandes-embauche/{application}/cv', [HiringRequestController::class, 'downloadCv'])
            ->name('hiring-requests.cv');

        Route::get('inventaire', [InventoryController::class, 'index'])->name('inventory.index');
        Route::get('inventaire/ajouter', [InventoryController::class, 'create'])->name('inventory.create');
        Route::post('inventaire', [InventoryController::class, 'store'])->name('inventory.store');
        Route::get('inventaire/{product}/modifier', [InventoryController::class, 'edit'])->name('inventory.edit');
        Route::put('inventaire/{product}', [InventoryController::class, 'update'])->name('inventory.update');
        Route::delete('inventaire/{product}', [InventoryController::class, 'destroy'])->name('inventory.destroy');

        Route::get('offres/{offer}/modifier', [OfferController::class, 'edit'])->name('offers.edit');
        Route::put('offres/{offer}', [OfferController::class, 'update'])->name('offers.update');
        Route::delete('offres/{offer}', [OfferController::class, 'destroy'])->name('offers.destroy');
    });
