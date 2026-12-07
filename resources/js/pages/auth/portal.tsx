import { Form, Head } from '@inertiajs/react';
import { Building2, HardHat, KeyRound } from 'lucide-react';
import AuthSplitScreen from '@/components/screens/auth/auth-split-screen';
import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { create as demoCreate } from '@/routes/demo';
import { enter } from '@/routes/login';

export default function Portal() {
    return (
        <>
            <Head title="Connexion" />

            <AuthSplitScreen
                title="Accéder à votre portail"
                description="Entrez la clé de votre restaurant, puis choisissez votre espace."
                footer={
                    <p>
                        Clé perdue ou pas encore de compte ?{' '}
                        <TextLink href={demoCreate()}>Écrivez-nous</TextLink>
                    </p>
                }
            >
                <Form {...enter.form()} className="flex flex-col gap-5">
                    {({ processing, errors }) => (
                        <>
                            <div className="grid gap-2">
                                <Label htmlFor="access_key">Clé d accès</Label>
                                <div className="relative">
                                    <KeyRound className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                                    <Input
                                        id="access_key"
                                        name="access_key"
                                        required
                                        autoFocus
                                        autoComplete="off"
                                        spellCheck={false}
                                        placeholder="c2OInca21c2KC9lAa1"
                                        className="pl-9 font-mono tracking-wide"
                                    />
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    Elle vous a été transmise à l ouverture de
                                    votre compte.
                                </p>
                                <InputError message={errors.access_key} />
                            </div>

                            <fieldset className="grid gap-2">
                                <legend className="mb-1 text-sm font-medium">
                                    Votre espace
                                </legend>
                                <InputError message={errors.space} />

                                <div className="grid gap-2 sm:grid-cols-2">
                                    <Button
                                        type="submit"
                                        name="space"
                                        value="worker"
                                        variant="secondary"
                                        disabled={processing}
                                        className="h-auto flex-col items-start gap-1 py-3"
                                    >
                                        <span className="flex items-center gap-2 font-medium">
                                            <HardHat className="size-4" />
                                            Travailleur
                                        </span>
                                        <span className="text-xs font-normal text-muted-foreground">
                                            Je cherche un contrat
                                        </span>
                                    </Button>

                                    <Button
                                        type="submit"
                                        name="space"
                                        value="company"
                                        disabled={processing}
                                        className="h-auto flex-col items-start gap-1 py-3"
                                    >
                                        <span className="flex items-center gap-2 font-medium">
                                            {processing ? (
                                                <Spinner />
                                            ) : (
                                                <Building2 className="size-4" />
                                            )}
                                            Entreprise
                                        </span>
                                        <span className="text-xs font-normal opacity-80">
                                            Je gère le restaurant
                                        </span>
                                    </Button>
                                </div>
                            </fieldset>
                        </>
                    )}
                </Form>
            </AuthSplitScreen>
        </>
    );
}
