<?php

namespace App\Http\Middleware;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Notifications\DatabaseNotification;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'auth' => [
                'user' => $request->user(),
            ],
            'sidebarOpen' => ! $request->hasCookie('sidebar_state') || $request->cookie('sidebar_state') === 'true',
            'notifications' => $this->notifications($request),
        ];
    }

    /**
     * Recent notifications of the signed in account, for the bell in the
     * sidebar. Guests get an empty centre rather than a null to guard.
     *
     * @return array{unread: int, items: list<array<string, mixed>>}
     */
    private function notifications(Request $request): array
    {
        $user = $request->user();

        if (! $user instanceof User) {
            return ['unread' => 0, 'items' => []];
        }

        $items = $user->notifications()
            ->latest()
            ->limit(12)
            ->get()
            ->map(fn (DatabaseNotification $notification): array => [
                'id' => $notification->id,
                'read' => $notification->read_at !== null,
                'created_at' => $notification->created_at?->diffForHumans(),
                'data' => $notification->data,
            ])
            ->all();

        return [
            'unread' => $user->unreadNotifications()->count(),
            'items' => array_values($items),
        ];
    }
}
