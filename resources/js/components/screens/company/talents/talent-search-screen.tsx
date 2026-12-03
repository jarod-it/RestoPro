import { Form, Link } from '@inertiajs/react';
import {
    BadgeCheck,
    CalendarRange,
    FileCheck2,
    MapPin,
    Search,
    SlidersHorizontal,
    X,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { formatHourlyRate } from '@/lib/format';
import { index } from '@/routes/company/talents';

const ANY = 'tous';

type Talent = {
    id: string;
    name: string;
    headline: string;
    bio: string;
    city: string;
    desired_hourly_rate: number;
    availability: string;
    available_from: string;
    available_to: string | null;
    works_weekdays: boolean;
    works_weekends: boolean;
    years_experience: number;
    has_cv: boolean;
};

type Props = {
    profiles: {
        data: Talent[];
        meta: { current_page: number; last_page: number; total: number };
        links: { previous: string | null; next: string | null };
    };
    filters: {
        search: string | null;
        city: string | null;
        availability: string | null;
        max_hourly_rate: number | null;
        available_from: string | null;
        weekdays: boolean;
        weekends: boolean;
    };
    cities: string[];
    availabilities: { value: string; label: string }[];
};

export default function TalentSearchScreen({
    profiles,
    filters,
    cities,
    availabilities,
}: Props) {
    const hasFilters =
        filters.search !== null ||
        filters.city !== null ||
        filters.availability !== null ||
        filters.max_hourly_rate !== null ||
        filters.available_from !== null ||
        filters.weekdays ||
        filters.weekends;

    return (
        <div className="flex flex-1 flex-col gap-6 p-4">
            <div>
                <h1 className="text-2xl font-semibold tracking-tight">
                    Profils disponibles
                </h1>
                <p className="text-muted-foreground">
                    {profiles.meta.total} profil
                    {profiles.meta.total > 1 ? 's' : ''} publié
                    {profiles.meta.total > 1 ? 's' : ''} par des travailleurs en
                    recherche.
                </p>
            </div>

            <Form
                {...index.form()}
                className="grid gap-8 lg:grid-cols-[18rem_1fr]"
            >
                <aside className="lg:sticky lg:top-20 lg:self-start">
                    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
                        <div className="flex items-center justify-between gap-3">
                            <h2 className="flex items-center gap-2 text-sm font-semibold tracking-tight">
                                <SlidersHorizontal className="size-4" />
                                Filtres
                            </h2>
                            {hasFilters && (
                                <Button variant="ghost" size="sm" asChild>
                                    <Link href={index()}>
                                        <X />
                                        Effacer
                                    </Link>
                                </Button>
                            )}
                        </div>

                        <div className="mt-6 grid gap-2">
                            <Label htmlFor="search">Recherche</Label>
                            <div className="relative">
                                <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                                <Input
                                    id="search"
                                    name="search"
                                    defaultValue={filters.search ?? ''}
                                    placeholder="Poste ou nom"
                                    className="pl-9"
                                />
                            </div>
                        </div>

                        <div className="mt-5 grid gap-2">
                            <Label htmlFor="city">Ville</Label>
                            <Select
                                name="city"
                                defaultValue={filters.city ?? ANY}
                            >
                                <SelectTrigger id="city" className="w-full">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value={ANY}>
                                        Toutes les villes
                                    </SelectItem>
                                    {cities.map((city) => (
                                        <SelectItem key={city} value={city}>
                                            {city}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="mt-5 grid gap-2">
                            <Label htmlFor="availability">Disponibilité</Label>
                            <Select
                                name="availability"
                                defaultValue={filters.availability ?? ANY}
                            >
                                <SelectTrigger
                                    id="availability"
                                    className="w-full"
                                >
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value={ANY}>
                                        Temps plein ou partiel
                                    </SelectItem>
                                    {availabilities.map((option) => (
                                        <SelectItem
                                            key={option.value}
                                            value={option.value}
                                        >
                                            {option.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="mt-5 grid gap-2">
                            <Label htmlFor="max_hourly_rate">
                                Taux horaire maximum
                            </Label>
                            <Input
                                id="max_hourly_rate"
                                name="max_hourly_rate"
                                type="number"
                                step="0.5"
                                min="0"
                                defaultValue={filters.max_hourly_rate ?? ''}
                                placeholder="30"
                            />
                        </div>

                        <div className="mt-5 grid gap-2">
                            <Label htmlFor="available_from">
                                Disponible à partir du
                            </Label>
                            <Input
                                id="available_from"
                                name="available_from"
                                type="date"
                                defaultValue={filters.available_from ?? ''}
                            />
                        </div>

                        <fieldset className="mt-6">
                            <legend className="text-sm font-medium">
                                Période de travail
                            </legend>
                            <div className="mt-3 flex flex-col gap-2.5">
                                <div className="flex items-center gap-3">
                                    <input
                                        type="hidden"
                                        name="weekdays"
                                        value="0"
                                    />
                                    <Checkbox
                                        id="weekdays"
                                        name="weekdays"
                                        value="1"
                                        defaultChecked={filters.weekdays}
                                    />
                                    <Label
                                        htmlFor="weekdays"
                                        className="font-normal"
                                    >
                                        En semaine
                                    </Label>
                                </div>
                                <div className="flex items-center gap-3">
                                    <input
                                        type="hidden"
                                        name="weekends"
                                        value="0"
                                    />
                                    <Checkbox
                                        id="weekends"
                                        name="weekends"
                                        value="1"
                                        defaultChecked={filters.weekends}
                                    />
                                    <Label
                                        htmlFor="weekends"
                                        className="font-normal"
                                    >
                                        Fin de semaine
                                    </Label>
                                </div>
                            </div>
                        </fieldset>

                        <Button type="submit" className="mt-6 w-full">
                            Appliquer les filtres
                        </Button>
                    </div>
                </aside>

                <div>
                    {profiles.data.length === 0 ? (
                        <div className="rounded-xl border border-dashed border-border py-20 text-center">
                            <p className="font-medium">Aucun profil trouvé</p>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Élargissez vos critères pour voir plus de
                                candidats.
                            </p>
                        </div>
                    ) : (
                        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                            {profiles.data.map((talent) => (
                                <article
                                    key={talent.id}
                                    className="flex flex-col rounded-xl border border-border bg-card p-5"
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="min-w-0">
                                            <h3 className="font-semibold tracking-tight">
                                                {talent.name}
                                            </h3>
                                            <p className="text-sm text-muted-foreground">
                                                {talent.headline}
                                            </p>
                                        </div>
                                        <Badge variant="secondary">
                                            {talent.availability}
                                        </Badge>
                                    </div>

                                    <p className="mt-3 line-clamp-3 text-sm text-muted-foreground">
                                        {talent.bio}
                                    </p>

                                    <dl className="mt-4 flex flex-col gap-1.5 text-sm text-muted-foreground">
                                        <div className="flex items-center gap-2">
                                            <MapPin className="size-4 shrink-0" />
                                            <dd>{talent.city}</dd>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <CalendarRange className="size-4 shrink-0" />
                                            <dd>
                                                Dès le {talent.available_from}
                                                {talent.available_to &&
                                                    ` jusqu au ${talent.available_to}`}
                                            </dd>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <BadgeCheck className="size-4 shrink-0" />
                                            <dd>
                                                {talent.years_experience} an
                                                {talent.years_experience > 1
                                                    ? 's'
                                                    : ''}{' '}
                                                d expérience
                                            </dd>
                                        </div>
                                    </dl>

                                    <div className="mt-4 flex flex-wrap gap-2">
                                        {talent.works_weekdays && (
                                            <Badge variant="outline">
                                                Semaine
                                            </Badge>
                                        )}
                                        {talent.works_weekends && (
                                            <Badge variant="outline">
                                                Fin de semaine
                                            </Badge>
                                        )}
                                        {talent.has_cv && (
                                            <Badge variant="outline">
                                                <FileCheck2 />
                                                CV
                                            </Badge>
                                        )}
                                    </div>

                                    <p className="mt-5 border-t border-border pt-4 text-lg font-semibold">
                                        {formatHourlyRate(
                                            talent.desired_hourly_rate,
                                        )}
                                        <span className="text-sm font-normal text-muted-foreground">
                                            {' '}
                                            souhaités
                                        </span>
                                    </p>
                                </article>
                            ))}
                        </div>
                    )}

                    {profiles.meta.last_page > 1 && (
                        <nav className="mt-10 flex items-center justify-between gap-4">
                            <Button
                                variant="outline"
                                disabled={profiles.links.previous === null}
                                asChild={profiles.links.previous !== null}
                            >
                                {profiles.links.previous === null ? (
                                    <span>Précédent</span>
                                ) : (
                                    <Link
                                        href={profiles.links.previous}
                                        preserveScroll
                                    >
                                        Précédent
                                    </Link>
                                )}
                            </Button>

                            <span className="text-sm text-muted-foreground">
                                Page {profiles.meta.current_page} sur{' '}
                                {profiles.meta.last_page}
                            </span>

                            <Button
                                variant="outline"
                                disabled={profiles.links.next === null}
                                asChild={profiles.links.next !== null}
                            >
                                {profiles.links.next === null ? (
                                    <span>Suivant</span>
                                ) : (
                                    <Link
                                        href={profiles.links.next}
                                        preserveScroll
                                    >
                                        Suivant
                                    </Link>
                                )}
                            </Button>
                        </nav>
                    )}
                </div>
            </Form>
        </div>
    );
}
