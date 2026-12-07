import { Head } from '@inertiajs/react';
import ClientDashboardScreen from '@/components/screens/client/dashboard-screen';
import CompanyDashboardScreen from '@/components/screens/company/dashboard/company-dashboard-screen';
import { dashboard } from '@/routes';
import type {
    Applicant,
    ApplicationSummary,
    ClientAccount,
    OfferSlide,
    SectionSummary,
    StockLine,
} from '@/types';

type Props = {
    account: ClientAccount;
    applications: ApplicationSummary[];
    sections: SectionSummary[];
    offers?: OfferSlide[];
    inventoryHighlights?: StockLine[];
    applicants?: Applicant[];
};

export default function Dashboard({
    account,
    applications,
    sections,
    offers = [],
    inventoryHighlights = [],
    applicants = [],
}: Props) {
    return (
        <>
            <Head title="Espace client" />

            {account.account_type === 'company' ? (
                <CompanyDashboardScreen
                    account={account}
                    sections={sections}
                    offers={offers}
                    inventoryHighlights={inventoryHighlights}
                    applicants={applicants}
                />
            ) : (
                <ClientDashboardScreen
                    account={account}
                    applications={applications}
                    sections={sections}
                />
            )}
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Espace client',
            href: dashboard(),
        },
    ],
};
