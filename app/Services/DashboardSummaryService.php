<?php

namespace App\Services;

use App\Enums\ApplicationStatus;
use App\Models\Contract;
use App\Models\ContractApplication;
use App\Models\Product;
use App\Models\User;
use App\Repositories\Contracts\CompanyContractRepositoryInterface;
use App\Repositories\Contracts\ContractApplicationRepositoryInterface;
use App\Repositories\Contracts\ProductRepositoryInterface;
use App\Repositories\Contracts\WorkerProfileRepositoryInterface;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Carbon;

/**
 * One readable card per section of the back office, so the dashboard says
 * where things stand without opening every tab.
 *
 * @phpstan-type SummaryFigure array{label: string, value: string}
 * @phpstan-type SummarySection array{key: string, title: string, headline: string, caption: string, tone: string, figures: list<SummaryFigure>}
 */
class DashboardSummaryService
{
    public function __construct(
        private readonly CompanyContractRepositoryInterface $contracts,
        private readonly ContractApplicationRepositoryInterface $applications,
        private readonly ProductRepositoryInterface $products,
        private readonly WorkerProfileRepositoryInterface $profiles,
        private readonly CvService $cvs,
    ) {}

    /**
     * @return array{sections: list<SummarySection>, offers: list<array<string, mixed>>, inventoryHighlights: list<array<string, mixed>>, applicants: list<array<string, mixed>>}
     */
    public function forCompany(User $company): array
    {
        $offers = $this->contracts->forCompany($company);
        $received = $this->applications->forCompany($company);

        return [
            'sections' => [
                $this->offersSection($offers),
                $this->hiringSection($received),
                $this->talentsSection(),
                $this->inventorySection($company),
            ],
            'offers' => array_values($offers->map($this->toOfferSlide(...))->all()),
            'inventoryHighlights' => array_values(
                $this->products->highlightsFor($company)->map($this->toStockLine(...))->all(),
            ),
            'applicants' => array_values(
                $received->where('status', ApplicationStatus::PendingReview)
                    ->take(4)
                    ->map(fn (ContractApplication $application): array => [
                        'id' => $application->id,
                        'name' => $application->user->name,
                        'contract_title' => $application->contract->title,
                        'has_cv' => $application->user->hasCv(),
                    ])
                    ->all(),
            ),
        ];
    }

    /**
     * @return array{sections: list<SummarySection>}
     */
    public function forWorker(User $worker): array
    {
        return [
            'sections' => [
                $this->applicationsSection($worker),
                $this->scheduleSection($worker),
                $this->profileSection($worker),
                $this->cvSection($worker),
            ],
        ];
    }

    /**
     * @return array<string, mixed>
     */
    private function toOfferSlide(Contract $offer): array
    {
        return [
            'id' => $offer->id,
            'title' => $offer->title,
            'city' => $offer->city,
            'contract_type' => $offer->contract_type->label(),
            'hourly_rate' => (float) $offer->hourly_rate,
            'weekly_hours' => $offer->weekly_hours,
            'starts_on' => $offer->starts_on->translatedFormat('d M Y'),
            'is_published' => $offer->published_at !== null,
            'applications_count' => (int) ($offer->applications_count ?? 0),
            'image_url' => $offer->imageUrl(),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    private function toStockLine(Product $product): array
    {
        return [
            'id' => $product->id,
            'name' => $product->name,
            'quantity' => $product->quantity,
            'selling_price' => $this->money($product->selling_price_cents / 100),
            'value' => $this->money($product->quantity * $product->selling_price_cents / 100),
        ];
    }

    /**
     * @param  Collection<int, Contract>  $offers
     * @return SummarySection
     */
    private function offersSection(Collection $offers): array
    {
        $published = $offers->filter(fn ($offer): bool => $offer->published_at !== null)->count();
        $drafts = $offers->count() - $published;

        return [
            'key' => 'offers',
            'title' => 'Mes offres',
            'headline' => (string) $offers->count(),
            'caption' => $offers->count() === 1 ? 'offre au catalogue' : 'offres au catalogue',
            'tone' => $offers->isEmpty() ? 'neutral' : 'accent',
            'figures' => [
                ['label' => 'Publiées', 'value' => (string) $published],
                ['label' => 'Brouillons', 'value' => (string) $drafts],
                [
                    'label' => 'Taux moyen',
                    'value' => $offers->isEmpty()
                        ? '--'
                        : $this->money((float) $offers->avg('hourly_rate')).' / h',
                ],
            ],
        ];
    }

    /**
     * @param  Collection<int, ContractApplication>  $received
     * @return SummarySection
     */
    private function hiringSection(Collection $received): array
    {
        $pending = $received->where('status', ApplicationStatus::PendingReview)->count();
        $withCv = $received->filter(fn ($application): bool => $application->user->hasCv())->count();

        return [
            'key' => 'hiring',
            'title' => 'Demandes d embauche',
            'headline' => (string) $pending,
            'caption' => $pending === 1 ? 'demande à traiter' : 'demandes à traiter',
            'tone' => $pending > 0 ? 'warning' : 'neutral',
            'figures' => [
                ['label' => 'Reçues', 'value' => (string) $received->count()],
                [
                    'label' => 'Acceptées',
                    'value' => (string) $received->where('status', ApplicationStatus::Accepted)->count(),
                ],
                ['label' => 'Avec CV', 'value' => (string) $withCv],
            ],
        ];
    }

    /**
     * @return SummarySection
     */
    private function talentsSection(): array
    {
        $available = $this->profiles->publishedCount();

        return [
            'key' => 'talents',
            'title' => 'Profils disponibles',
            'headline' => (string) $available,
            'caption' => $available === 1 ? 'profil publié' : 'profils publiés',
            'tone' => $available > 0 ? 'accent' : 'neutral',
            'figures' => [
                ['label' => 'Recherche', 'value' => 'Par ville et taux'],
                ['label' => 'Filtres', 'value' => 'Semaine, fin de semaine'],
            ],
        ];
    }

    /**
     * @return SummarySection
     */
    private function inventorySection(User $company): array
    {
        $totals = $this->products->totalsFor($company, []);
        $margin = $totals['selling_cents'] - $totals['purchase_cents'];

        return [
            'key' => 'inventory',
            'title' => 'Inventaire',
            'headline' => (string) $totals['lines'],
            'caption' => $totals['lines'] === 1 ? 'référence suivie' : 'références suivies',
            'tone' => $totals['lines'] > 0 ? 'accent' : 'neutral',
            'figures' => [
                ['label' => 'Unités en stock', 'value' => (string) $totals['units']],
                ['label' => 'Valeur d achat', 'value' => $this->money($totals['purchase_cents'] / 100)],
                ['label' => 'Marge théorique', 'value' => $this->money($margin / 100)],
            ],
        ];
    }

    /**
     * @return SummarySection
     */
    private function applicationsSection(User $worker): array
    {
        $sent = $this->applications->forWorker($worker);
        $pending = $sent->where('status', ApplicationStatus::PendingReview)->count();

        return [
            'key' => 'applications',
            'title' => 'Mes candidatures',
            'headline' => (string) $sent->count(),
            'caption' => $sent->count() === 1 ? 'candidature envoyée' : 'candidatures envoyées',
            'tone' => $sent->isEmpty() ? 'neutral' : 'accent',
            'figures' => [
                ['label' => 'En attente', 'value' => (string) $pending],
                [
                    'label' => 'Acceptées',
                    'value' => (string) $sent->where('status', ApplicationStatus::Accepted)->count(),
                ],
                [
                    'label' => 'Refusées',
                    'value' => (string) $sent->where('status', ApplicationStatus::Rejected)->count(),
                ],
            ],
        ];
    }

    /**
     * @return SummarySection
     */
    private function scheduleSection(User $worker): array
    {
        $today = Carbon::today();

        $upcoming = $this->applications->forWorker($worker)
            ->filter(fn ($application): bool => $application->contract->starts_on->gte($today))
            ->sortBy(fn ($application) => $application->contract->starts_on);

        $confirmed = $upcoming->where('status', ApplicationStatus::Accepted);
        $next = $confirmed->first() ?? $upcoming->first();

        return [
            'key' => 'calendar',
            'title' => 'Mon calendrier',
            'headline' => (string) $upcoming->count(),
            'caption' => $upcoming->count() === 1 ? 'échéance à venir' : 'échéances à venir',
            'tone' => $confirmed->isNotEmpty() ? 'accent' : ($upcoming->isEmpty() ? 'neutral' : 'warning'),
            'figures' => [
                [
                    'label' => 'Prochain rendez-vous',
                    'value' => $next === null
                        ? 'Aucun'
                        : $next->contract->starts_on->translatedFormat('d M Y'),
                ],
                [
                    'label' => 'Chez',
                    'value' => $next === null ? '--' : $next->contract->restaurant_name,
                ],
                ['label' => 'Confirmés', 'value' => (string) $confirmed->count()],
            ],
        ];
    }

    /**
     * @return SummarySection
     */
    private function profileSection(User $worker): array
    {
        $profile = $this->profiles->forWorker($worker);
        $published = $profile?->published_at !== null;

        return [
            'key' => 'profile',
            'title' => 'Mon profil',
            'headline' => $profile === null ? 'À créer' : ($published ? 'Visible' : 'Masqué'),
            'caption' => $published
                ? 'les restaurants peuvent vous trouver'
                : 'votre profil n apparaît pas dans la recherche',
            'tone' => $published ? 'accent' : 'warning',
            'figures' => [
                ['label' => 'Ville', 'value' => $profile === null ? '--' : $profile->city],
                [
                    'label' => 'Taux souhaité',
                    'value' => $profile === null ? '--' : $this->money((float) $profile->desired_hourly_rate).' / h',
                ],
                [
                    'label' => 'Disponible dès',
                    'value' => $profile === null
                        ? '--'
                        : $profile->available_from->translatedFormat('d M Y'),
                ],
            ],
        ];
    }

    /**
     * @return SummarySection
     */
    private function cvSection(User $worker): array
    {
        $cv = $this->cvs->props($worker);

        return [
            'key' => 'cv',
            'title' => 'Mon CV',
            'headline' => $cv['has_cv'] ? 'En ligne' : 'Manquant',
            'caption' => $cv['has_cv']
                ? 'joint automatiquement à vos candidatures'
                : 'ajoutez-le pour appuyer vos candidatures',
            'tone' => $cv['has_cv'] ? 'accent' : 'warning',
            'figures' => [
                ['label' => 'Fichier', 'value' => $cv['original_name'] ?? '--'],
                ['label' => 'Déposé le', 'value' => $cv['uploaded_at'] ?? '--'],
            ],
        ];
    }

    private function money(float $amount): string
    {
        return number_format($amount, 2, ',', ' ').' $';
    }
}
