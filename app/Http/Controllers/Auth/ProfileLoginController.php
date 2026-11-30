<?php

namespace App\Http\Controllers\Auth;

use App\Enums\AccountType;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Response;
use Laravel\Fortify\Features;

/**
 * One login screen per kind of account, so a visitor never wonders which
 * space they are about to enter.
 */
class ProfileLoginController extends Controller
{
    public function worker(Request $request): Response
    {
        return $this->screen($request, AccountType::Worker);
    }

    public function company(Request $request): Response
    {
        return $this->screen($request, AccountType::Company);
    }

    private function screen(Request $request, AccountType $accountType): Response
    {
        return inertia('auth/login', [
            'accountType' => $accountType->value,
            'accountTypeLabel' => $accountType->label(),
            'canResetPassword' => Features::enabled(Features::resetPasswords()),
            'status' => $request->session()->get('status'),
        ]);
    }
}
