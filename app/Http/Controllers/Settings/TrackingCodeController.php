<?php

namespace App\Http\Controllers\Settings;

use App\Http\Requests\Settings\TrackingCodeRequest;
use App\Models\TrackingCode;
use App\Models\User;
use Illuminate\Container\Attributes\CurrentUser;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class TrackingCodeController
{
    public function index(#[CurrentUser] User $user): Response
    {
        $trackingCodes = $user
            ->trackingCodes()
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function (TrackingCode $trackingCode) {
                return [
                    'id' => $trackingCode->id,
                    'name' => $trackingCode->name,
                    'is_active' => $trackingCode->is_active,
                    'created_at' => $trackingCode->created_at?->format('M j, Y'),
                    'updated_at' => $trackingCode->updated_at?->format('M j, Y'),
                ];
            });

        return Inertia::render('Settings/TrackingCodes/Index', [
            'trackingCodes' => $trackingCodes,
        ]);
    }

    public function create(#[CurrentUser] User $user): Response
    {
        return Inertia::render('Settings/TrackingCodes/Create');
    }

    public function store(
        TrackingCodeRequest $request,
        #[CurrentUser] User $user
    ): RedirectResponse {
        $data = $request->validated();
        $data['script'] = $this->sanitizeScript($data['script']);

        $user->trackingCodes()->create([
            'name' => $data['name'],
            'script' => $data['script'],
            'is_active' => $data['is_active'] ?? true,
        ]);

        return redirect()->route('settings.tracking-codes.index')
            ->with('success', 'Tracking code created successfully.');
    }

    public function edit(
        TrackingCode $trackingCode,
        #[CurrentUser] User $user
    ): Response {
        abort_unless($user->id === $trackingCode->user_id, 404);

        return Inertia::render('Settings/TrackingCodes/Edit', [
            'trackingCode' => $trackingCode->only(['id', 'name', 'script', 'is_active']),
        ]);
    }

    public function update(
        TrackingCodeRequest $request,
        TrackingCode $trackingCode,
        #[CurrentUser] User $user
    ): RedirectResponse {
        abort_unless($user->id === $trackingCode->user_id, 404);

        $data = $request->validated();
        $data['script'] = $this->sanitizeScript($data['script']);

        $trackingCode->update([
            'name' => $data['name'],
            'script' => $data['script'],
            'is_active' => $data['is_active'] ?? $trackingCode->is_active,
        ]);

        return redirect()->route('settings.tracking-codes.index')
            ->with('success', 'Tracking code updated successfully.');
    }

    public function destroy(
        TrackingCode $trackingCode,
        #[CurrentUser] User $user
    ): RedirectResponse {
        abort_unless($user->id === $trackingCode->user_id, 404);

        $trackingCode->delete();

        return redirect()->route('settings.tracking-codes.index')
            ->with('success', 'Tracking code deleted successfully.');
    }

    private function sanitizeScript(string $script): string
    {
        $script = trim($script);

        // If someone pasted tags anyway, strip them (defense-in-depth).
        $script = preg_replace('/<\s*\/?\s*script\b[^>]*>/i', '', $script) ?? $script;

        return trim($script);
    }
}
