<?php

namespace App\Providers;

use App\Models\TrackingCode;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Vite::prefetch(concurrency: 3);

        // Ensure TrackingCode route-model binding is always scoped to the
        // authenticated user (prevents accessing other users' tracking codes).
        Route::bind('trackingCode', function (string $value) {
            $userId = auth()->id();

            return TrackingCode::query()
                ->whereKey($value)
                ->where('user_id', $userId)
                ->firstOrFail();
        });
    }
}
