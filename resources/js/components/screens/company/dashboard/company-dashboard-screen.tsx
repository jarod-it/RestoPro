import { Link } from '@inertiajs/react';
import { Briefcase, FileText } from 'lucide-react';
import SectionSummaryCard from '@/components/screens/client/section-summary-card';
import OffersCarousel from '@/components/screens/company/dashboard/offers-carousel';
import StockHighlights from '@/components/screens/company/dashboard/stock-highlights';
import { Button } from '@/components/ui/button';
import ConsoleHeader from '@/components/ui/content/console-header';
import PageShell from '@/components/ui/content/page-shell';
import { index as hiringRequests } from '@/routes/company/hiring-requests';
import { index as companyOffers } from '@/routes/company/offers';
import { index as talents } from '@/routes/company/talents';
import type {
    Applicant,
    ClientAccount,
    OfferSlide,
    SectionSummary,
    StockLine,
} from '@/types';

type Props = {
    account: ClientAccount;
    sections: SectionSummary[];
    offers: OfferSlide[];
    inventoryHighlights: StockLine[];
    applicants: Applicant[];
};

function sectionOf(sections: SectionSummary[], key: string): SectionSummary {
    return (
        sections.find((section) => section.key === key) ?? {
            key,
            title: '',
            headline: '0',
            caption: '',
            tone: 'neutral',
            figures: [],
        }
    );
}

export default function CompanyDashboardScreen({
    account,
    sections,
    offers,
    inventoryHighlights,
    applicants,
}: Props) {
    const hiring = sectionOf(sections, 'hiring');
    const noRequest = hiring.headline === '0';

    return (
        <PageShell>
            <ConsoleHeader
                title={`Bonjour ${account.name}`}
                subtitle="Espace entreprise."
                actions={
                    <Button variant="secondary" asChild>
                        <Link href={companyOffers()}>
                            <Briefcase />
                            Gérer mes offres
                        </Link>
                    </Button>
                }
            />

            <OffersCarousel offers={offers} />

            <div className="grid gap-4 lg:grid-cols-2">
                <SectionSummaryCard
                    section={hiring}
                    href={hiringRequests().url}
                    linkLabel="Traiter"
                >
                    {noRequest ? (
                        <p className="px-5 pt-4 text-sm text-muted-foreground">
                            Pas de demande pour le moment.
                        </p>
                    ) : (
                        <ul className="mt-4 flex flex-col gap-2 px-5">
                            {applicants.map((applicant) => (
                                <li
                                    key={applicant.id}
                                    className="flex items-center justify-between gap-3 rounded-lg bg-brand-accent/22 px-3 py-2"
                                >
                                    <span className="min-w-0">
                                        <span className="block truncate text-sm font-medium">
                                            {applicant.name}
                                        </span>
                                        <span className="block truncate text-xs text-muted-foreground">
                                            {applicant.contract_title}
                                        </span>
                                    </span>

                                    {applicant.has_cv && (
                                        <FileText
                                            aria-label="CV joint"
                                            className="size-4 shrink-0 text-muted-foreground"
                                        />
                                    )}
                                </li>
                            ))}
                        </ul>
                    )}
                </SectionSummaryCard>

                <SectionSummaryCard
                    section={sectionOf(sections, 'talents')}
                    href={talents().url}
                    linkLabel="Parcourir"
                    tinted
                />
            </div>

            <StockHighlights
                section={sectionOf(sections, 'inventory')}
                lines={inventoryHighlights}
            />
        </PageShell>
    );
}
