import { Form } from '@inertiajs/react';
import { Check } from 'lucide-react';
import Heading from '@/components/heading';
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

function BooleanField({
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
        <div className="flex items-start gap-3 rounded-lg border border-border bg-muted/40 p-4">
            <input type="hidden" name={name} value="0" />
            <Checkbox
                id={name}
                name={name}
                value="1"
                defaultChecked={defaultChecked}
            />
            <div className="grid gap-1">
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
        <div className="space-y-6">
            <Heading
                variant="small"
                title="Mon profil de disponibilité"
                description="Publiez vos disponibilités pour que les restaurants vous trouvent sans que vous ayez à postuler."
            />

            <Form {...update.form()} className="grid gap-6">
                {({ processing, errors }) => (
                    <>
                        <div className="grid gap-2">
                            <Label htmlFor="headline">Titre du profil *</Label>
                            <Input
                                id="headline"
                                name="headline"
                                required
                                defaultValue={profile?.headline ?? ''}
                                placeholder="Chef de partie, cuisine du marché"
                            />
                            <InputError message={errors.headline} />
                        </div>

                        <div className="grid gap-2">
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

                        <div className="grid gap-6 sm:grid-cols-2">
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
                                <InputError message={errors.years_experience} />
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
                                    defaultValue={profile?.available_from ?? ''}
                                />
                                <InputError message={errors.available_from} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="available_to">Jusqu au</Label>
                                <Input
                                    id="available_to"
                                    name="available_to"
                                    type="date"
                                    defaultValue={profile?.available_to ?? ''}
                                />
                                <p className="text-xs text-muted-foreground">
                                    Laissez vide si vous êtes disponible sans
                                    limite.
                                </p>
                                <InputError message={errors.available_to} />
                            </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <BooleanField
                                name="works_weekdays"
                                label="Je travaille en semaine"
                                hint="Du lundi au vendredi."
                                defaultChecked={profile?.works_weekdays ?? true}
                            />
                            <BooleanField
                                name="works_weekends"
                                label="Je travaille la fin de semaine"
                                hint="Samedi et dimanche."
                                defaultChecked={profile?.works_weekends ?? true}
                            />
                        </div>

                        <BooleanField
                            name="is_published"
                            label="Publier mon profil"
                            hint="Décochez pour le garder en brouillon. Il restera invisible des restaurants."
                            defaultChecked={profile?.is_published ?? true}
                        />

                        <Button
                            type="submit"
                            disabled={processing}
                            className="justify-self-start"
                        >
                            {processing ? <Spinner /> : <Check />}
                            Enregistrer mon profil
                        </Button>
                    </>
                )}
            </Form>
        </div>
    );
}
