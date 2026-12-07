import { UserRound } from 'lucide-react';
import type { ClientAccount } from '@/types';

/**
 * The identity behind the session, in the same frame as a summary card.
 */
export default function AccountCard({ account }: { account: ClientAccount }) {
    const rows = [
        { label: 'Nom', value: account.name },
        { label: 'Adresse e-mail', value: account.email },
        { label: 'Type de compte', value: account.account_type_label },
        {
            label: 'E-mail vérifié',
            value: account.email_verified ? 'Oui' : 'Non',
        },
        {
            label: 'Double authentification',
            value: account.two_factor_enabled ? 'Active' : 'Inactive',
        },
        { label: 'Membre depuis', value: account.member_since ?? 'Inconnu' },
    ];

    return (
        <article className="flex flex-col overflow-hidden rounded-xl border border-border bg-card">
            <header className="flex items-center gap-2.5 border-b border-border px-5 py-3">
                <span
                    aria-hidden
                    className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-accent/25 text-primary"
                >
                    <UserRound className="size-4" />
                </span>
                <h3 className="text-sm font-semibold tracking-tight">
                    Mon compte
                </h3>
            </header>

            <dl className="flex-1 divide-y divide-border px-5">
                {rows.map((row) => (
                    <div
                        key={row.label}
                        className="flex items-center justify-between gap-4 py-2.5"
                    >
                        <dt className="text-sm text-muted-foreground">
                            {row.label}
                        </dt>
                        <dd className="truncate text-sm font-medium">
                            {row.value}
                        </dd>
                    </div>
                ))}
            </dl>
        </article>
    );
}
