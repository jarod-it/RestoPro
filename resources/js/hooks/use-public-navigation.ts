import { dashboard, home } from '@/routes';
import { create as demoCreate } from '@/routes/demo';
import { index as contractsIndex } from '@/routes/contracts';
import { index as companyOffers } from '@/routes/company/offers';
import { dataUsage, privacy } from '@/routes/legal';
import { choice } from '@/routes/login';
import { useAuthUser } from '@/hooks/use-auth';
import type { LandingSection, PublicNavItem } from '@/types';

export const LANDING_SECTIONS: LandingSection[] = [
    { id: 'presentation', label: 'Présentation' },
    { id: 'a-propos', label: 'À propos' },
    { id: 'services', label: 'Services' },
];

type PublicNavigation = {
    mainNav: PublicNavItem[];
    accountNav: PublicNavItem[];
    legalNav: PublicNavItem[];
    isAuthenticated: boolean;
};

/**
 * Single source of truth for the public chrome. Accounts are handed out by
 * hand, so a guest is offered a demonstration rather than a sign up. Clients
 * who already have credentials reach the login from the footer.
 */
export function usePublicNavigation(): PublicNavigation {
    const user = useAuthUser();
    const isAuthenticated = user !== null;

    const mainNav: PublicNavItem[] = LANDING_SECTIONS.map((section) => ({
        label: section.label,
        href: `${home.url()}#${section.id}`,
    }));

    if (user?.account_type === 'worker') {
        mainNav.push({ label: 'Contrats', href: contractsIndex() });
    }

    if (user?.account_type === 'company') {
        mainNav.push({ label: 'Mes offres', href: companyOffers() });
    }

    const accountNav: PublicNavItem[] = isAuthenticated
        ? [{ label: 'Espace client', href: dashboard() }]
        : [{ label: 'Demander une démo', href: demoCreate() }];

    const legalNav: PublicNavItem[] = [
        { label: 'Politique de confidentialité', href: privacy() },
        { label: 'Utilisation des données', href: dataUsage() },
    ];

    if (!isAuthenticated) {
        legalNav.push({ label: 'Connexion client', href: choice() });
    }

    return { mainNav, accountNav, legalNav, isAuthenticated };
}
