<?php

namespace App\Http\Controllers\Auth;

use App\Enums\AccountType;
use App\Http\Controllers\Controller;
use App\Models\User;
use App\Support\AccessKey;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Inertia\Response;
use Laravel\Fortify\Features;

/**
 * Each restaurant has its own portal, reached through the key that prefixes
 * its login URLs. Without a known key there is no login screen to reach.
 */
class ProfileLoginController extends Controller
{
    /**
     * @throws ValidationException
     */
    public function enter(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'access_key' => ['required', 'string', 'max:32'],
            'space' => ['required', 'in:company,worker'],
        ], [], [
            'access_key' => 'clé d accès',
            'space' => 'espace',
        ]);

        $key = trim($validated['access_key']);

        if (! AccessKey::looksValid($key) || $this->restaurantFor($key) === null) {
            throw ValidationException::withMessages([
                'access_key' => 'Cette clé ne correspond à aucun restaurant.',
            ]);
        }

        return redirect()->route(
            $validated['space'] === 'company' ? 'login.company' : 'login.worker',
            ['accessKey' => $key],
        );
    }

    public function worker(Request $request, string $accessKey): Response
    {
        return $this->screen($request, $accessKey, AccountType::Worker);
    }

    public function company(Request $request, string $accessKey): Response
    {
        return $this->screen($request, $accessKey, AccountType::Company);
    }

    private function screen(
        Request $request,
        string $accessKey,
        AccountType $accountType,
    ): Response {
        $company = $this->restaurantFor($accessKey);

        abort_if($company === null, 404);

        return inertia('auth/login', [
            'accountType' => $accountType->value,
            'accountTypeLabel' => $accountType->label(),
            'accessKey' => $accessKey,
            'restaurantName' => $company->name,
            'canResetPassword' => Features::enabled(Features::resetPasswords()),
            'status' => $request->session()->get('status'),
        ]);
    }

    private function restaurantFor(string $accessKey): ?User
    {
        return User::query()
            ->where('account_type', AccountType::Company)
            ->where('access_key', $accessKey)
            ->first();
    }
}
