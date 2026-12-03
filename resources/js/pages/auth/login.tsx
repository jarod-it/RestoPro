import { Form, Head } from '@inertiajs/react';
import { Building2, HardHat } from 'lucide-react';
import InputError from '@/components/input-error';
import PasskeyVerify from '@/components/passkey-verify';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { create as demoCreate } from '@/routes/demo';
import { company, worker } from '@/routes/login';
import { store } from '@/routes/login';
import { request } from '@/routes/password';
import type { AccountTypeValue } from '@/types';

type Props = {
    accountType: AccountTypeValue;
    accountTypeLabel: string;
    status?: string;
    canResetPassword: boolean;
};

export default function Login({
    accountType,
    accountTypeLabel,
    status,
    canResetPassword,
}: Props) {
    const isCompany = accountType === 'company';
    const Icon = isCompany ? Building2 : HardHat;

    return (
        <>
            <Head title={`Connexion ${accountTypeLabel.toLowerCase()}`} />

            <div className="mb-6 flex items-center gap-3 rounded-lg border border-border bg-accent px-4 py-3">
                <Icon className="size-5 shrink-0 text-accent-foreground" />
                <p className="text-sm text-accent-foreground">
                    Vous vous connectez à l espace{' '}
                    <strong className="font-semibold">
                        {accountTypeLabel.toLowerCase()}
                    </strong>
                    .
                </p>
            </div>

            {!isCompany && <PasskeyVerify />}

            <Form
                {...store.form()}
                resetOnSuccess={['password']}
                className="flex flex-col gap-6"
            >
                {({ processing, errors }) => (
                    <>
                        <input
                            type="hidden"
                            name="account_type"
                            value={accountType}
                        />

                        <div className="grid gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="email">Adresse e-mail</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    name="email"
                                    required
                                    autoFocus
                                    autoComplete="email"
                                    placeholder={
                                        isCompany
                                            ? 'contact@votre-restaurant.ca'
                                            : 'vous@exemple.ca'
                                    }
                                />
                                <InputError message={errors.email} />
                            </div>

                            <div className="grid gap-2">
                                <div className="flex items-center">
                                    <Label htmlFor="password">
                                        Mot de passe
                                    </Label>
                                    {canResetPassword && (
                                        <TextLink
                                            href={request()}
                                            className="ml-auto text-sm"
                                        >
                                            Mot de passe oublié ?
                                        </TextLink>
                                    )}
                                </div>
                                <PasswordInput
                                    id="password"
                                    name="password"
                                    required
                                    autoComplete="current-password"
                                    placeholder="Mot de passe"
                                />
                                <InputError message={errors.password} />
                            </div>

                            <div className="flex items-center space-x-3">
                                <Checkbox id="remember" name="remember" />
                                <Label htmlFor="remember">
                                    Se souvenir de moi
                                </Label>
                            </div>

                            <Button
                                type="submit"
                                className="mt-2 w-full"
                                disabled={processing}
                                data-test="login-button"
                            >
                                {processing && <Spinner />}
                                Se connecter
                            </Button>
                        </div>

                        <div className="flex flex-col gap-2 text-center text-sm text-muted-foreground">
                            <p>
                                Pas encore de compte ?{' '}
                                <TextLink href={demoCreate()}>
                                    Demander une démo
                                </TextLink>
                            </p>
                            <p>
                                {isCompany
                                    ? 'Vous cherchez un contrat ?'
                                    : 'Vous recrutez pour un restaurant ?'}{' '}
                                <TextLink
                                    href={isCompany ? worker() : company()}
                                >
                                    {isCompany
                                        ? 'Connexion travailleur'
                                        : 'Connexion entreprise'}
                                </TextLink>
                            </p>
                        </div>
                    </>
                )}
            </Form>

            {status && (
                <div className="mt-4 text-center text-sm font-medium text-green-600">
                    {status}
                </div>
            )}
        </>
    );
}

Login.layout = {
    title: 'Connexion',
    description: 'Entrez vos identifiants pour accéder à votre espace',
};
