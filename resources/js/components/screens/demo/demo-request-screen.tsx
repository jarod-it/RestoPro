import { Form } from '@inertiajs/react';
import { CalendarCheck, Check, ShieldCheck, Users } from 'lucide-react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { Textarea } from '@/components/ui/textarea';
import { store } from '@/routes/demo';

const PROMISES = [
    {
        icon: CalendarCheck,
        title: 'Une démonstration de 30 minutes',
        body: 'On vous montre la caisse, le planning et le recrutement sur vos propres cas.',
    },
    {
        icon: Users,
        title: 'Vos accès créés avec vous',
        body: 'Pas d inscription en libre service : nous ouvrons les comptes de votre équipe nous-mêmes.',
    },
    {
        icon: ShieldCheck,
        title: 'Aucun engagement',
        body: 'La démonstration est gratuite et ne vous engage à rien.',
    },
];

export default function DemoRequestScreen({ sent }: { sent: boolean }) {
    return (
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
            <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
                <div>
                    <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                        Demander une démonstration
                    </h1>
                    <p className="mt-4 text-base text-muted-foreground">
                        Dites-nous qui vous êtes, on vous rappelle pour fixer un
                        moment et ouvrir vos accès.
                    </p>

                    <ul className="mt-10 flex flex-col gap-6">
                        {PROMISES.map((promise) => (
                            <li key={promise.title} className="flex gap-4">
                                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                                    <promise.icon className="size-5" />
                                </span>
                                <div>
                                    <p className="font-medium">
                                        {promise.title}
                                    </p>
                                    <p className="mt-1 text-sm text-muted-foreground">
                                        {promise.body}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Vos coordonnées</CardTitle>
                        <CardDescription>
                            Les champs marqués d un astérisque sont
                            obligatoires.
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        {sent && (
                            <div
                                role="status"
                                className="mb-6 flex items-start gap-3 rounded-lg border border-border bg-accent px-4 py-3"
                            >
                                <Check className="mt-0.5 size-5 shrink-0 text-accent-foreground" />
                                <p className="text-sm text-accent-foreground">
                                    Merci, votre demande est bien enregistrée.
                                    Nous revenons vers vous sous deux jours
                                    ouvrables.
                                </p>
                            </div>
                        )}

                        <Form
                            {...store.form()}
                            resetOnSuccess
                            className="grid gap-5"
                        >
                            {({ processing, errors }) => (
                                <>
                                    <div className="grid gap-2">
                                        <Label htmlFor="restaurant_name">
                                            Nom du restaurant *
                                        </Label>
                                        <Input
                                            id="restaurant_name"
                                            name="restaurant_name"
                                            required
                                            autoFocus
                                            placeholder="Brasserie Mont-Royal"
                                        />
                                        <InputError
                                            message={errors.restaurant_name}
                                        />
                                    </div>

                                    <div className="grid gap-5 sm:grid-cols-2">
                                        <div className="grid gap-2">
                                            <Label htmlFor="contact_name">
                                                Votre nom *
                                            </Label>
                                            <Input
                                                id="contact_name"
                                                name="contact_name"
                                                required
                                                autoComplete="name"
                                                placeholder="Camille Tremblay"
                                            />
                                            <InputError
                                                message={errors.contact_name}
                                            />
                                        </div>

                                        <div className="grid gap-2">
                                            <Label htmlFor="city">Ville</Label>
                                            <Input
                                                id="city"
                                                name="city"
                                                placeholder="Montréal"
                                            />
                                            <InputError message={errors.city} />
                                        </div>

                                        <div className="grid gap-2">
                                            <Label htmlFor="email">
                                                Adresse e-mail *
                                            </Label>
                                            <Input
                                                id="email"
                                                name="email"
                                                type="email"
                                                required
                                                autoComplete="email"
                                                placeholder="contact@votre-restaurant.ca"
                                            />
                                            <InputError
                                                message={errors.email}
                                            />
                                        </div>

                                        <div className="grid gap-2">
                                            <Label htmlFor="phone">
                                                Téléphone
                                            </Label>
                                            <Input
                                                id="phone"
                                                name="phone"
                                                type="tel"
                                                autoComplete="tel"
                                                placeholder="514 555 0199"
                                            />
                                            <InputError
                                                message={errors.phone}
                                            />
                                        </div>
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="message">
                                            Votre besoin
                                        </Label>
                                        <Textarea
                                            id="message"
                                            name="message"
                                            rows={5}
                                            placeholder="Nombre de couverts, taille de l équipe, ce que vous cherchez à régler."
                                        />
                                        <InputError message={errors.message} />
                                    </div>

                                    <Button
                                        type="submit"
                                        className="w-full"
                                        disabled={processing}
                                    >
                                        {processing && <Spinner />}
                                        Envoyer ma demande
                                    </Button>
                                </>
                            )}
                        </Form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
