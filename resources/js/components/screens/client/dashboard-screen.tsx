import { Link } from '@inertiajs/react';
import { Search } from 'lucide-react';
import AccountCard from '@/components/screens/client/account-card';
import ApplicationCard from '@/components/screens/client/application-card';
import SectionSummaryCard from '@/components/screens/client/section-summary-card';
import { Button } from '@/components/ui/button';
import ConsoleHeader from '@/components/ui/content/console-header';
import PageShell from '@/components/ui/content/page-shell';
import StatStrip from '@/components/ui/content/stat-strip';
import { index as calendarIndex } from '@/routes/calendar';
import { index as contractsIndex } from '@/routes/contracts';
import { edit as cvEdit } from '@/routes/cv';
import { edit as profileEdit } from '@/routes/worker-profile';
import type {
    ApplicationSummary,
    ClientAccount,
    SectionSummary,
} from '@/types';

type Props = {
    account: ClientAccount;
    applications: ApplicationSummary[];
    sections: SectionSummary[];
};

const GRID = 'grid gap-4 sm:grid-cols-2 xl:grid-cols-3';

const LINKS: Record<string, { href: string; label: string }> = {
    applications: { href: contractsIndex().url, label: 'Chercher' },
    calendar: { href: calendarIndex().url, label: 'Ouvrir' },
    profile: { href: profileEdit().url, label: 'Modifier' },
    cv: { href: cvEdit().url, label: 'Gérer' },
};

export default function ClientDashboardScreen({
    account,
    applications,
    sections,
}: Props) {
    const pending = applications.filter(
        (application) => application.status === 'pending_review',
    ).length;

    return (
        <PageShell>
            <ConsoleHeader
                title={`Bonjour ${account.name}`}
                subtitle="Espace travailleur."
                actions={
                    <Button variant="secondary" asChild>
                        <Link href={contractsIndex()}>
                            <Search />
                            Chercher un contrat
                        </Link>
                    </Button>
                }
            />

            <StatStrip
                stats={[
                    {
                        label: 'Candidatures',
                        value: String(applications.length),
                        tone: applications.length > 0 ? 'accent' : 'neutral',
                    },
                    {
                        label: 'En attente',
                        value: String(pending),
                        tone: pending > 0 ? 'warning' : 'neutral',
                    },
                    {
                        label: 'Compte',
                        value: account.email_verified
                            ? 'Vérifié'
                            : 'À vérifier',
                        tone: account.email_verified ? 'accent' : 'warning',
                    },
                ]}
            />

            <section>
                <h2 className="text-lg font-semibold tracking-tight">
                    Vue d ensemble
                </h2>
                <p className="text-sm text-muted-foreground">
                    L état de chaque section de votre espace.
                </p>

                <div className={`mt-4 ${GRID}`}>
                    {sections.map((section, position) => {
                        const link = LINKS[section.key];

                        return link === undefined ? null : (
                            <SectionSummaryCard
                                key={section.key}
                                section={section}
                                href={link.href}
                                linkLabel={link.label}
                                tinted={position % 2 === 1}
                            />
                        );
                    })}

                    <AccountCard account={account} />
                </div>
            </section>

            <section>
                <h2 className="text-lg font-semibold tracking-tight">
                    Mes candidatures
                </h2>
                <p className="text-sm text-muted-foreground">
                    {applications.length === 0
                        ? 'Vous n avez pas encore postulé.'
                        : `${applications.length} candidature${applications.length > 1 ? 's' : ''} envoyée${applications.length > 1 ? 's' : ''}.`}
                </p>

                {applications.length === 0 ? (
                    <div className="mt-4 rounded-xl border border-dashed border-border py-14 text-center">
                        <p className="font-medium">
                            Aucune candidature pour le moment
                        </p>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Parcourez les offres et postulez en un clic.
                        </p>
                    </div>
                ) : (
                    <div className={`mt-4 ${GRID}`}>
                        {applications.map((application) => (
                            <ApplicationCard
                                key={application.id}
                                application={application}
                            />
                        ))}
                    </div>
                )}
            </section>
        </PageShell>
    );
}
