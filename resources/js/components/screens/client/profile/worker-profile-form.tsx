import { Form } from '@inertiajs/react';
import { Check } from 'lucide-react';
import InputError from '@/components/input-error';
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
import { Spinner } from '@/components/ui/spinner';
import { Textarea } from '@/components/ui/textarea';
import { update } from '@/routes/worker-profile';

type ProfileValues = {
    headline: string;
    bio: string;
    city: string;
    desired_hourly_rate: number;
    availability_type: string;
    available_from: string;
    available_to: string | null;
    works_weekdays: boolean;
    works_weekends: boolean;
    years_experience: number;
    is_published: boolean;
};

type Props = {
    profile: ProfileValues | null;
    availabilities: { value: string; label: string }[];
};

function Block({
    title,
    description,
    children,
}: {
    title: string;
    description?: string;
    children: React.ReactNode;
}) {
    return (
        <section className="overflow-hidden rounded-xl border border-border bg-card">
            <header className="border-b border-border px-5 py-3">
                <h2 className="text-sm font-semibold tracking-tight">
                    {title}
                </h2>
                {description && (
                    <p className="mt-0.5 text-xs text-muted-foreground">
                        {description}
                    </p>
                )}
            </header>
            <div className="p-5">{children}</div>
        </section>
    );
}

function Toggle({
    name,
    label,
    hint,
    defaultChecked,
}: {
    name: string;
    label: string;
    hint: string;
    defaultChecked: boolean;
}) {
    return (
        <div className="flex items-start gap-3">
            <input type="hidden" name={name} value="0" />
            <Checkbox
                id={name}
                name={name}
                value="1"
                defaultChecked={defaultChecked}
                className="mt-0.5"
            />
            <div className="grid gap-0.5">
                <Label htmlFor={name} className="font-medium">
                    {label}
                </Label>
                <p className="text-xs text-muted-foreground">{hint}</p>
            </div>
        </div>
    );
}

export default function WorkerProfileForm({ profile, availabilities }: Props) {
    return (
        <Form {...update.form()} className="flex flex-col gap-4">
            {({ processing, errors }) => (
                <>
                    <Block
                        title="Qui vous êtes"
                        description="Ce que les restaurants voient en premier."
                    >
                        <div className="flex flex-col gap-5">
                            <div className="grid max-w-md gap-2">
                                <Label htmlFor="headline">
                                    Titre du profil *
                                </Label>
                                <Input
                                    id="headline"
                                    name="headline"
                                    required
                                    defaultValue={profile?.headline ?? ''}
                                    placeholder="Chef de partie, cuisine du marché"
                                />
                                <InputError message={errors.headline} />
                            </div>

                            <div className="grid max-w-2xl gap-2">
                                <Label htmlFor="bio">Présentation *</Label>
                                <Textarea
                                    id="bio"
                                    name="bio"
                                    rows={5}
                                    required
                                    defaultValue={profile?.bio ?? ''}
                                    placeholder="Votre parcours, vos postes, ce que vous cherchez. 30 caractères minimum."
                                />
                                <InputError message={errors.bio} />
                            </div>

                            <div className="grid max-w-xl gap-5 sm:grid-cols-2">
                                <div className="grid gap-2">
                                    <Label htmlFor="city">Ville *</Label>
                                    <Input
                                        id="city"
                                        name="city"
                                        required
                                        defaultValue={profile?.city ?? ''}
                                        placeholder="Montréal"
                                    />
                                    <InputError message={errors.city} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="years_experience">
                                        Années d expérience *
                                    </Label>
                                    <Input
                                        id="years_experience"
                                        name="years_experience"
                                        type="number"
                                        min="0"
                                        max="60"
                                        required
                                        defaultValue={
                                            profile?.years_experience ?? 0
                                        }
                                    />
                                    <InputError
                                        message={errors.years_experience}
                                    />
                                </div>
                            </div>
                        </div>
                    </Block>

                    <Block
                        title="Vos disponibilités"
                        description="Les critères sur lesquels les restaurants filtrent."
                    >
                        <div className="flex flex-col gap-5">
                            <div className="grid max-w-xl gap-5 sm:grid-cols-2">
                                <div className="grid gap-2">
                                    <Label htmlFor="availability_type">
                                        Disponibilité *
                                    </Label>
                                    <Select
                                        name="availability_type"
                                        defaultValue={
                                            profile?.availability_type ??
                                            availabilities[0]?.value
                                        }
                                    >
                                        <SelectTrigger
                                            id="availability_type"
                                            className="w-full"
                                        >
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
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
                                    <InputError
                                        message={errors.availability_type}
                                    />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="desired_hourly_rate">
                                        Taux horaire souhaité *
                                    </Label>
                                    <Input
                                        id="desired_hourly_rate"
                                        name="desired_hourly_rate"
                                        type="number"
                                        step="0.25"
                                        min="15"
                                        required
                                        defaultValue={
                                            profile?.desired_hourly_rate ?? ''
                                        }
                                        placeholder="24.00"
                                    />
                                    <InputError
                                        message={errors.desired_hourly_rate}
                                    />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="available_from">
                                        Disponible à partir du *
                                    </Label>
                                    <Input
                                        id="available_from"
                                        name="available_from"
                                        type="date"
                                        required
                                        defaultValue={
                                            profile?.available_from ?? ''
                                        }
                                    />
                                    <InputError
                                        message={errors.available_from}
                                    />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="available_to">
                                        Jusqu au
                                    </Label>
                                    <Input
                                        id="available_to"
                                        name="available_to"
                                        type="date"
                                        defaultValue={
                                            profile?.available_to ?? ''
                                        }
                                    />
                                    <p className="text-xs text-muted-foreground">
                                        Vide si vous êtes disponible sans
                                        limite.
                                    </p>
                                    <InputError message={errors.available_to} />
                                </div>
                            </div>

                            <div className="grid max-w-xl gap-4 border-t border-border pt-5 sm:grid-cols-2">
                                <Toggle
                                    name="works_weekdays"
                                    label="Je travaille en semaine"
                                    hint="Du lundi au vendredi."
                                    defaultChecked={
                                        profile?.works_weekdays ?? true
                                    }
                                />
                                <Toggle
                                    name="works_weekends"
                                    label="Je travaille la fin de semaine"
                                    hint="Samedi et dimanche."
                                    defaultChecked={
                                        profile?.works_weekends ?? true
                                    }
                                />
                            </div>
                        </div>
                    </Block>

                    <Block title="Publication">
                        <div className="flex flex-wrap items-center justify-between gap-4">
                            <Toggle
                                name="is_published"
                                label="Publier mon profil"
                                hint="Décochez pour le garder en brouillon, invisible des restaurants."
                                defaultChecked={profile?.is_published ?? true}
                            />

                            <Button type="submit" disabled={processing}>
                                {processing ? <Spinner /> : <Check />}
                                Enregistrer mon profil
                            </Button>
                        </div>
                    </Block>
                </>
            )}
        </Form>
    );
}
