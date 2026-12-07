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

    const rows = [
        { icon: MapPin, value: `${contract.city}, ${contract.contract_type}` },
        { icon: CalendarRange, value: period },
        { icon: Clock, value: `${contract.weekly_hours} h par semaine` },
    ];

    return (
        <article className="flex flex-col overflow-hidden rounded-xl border border-border bg-card">
            <img
                src={contract.image_url}
                alt=""
                aria-hidden
                loading="lazy"
                className="aspect-16/9 w-full bg-muted object-cover"
            />

            <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                        <h3 className="truncate text-base font-semibold tracking-tight">
                            {contract.title}
                        </h3>
                        <p className="truncate text-sm text-muted-foreground">
                            {contract.restaurant_name}
                        </p>
                    </div>

                    <Badge
                        variant={
                            application.status === 'accepted'
                                ? 'default'
                                : application.status === 'rejected'
                                  ? 'destructive'
                                  : 'secondary'
                        }
                        className="shrink-0"
                    >
                        {application.status === 'pending_review'
                            ? 'En attente'
                            : application.status_label}
                    </Badge>
                </div>

                <dl className="mt-4 flex flex-col gap-1.5 text-sm text-muted-foreground">
                    {rows.map((row) => (
                        <div
                            key={row.value}
                            className="flex items-center gap-2"
                        >
                            <row.icon className="size-4 shrink-0" />
                            <dd className="truncate">{row.value}</dd>
                        </div>
                    ))}
                </dl>

                <div className="mt-auto flex items-end justify-between gap-3 border-t border-border pt-4">
                    <p className="text-lg font-semibold tabular-nums">
                        {formatHourlyRate(contract.hourly_rate)}
                        <span className="text-sm font-normal text-muted-foreground">
                            {' '}
                            par heure
                        </span>
                    </p>

                    <p className="text-xs text-muted-foreground">
                        Envoyée le {formatDate(application.applied_at)}
                    </p>
                </div>
            </div>
        </article>
    );
}
