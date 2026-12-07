import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatHourlyRate } from '@/lib/format';
import { cn } from '@/lib/utils';

export type CalendarEvent = {
    id: string;
    title: string;
    restaurant_name: string;
    city: string;
    status: string;
    status_label: string;
    starts_on: string;
    ends_on: string | null;
    hourly_rate: number;
};

type Props = {
    events: CalendarEvent[];
    availability: { from: string; to: string | null } | null;
};

const DAYS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
const MONTHS = [
    'Janvier',
    'Février',
    'Mars',
    'Avril',
    'Mai',
    'Juin',
    'Juillet',
    'Août',
    'Septembre',
    'Octobre',
    'Novembre',
    'Décembre',
];

/** Local date, without the timezone shift a bare `new Date(iso)` introduces. */
function parse(iso: string): Date {
    const [year, month, day] = iso.split('-').map(Number);

    return new Date(year, month - 1, day);
}

function sameDay(a: Date, b: Date): boolean {
    return (
        a.getFullYear() === b.getFullYear() &&
        a.getMonth() === b.getMonth() &&
        a.getDate() === b.getDate()
    );
}

function covers(event: CalendarEvent, day: Date): boolean {
    const from = parse(event.starts_on);
    const to = event.ends_on === null ? null : parse(event.ends_on);

    if (day < from) {
        return false;
    }

    return to === null ? sameDay(day, from) : day <= to;
}

/** Monday-first grid of the displayed month, padded to full weeks. */
function buildGrid(year: number, month: number): Date[] {
    const first = new Date(year, month, 1);
    const offset = (first.getDay() + 6) % 7;
    const start = new Date(year, month, 1 - offset);

    return Array.from({ length: 42 }, (_, index) => {
        const day = new Date(start);
        day.setDate(start.getDate() + index);

        return day;
    });
}

export default function WorkerCalendar({ events, availability }: Props) {
    const today = new Date();
    const [cursor, setCursor] = useState(
        new Date(today.getFullYear(), today.getMonth(), 1),
    );
    const [selected, setSelected] = useState<Date | null>(null);

    const grid = buildGrid(cursor.getFullYear(), cursor.getMonth());

    const availableFrom = availability ? parse(availability.from) : null;
    const availableTo =
        availability?.to != null ? parse(availability.to) : null;

    const isAvailable = (day: Date) => {
        if (availableFrom === null || day < availableFrom) {
            return false;
        }

        return availableTo === null || day <= availableTo;
    };

    const selectedEvents =
        selected === null
            ? []
            : events.filter((event) => covers(event, selected));

    return (
        <div className="grid gap-5 lg:grid-cols-[1fr_20rem]">
            <div className="overflow-hidden rounded-xl border border-border bg-card">
                <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
                    <p className="font-semibold tracking-tight">
                        {MONTHS[cursor.getMonth()]} {cursor.getFullYear()}
                    </p>

                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            size="icon"
                            aria-label="Mois précédent"
                            onClick={() =>
                                setCursor(
                                    new Date(
                                        cursor.getFullYear(),
                                        cursor.getMonth() - 1,
                                        1,
                                    ),
                                )
                            }
                        >
                            <ChevronLeft />
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() =>
                                setCursor(
                                    new Date(
                                        today.getFullYear(),
                                        today.getMonth(),
                                        1,
                                    ),
                                )
                            }
                        >
                            Aujourd hui
                        </Button>
                        <Button
                            variant="outline"
                            size="icon"
                            aria-label="Mois suivant"
                            onClick={() =>
                                setCursor(
                                    new Date(
                                        cursor.getFullYear(),
                                        cursor.getMonth() + 1,
                                        1,
                                    ),
                                )
                            }
                        >
                            <ChevronRight />
                        </Button>
                    </div>
                </div>

                <div className="grid grid-cols-7 border-b border-border bg-muted/40">
                    {DAYS.map((day) => (
                        <div
                            key={day}
                            className="px-2 py-2 text-center text-xs font-medium text-muted-foreground"
                        >
                            {day}
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-7">
                    {grid.map((day) => {
                        const outside = day.getMonth() !== cursor.getMonth();
                        const dayEvents = events.filter((event) =>
                            covers(event, day),
                        );
                        const isSelected =
                            selected !== null && sameDay(day, selected);

                        return (
                            <button
                                key={day.toISOString()}
                                type="button"
                                onClick={() => setSelected(day)}
                                className={cn(
                                    'relative flex min-h-20 flex-col items-start gap-1 border-r border-b border-border p-2 text-left transition-colors outline-none last:border-r-0 hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-brand-accent/55 focus-visible:ring-inset',
                                    outside && 'opacity-40',
                                    isAvailable(day) && 'bg-brand-accent/10',
                                    isSelected && 'bg-brand-accent/25',
                                )}
                            >
                                <span
                                    className={cn(
                                        'flex size-6 items-center justify-center rounded-full text-xs tabular-nums',
                                        sameDay(day, today) &&
                                            'bg-primary font-semibold text-primary-foreground',
                                    )}
                                >
                                    {day.getDate()}
                                </span>

                                {dayEvents.slice(0, 2).map((event) => (
                                    <span
                                        key={event.id}
                                        className="w-full truncate rounded bg-primary/10 px-1.5 py-0.5 text-[11px] text-primary"
                                    >
                                        {event.title}
                                    </span>
                                ))}

                                {dayEvents.length > 2 && (
                                    <span className="text-[11px] text-muted-foreground">
                                        +{dayEvents.length - 2}
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>

            <aside className="flex flex-col gap-4">
                <div className="rounded-xl border border-border bg-card p-4">
                    <p className="text-sm font-semibold tracking-tight">
                        {selected === null
                            ? 'Sélectionnez un jour'
                            : selected.toLocaleDateString('fr-CA', {
                                  weekday: 'long',
                                  day: 'numeric',
                                  month: 'long',
                              })}
                    </p>

                    {selected !== null && selectedEvents.length === 0 && (
                        <p className="mt-2 text-sm text-muted-foreground">
                            Aucun contrat ce jour.
                        </p>
                    )}

                    <ul className="mt-3 flex flex-col gap-3">
                        {selectedEvents.map((event) => (
                            <li
                                key={event.id}
                                className="rounded-lg border border-border p-3"
                            >
                                <p className="font-medium">{event.title}</p>
                                <p className="text-sm text-muted-foreground">
                                    {event.restaurant_name}, {event.city}
                                </p>
                                <p className="mt-1 text-sm font-medium">
                                    {formatHourlyRate(event.hourly_rate)} par
                                    heure
                                </p>
                                <Badge variant="secondary" className="mt-2">
                                    {event.status_label}
                                </Badge>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="rounded-xl border border-border bg-card p-4">
                    <p className="text-sm font-semibold tracking-tight">
                        Légende
                    </p>
                    <ul className="mt-3 flex flex-col gap-2 text-sm text-muted-foreground">
                        <li className="flex items-center gap-2">
                            <span className="size-3 rounded border border-border bg-brand-accent/25" />
                            Votre fenêtre de disponibilité
                        </li>
                        <li className="flex items-center gap-2">
                            <span className="size-3 rounded bg-primary/15" />
                            Contrat auquel vous avez postulé
                        </li>
                    </ul>

                    {availability === null && (
                        <p className="mt-3 text-xs text-muted-foreground">
                            Publiez votre profil pour afficher vos
                            disponibilités ici.
                        </p>
                    )}
                </div>
            </aside>
        </div>
    );
}
