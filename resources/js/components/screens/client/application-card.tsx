import { CalendarRange, Clock, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { formatHourlyRate } from '@/lib/format';
import type { ApplicationSummary } from '@/types';

const DATE_FORMAT = new Intl.DateTimeFormat('fr-CA', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
});

function formatDate(value: string): string {
    return DATE_FORMAT.format(new Date(`${value}T00:00:00`));
}

export default function ApplicationCard({
    application,
}: {
    application: ApplicationSummary;
}) {
    const { contract } = application;

    const period =
        contract.ends_on === null
            ? `À partir du ${formatDate(contract.starts_on)}`
            : `${formatDate(contract.starts_on)} au ${formatDate(contract.ends_on)}`;

    return (
        <article className="flex flex-col overflow-hidden rounded-xl border border-border bg-card text-center">
            <img
                src={contract.image_url}
                alt=""
                aria-hidden
                loading="lazy"
                className="aspect-16/10 w-full bg-muted object-cover"
            />

            <div className="flex flex-1 flex-col items-center p-6">
                <Badge
                    variant={
                        application.status === 'accepted'
                            ? 'default'
                            : application.status === 'rejected'
                              ? 'destructive'
                              : 'secondary'
                    }
                >
                    {application.status_label}
                </Badge>

                <h3 className="mt-4 text-lg font-semibold tracking-tight">
                    {contract.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                    {contract.restaurant_name}
                </p>

                <p className="mt-3 line-clamp-3 text-sm text-muted-foreground">
                    {contract.description}
                </p>

                <dl className="mt-5 flex flex-col items-center gap-1.5 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                        <MapPin className="size-4 shrink-0" />
                        <dd>
                            {contract.city}, {contract.contract_type}
                        </dd>
                    </div>
                    <div className="flex items-center gap-2">
                        <CalendarRange className="size-4 shrink-0" />
                        <dd>{period}</dd>
                    </div>
                    <div className="flex items-center gap-2">
                        <Clock className="size-4 shrink-0" />
                        <dd>{contract.weekly_hours} h par semaine</dd>
                    </div>
                </dl>

                <p className="mt-5 w-full border-t border-border pt-4 text-lg font-semibold">
                    {formatHourlyRate(contract.hourly_rate)}
                    <span className="text-sm font-normal text-muted-foreground">
                        {' '}
                        par heure
                    </span>
                </p>

                <p className="mt-2 text-xs text-muted-foreground">
                    Candidature envoyée le {formatDate(application.applied_at)}
                </p>
            </div>
        </article>
    );
}
