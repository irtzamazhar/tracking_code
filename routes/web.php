<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Settings\TrackingCodeController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::prefix('customer')->name('customer.')->group(function () {
    // Customer-facing area (cookie banner + tracking injector run here).
    // Catch-all so the banner appears on all /customer/* routes.
    Route::get('/{any?}', function () {
        return Inertia::render('Customer/Demo');
    })->where('any', '.*')->name('page');
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::prefix('settings')->name('settings.')->group(function () {
        Route::get('/', function () {
            return Inertia::render('Settings/Index');
        })->name('index');

        Route::resource('tracking-codes', TrackingCodeController::class)
            ->except(['show'])
            ->parameters(['tracking-codes' => 'trackingCode']);
    });
});

require __DIR__ . '/auth.php';
