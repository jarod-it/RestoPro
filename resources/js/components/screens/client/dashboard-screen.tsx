import { Link } from '@inertiajs/react';
import { Briefcase, Search } from 'lucide-react';
import ApplicationCard from '@/components/screens/client/application-card';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { index as companyOffers } from '@/routes/company/offers';
import { index as contractsIndex } from '@/routes/contracts';
import type { ApplicationSummary, ClientAccount } from '@/types';

type Props = {
    account: ClientAccount;
    applications: ApplicationSummary[];
};

function AccountCard({ account }: { account: ClientAccount }) {
    const rows = [
        { label: 'Nom', value: account.name },
        { label: 'Adresse e-mail', value: account.email },
        { label: 'Type de compte', value: account.account_type_label },
        {
            label: 'E-mail vérifié',
            value: account.email_verified ? 'Oui' : 'Non',
        },
        {
            label: 'Double authentification',
            value: account.two_factor_enabled ? 'Active' : 'Inactive',
        },
        { label: 'Membre depuis', value: account.member_since ?? 'Inconnu' },
    ];

    return (
        <Card>
            <CardHeader>
                <CardTitle>Mon compte</CardTitle>
            </CardHeader>
            <CardContent>
                <dl className="divide-y divide-border">
                    {rows.map((row) => (
                        <div
                            key={row.label}
                            className="flex items-center justify-between gap-4 py-3"
                        >
                            <dt className="text-sm text-muted-foreground">
                                {row.label}
                            </dt>
                            <dd className="text-sm font-medium">{row.value}</dd>
                        </div>
                    ))}
                </dl>
            </CardContent>
        </Card>
    );
}

function ApplicationsSection({
    applications,
}: {
    applications: ApplicationSummary[];
}) {
    return (
        <section>
            <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                    <h2 className="text-xl font-semibold tracking-tight">
                        Mes candidatures
                    </h2>
                    <p className="text-sm text-muted-foreground">
                        {applications.length === 0
                            ? 'Vous n avez pas encore postulé.'
                            : `${applications.length} candidature${applications.length > 1 ? 's' : ''} envoyée${applications.length > 1 ? 's' : ''}.`}
                    </p>
                </div>

                <Button variant="outline" size="sm" asChild>
                    <Link href={contractsIndex()}>
                        <Search />
                        Chercher un contrat
                    </Link>
                </Button>
            </div>

            {applications.length === 0 ? (
                <div className="mt-6 rounded-xl border border-dashed border-border py-16 text-center">
                    <p className="font-medium">
                        Aucune candidature pour le moment
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Parcourez les offres et postulez en un clic.
                    </p>
                </div>
            ) : (
                <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {applications.map((application) => (
                        <ApplicationCard
                            key={application.id}
                            application={application}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}

export default function ClientDashboardScreen({
    account,
    applications,
}: Props) {
    const isWorker = account.account_type === 'worker';

    return (
        <div className="flex flex-1 flex-col gap-4 p-4">
            <div>
                <h1 className="text-2xl font-semibold tracking-tight">
                    Bonjour {account.name}
                </h1>
                <p className="text-muted-foreground">
                    Espace {account.account_type_label.toLowerCase()}.
                </p>
            </div>

            {isWorker ? (
                <ApplicationsSection applications={applications} />
            ) : (
                <Card>
                    <CardHeader>
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                                <CardTitle>Mes offres</CardTitle>
                                <CardDescription>
                                    Publiez vos postes et suivez les
                                    candidatures reçues.
                                </CardDescription>
                            </div>
                            <Button variant="outline" size="sm" asChild>
                                <Link href={companyOffers()}>
                                    <Briefcase />
                                    Gérer mes offres
                                </Link>
                            </Button>
                        </div>
                    </CardHeader>
                </Card>
            )}

            <AccountCard account={account} />
        </div>
    );
}
