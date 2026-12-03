<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Container\Attributes\CurrentUser;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

/**
 * The notification center shared by both spaces.
 */
class NotificationController extends Controller
{
    public function read(Request $request, string $notification, #[CurrentUser('web')] User $user): RedirectResponse
    {
        $user->unreadNotifications()
            ->whereKey($notification)
            ->update(['read_at' => now()]);

        return back();
    }

    public function readAll(#[CurrentUser('web')] User $user): RedirectResponse
    {
        $user->unreadNotifications->markAsRead();

        return back();
    }
}
