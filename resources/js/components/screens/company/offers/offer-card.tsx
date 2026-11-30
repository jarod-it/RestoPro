import { Link } from '@inertiajs/react';
import { Pencil, Trash2, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { formatHourlyRate } from '@/lib/format';
import { cn } from '@/lib/utils';
import { edit } from '@/routes/company/offers';
import type { CompanyOffer } from '@/types';

type Props = {
    offer: CompanyOffer;
    isSelected: boolean;
    onToggle: (id: string) => void;
    onDelete: (offer: CompanyOffer) => void;
};

export default function OfferCard({
    offer,
    isSelected,
    onToggle,
    onDelete,
}: Props) {
    return (
        <article
            role="button"
            tabIndex={0}
            aria-pressed={isSelected}
            aria-label={`Sélectionner l offre ${offer.title}`}
            onClick={() => onToggle(offer.id)}
            onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onToggle(offer.id);
                }
            }}
            className={cn(
                'relative flex cursor-pointer flex-col overflow-hidden rounded-xl border bg-card text-left transition-all outline-none hover:shadow-md focus-visible:ring-[3px] focus-visible:ring-ring/50',
                isSelected
                    ? 'border-primary ring-2 ring-primary/30'
                    : 'border-border',
            )}
        >
            <div className="relative">
                <img
                    src={offer.image_url}
                    alt=""
                    aria-hidden
                    loading="lazy"
                    className="aspect-16/10 w-full bg-muted object-cover"
                />

                <Button
                    type="button"
                    size="icon"
                    variant="secondary"
                    aria-label={`Modifier l offre ${offer.title}`}
                    title="Modifier"
                    asChild
                    className="absolute top-2 left-2 shadow-sm"
                >
                    <Link
                        href={edit(offer.id)}
                        onClick={(event) => event.stopPropagation()}
                    >
                        <Pencil />
                    </Link>
                </Button>

                <Button
                    type="button"
                    size="icon"
                    variant="destructive"
                    aria-label={`Supprimer l offre ${offer.title}`}
                    title="Supprimer"
                    className="absolute top-2 right-2 shadow-sm"
                    onClick={(event) => {
                        event.stopPropagation();
                        onDelete(offer);
                    }}
                >
                    <Trash2 />
                </Button>

                <span
                    className="absolute bottom-2 left-2"
                    onClick={(event) => event.stopPropagation()}
                >
                    <Checkbox
                        checked={isSelected}
                        onCheckedChange={() => onToggle(offer.id)}
                        aria-label={`Sélectionner l offre ${offer.title}`}
                        className="border-2 border-white bg-white/90 shadow-sm"
                    />
                </span>
            </div>

            <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                    <h3 className="text-base font-semibold tracking-tight">
                        {offer.title}
                    </h3>
                    <Badge variant={offer.is_published ? 'default' : 'outline'}>
                        {offer.is_published ? 'En ligne' : 'Brouillon'}
                    </Badge>
                </div>

                <p className="mt-1 text-sm text-muted-foreground">
                    {offer.city}, {offer.contract_type}, {offer.weekly_hours} h
                    par semaine
                </p>

                <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">
                    {offer.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                    <span className="text-lg font-semibold">
                        {formatHourlyRate(offer.hourly_rate)}
                    </span>
                    <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <Users className="size-4" />
                        {offer.applications_count} candidature
                        {offer.applications_count > 1 ? 's' : ''}
                    </span>
                </div>
            </div>
        </article>
    );
}
