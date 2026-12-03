import { Download, FileX2, Inbox, Mail } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatHourlyRate } from '@/lib/format';
import { cv } from '@/routes/company/hiring-requests';

type HiringRequest = {
    id: string;
    status: string;
    status_label: string;
    applied_at: string;
    worker: {
        id: string;
        name: string;
        email: string;
        member_since: string | null;
        has_cv: boolean;
        cv_name: string | null;
    };
};

type Group = {
    contract: {
        id: string;
        title: string;
        city: string;
        contract_type: string;
        hourly_rate: number;
        is_published: boolean;
    };
    applications: HiringRequest[];
};

export default function HiringRequestsScreen({
    groups,
    total,
}: {
    groups: Group[];
    total: number;
}) {
    return (
        <div className="flex flex-1 flex-col gap-6 p-4">
            <div>
                <h1 className="text-2xl font-semibold tracking-tight">
                    Demandes d embauche
                </h1>
                <p className="text-muted-foreground">
                    {total === 0
                        ? 'Aucune demande reçue pour le moment.'
                        : `${total} demande${total > 1 ? 's' : ''} reçue${total > 1 ? 's' : ''}, regroupées par offre.`}
                </p>
            </div>

            {groups.length === 0 ? (
                <div className="flex flex-col items-center rounded-xl border border-dashed border-border py-20 text-center">
                    <span className="flex size-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
                        <Inbox className="size-6" />
                    </span>
                    <p className="mt-4 font-medium">Boîte vide</p>
                    <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                        Dès qu un travailleur postule à une de vos offres, sa
                        demande et son CV arrivent ici.
                    </p>
                </div>
            ) : (
                <div className="flex flex-col gap-8">
                    {groups.map((group) => (
                        <section
                            key={group.contract.id}
                            className="overflow-hidden rounded-xl border border-border bg-card"
                        >
                            <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
                                <div>
                                    <h2 className="font-semibold tracking-tight">
                                        {group.contract.title}
                                    </h2>
                                    <p className="text-sm text-muted-foreground">
                                        {group.contract.city},{' '}
                                        {group.contract.contract_type},{' '}
                                        {formatHourlyRate(
                                            group.contract.hourly_rate,
                                        )}{' '}
                                        par heure
                                    </p>
                                </div>

                                <div className="flex items-center gap-2">
                                    <Badge
                                        variant={
                                            group.contract.is_published
                                                ? 'default'
                                                : 'outline'
                                        }
                                    >
                                        {group.contract.is_published
                                            ? 'En ligne'
                                            : 'Brouillon'}
                                    </Badge>
                                    <Badge variant="secondary">
                                        {group.applications.length} demande
                                        {group.applications.length > 1
                                            ? 's'
                                            : ''}
                                    </Badge>
                                </div>
                            </header>

                            <ul className="divide-y divide-border">
                                {group.applications.map((request) => (
                                    <li
                                        key={request.id}
                                        className="flex flex-wrap items-start justify-between gap-4 px-5 py-4"
                                    >
                                        <div className="min-w-0">
                                            <p className="font-medium">
                                                {request.worker.name}
                                            </p>
                                            <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                                                <Mail className="size-3.5" />
                                                {request.worker.email}
                                            </p>
                                            <p className="mt-1 text-sm text-muted-foreground">
                                                Candidature du{' '}
                                                {request.applied_at}
                                                {request.worker.member_since &&
                                                    `, inscrit depuis le ${request.worker.member_since}`}
                                            </p>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <Badge variant="secondary">
                                                {request.status_label}
                                            </Badge>

                                            {request.worker.has_cv ? (
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    asChild
                                                >
                                                    <a
                                                        href={
                                                            cv(request.id).url
                                                        }
                                                    >
                                                        <Download />
                                                        CV
                                                    </a>
                                                </Button>
                                            ) : (
                                                <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                                                    <FileX2 className="size-4" />
                                                    Sans CV
                                                </span>
                                            )}
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    ))}
                </div>
            )}

            <p className="text-xs text-muted-foreground">
                Les CV sont stockés hors du web public. Seules les offres dont
                vous êtes propriétaire vous donnent accès au CV du candidat.
            </p>
        </div>
    );
}
