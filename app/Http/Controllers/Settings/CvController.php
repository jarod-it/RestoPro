<?php

namespace App\Http\Controllers\Settings;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Services\CvService;
use Illuminate\Container\Attributes\CurrentUser;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

/**
 * The CV a worker keeps on file, sent along with every application.
 */
class CvController extends Controller
{
    public function __construct(private readonly CvService $cv) {}

    public function edit(#[CurrentUser('web')] User $user): Response
    {
        abort_unless($user->isWorker(), 403, 'Seul un compte travailleur possède un CV.');

        return inertia('client/cv/edit', $this->cv->props($user));
    }

    public function update(Request $request, #[CurrentUser('web')] User $user): RedirectResponse
    {
        abort_unless($user->isWorker(), 403, 'Seul un compte travailleur possède un CV.');

        $request->validate([
            'cv' => ['required', 'file', 'mimes:pdf,doc,docx', 'max:8192'],
        ], [], ['cv' => 'CV']);

        $this->cv->store($user, $request->file('cv'));

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'CV enregistré. Il partira avec vos prochaines candidatures.',
        ]);

        return to_route('cv.edit');
    }

    public function destroy(#[CurrentUser('web')] User $user): RedirectResponse
    {
        abort_unless($user->isWorker(), 403, 'Seul un compte travailleur possède un CV.');

        $this->cv->remove($user);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'CV retiré.']);

        return to_route('cv.edit');
    }

    public function download(#[CurrentUser('web')] User $user): StreamedResponse
    {
        abort_unless($this->cv->exists($user), 404);

        return $this->cv->download($user);
    }
}
