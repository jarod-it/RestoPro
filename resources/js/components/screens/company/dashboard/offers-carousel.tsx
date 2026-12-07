import { Link } from '@inertiajs/react';
import {
    ArrowUpRight,
    ChevronLeft,
    ChevronRight,
    Clock,
    MapPin,
    Users,
} from 'lucide-react';
import { useRef } from 'react';
import SectionIcon from '@/components/screens/client/section-icon';
import { Button } from '@/components/ui/button';
import { index as companyOffers } from '@/routes/company/offers';
import type { OfferSlide } from '@/types';

/**
 * The catalogue of a restaurant, scrolled one offer at a time. Scroll snap
 * does the work, so the arrows only nudge the track.
 */
const GAP = 16;

export default function OffersCarousel({ offers }: { offers: OfferSlide[] }) {
    const track = useRef<HTMLDivElement>(null);

    const nudge = (direction: 1 | -1) => {
        const node = track.current;
        const slide = node?.firstElementChild;

        if (node != null && slide != null) {
            // Une carte plus la gouttiere, pour qu'une offre entiere entre.
            const step = slide.getBoundingClientRect().width + GAP;

            node.scrollBy({ left: direction * step, behavior: 'smooth' });
        }
    };

    return (
        <section className="overflow-hidden rounded-xl border border-brand-accent/55 bg-brand-accent/22">
            <header className="flex items-center justify-between gap-3 border-b border-brand-accent/40 px-5 py-3">
                <span className="flex items-center gap-2.5">
                    <SectionIcon sectionKey="offers" />
                    <h3 className="text-sm font-semibold tracking-tight">
                        Mes offres
                    </h3>
                </span>

                <span className="flex items-center gap-2">
                    <Button
                        variant="secondary"
                        size="icon"
                        onClick={() => nudge(-1)}
                        aria-label="Offre précédente"
                        disabled={offers.length < 2}
                    >
                        <ChevronLeft />
                    </Button>
                    <Button
                        variant="secondary"
                        size="icon"
                        onClick={() => nudge(1)}
                        aria-label="Offre suivante"
                        disabled={offers.length < 2}
                    >
                        <ChevronRight />
                    </Button>
                    <Link
                        href={companyOffers()}
                        className="ml-1 flex items-center gap-1 rounded-md text-xs text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                        Gérer
                        <ArrowUpRight className="size-3.5" />
                    </Link>
                </span>
            </header>

            {offers.length === 0 ? (
                <p className="px-5 py-14 text-center text-sm text-muted-foreground">
                    Aucune offre pour le moment. Créez la première depuis Mes
                    offres.
                </p>
            ) : (
                <div
                    ref={track}
                    className="flex gap-4 overflow-x-auto scroll-smooth p-5"
                >
                    {offers.map((offer) => (
                        <article
                            key={offer.id}
                            className="flex w-[17rem] shrink-0 flex-col overflow-hidden rounded-lg border border-border bg-card"
                        >
                            <img
                                src={offer.image_url}
                                alt=""
                                aria-hidden
                                className="h-28 w-full object-cover"
                            />

                            <div className="flex flex-1 flex-col gap-2 p-4">
                                <span className="flex items-start justify-between gap-2">
                                    <h4 className="text-sm leading-snug font-semibold">
                                        {offer.title}
                                    </h4>
                                    <span
                                        className={`shrink-0 rounded-md px-2 py-0.5 text-[0.7rem] font-medium ${
                                            offer.is_published
                                                ? 'bg-brand-accent/30 text-foreground'
                                                : 'bg-muted text-muted-foreground'
                                        }`}
                                    >
                                        {offer.is_published
                                            ? 'Publiée'
                                            : 'Brouillon'}
                                    </span>
                                </span>

                                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                    <MapPin className="size-3.5" />
                                    {offer.city}, {offer.contract_type}
                                </p>
                                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                    <Clock className="size-3.5" />
                                    {offer.weekly_hours} h par semaine, dès le{' '}
                                    {offer.starts_on}
                                </p>

                                <span className="mt-auto flex items-center justify-between gap-2 pt-2">
                                    <span className="text-sm font-semibold tabular-nums">
                                        {offer.hourly_rate
                                            .toFixed(2)
                                            .replace('.', ',')}{' '}
                                        $ / h
                                    </span>
                                    <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                        <Users className="size-3.5" />
                                        {offer.applications_count}
                                    </span>
                                </span>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}
