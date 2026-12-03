<?php

namespace App\Notifications;

use App\Models\ContractApplication;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;

/**
 * Tells a restaurant that a worker applied to one of its offers. Stored in the
 * database so it shows up in the notification center.
 */
class ApplicationReceived extends Notification
{
    use Queueable;

    public function __construct(private readonly ContractApplication $application) {}

    /**
     * @return list<string>
     */
    public function via(object $notifiable): array
    {
        return ['database'];
    }

    /**
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        $contract = $this->application->contract;

        return [
            'type' => 'application_received',
            'application_id' => $this->application->id,
            'contract_id' => $contract->id,
            'contract_title' => $contract->title,
            'worker_name' => $this->application->user->name,
            'has_cv' => $this->application->user->hasCv(),
            'title' => 'Nouvelle demande d embauche',
            'body' => $this->application->user->name.' a postulé pour '.$contract->title.'.',
        ];
    }
}
