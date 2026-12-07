import { Link } from '@inertiajs/react';
import {
    Boxes,
    Briefcase,
    FileText,
    CalendarDays,
    FileUser,
    Inbox,
    UserRoundSearch,
    Info,
    LayoutGrid,
    Search,
    Sparkles,
    Wrench,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { SidebarLogoutButton } from '@/components/sidebar-logout-button';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { useAuthUser } from '@/hooks/use-auth';
import { dashboard, home } from '@/routes';
import { index as hiringRequests } from '@/routes/company/hiring-requests';
import { index as talents } from '@/routes/company/talents';
import { index as companyInventory } from '@/routes/company/inventory';
import { index as companyOffers } from '@/routes/company/offers';
import { index as contractsIndex } from '@/routes/contracts';
import { dataUsage, privacy } from '@/routes/legal';
import { index as calendarIndex } from '@/routes/calendar';
import { edit as cvEdit } from '@/routes/cv';
import { edit as workerProfile } from '@/routes/worker-profile';
import type { NavItem } from '@/types';

const SITE_NAV: NavItem[] = [
    { title: 'Accueil', href: home(), icon: Sparkles },
    { title: 'Présentation', href: `${home.url()}#presentation`, icon: Info },
    { title: 'À propos', href: `${home.url()}#a-propos`, icon: Info },
    { title: 'Services', href: `${home.url()}#services`, icon: Wrench },
];

const LEGAL_NAV: NavItem[] = [
    { title: 'Politique de confidentialité', href: privacy(), icon: FileText },
    { title: 'Utilisation des données', href: dataUsage(), icon: FileText },
];

export function AppSidebar() {
    const user = useAuthUser();

    const spaceNav: NavItem[] = [
        { title: 'Tableau de bord', href: dashboard(), icon: LayoutGrid },
    ];

    if (user?.account_type === 'worker') {
        spaceNav.push(
            {
                title: 'Rechercher un contrat',
                href: contractsIndex(),
                icon: Search,
            },
            {
                title: 'Mon calendrier',
                href: calendarIndex(),
                icon: CalendarDays,
            },
            {
                title: 'Mon profil',
                href: workerProfile(),
                icon: UserRoundSearch,
            },
            {
                title: 'Mon CV',
                href: cvEdit(),
                icon: FileUser,
            },
        );
    }

    if (user?.account_type === 'company') {
        spaceNav.push(
            {
                title: 'Mes offres',
                href: companyOffers(),
                icon: Briefcase,
            },
            {
                title: 'Demandes d embauche',
                href: hiringRequests(),
                icon: Inbox,
            },
            {
                title: 'Profils disponibles',
                href: talents(),
                icon: UserRoundSearch,
            },
            {
                title: 'Inventaire',
                href: companyInventory(),
                icon: Boxes,
            },
        );
    }

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={spaceNav} />

                <SidebarGroup className="px-2 py-0">
                    <SidebarGroupLabel>Le site</SidebarGroupLabel>
                    <SidebarMenu>
                        {SITE_NAV.map((item) => (
                            <SidebarMenuItem key={item.title}>
                                <SidebarMenuButton asChild tooltip={item.title}>
                                    <Link href={item.href}>
                                        {item.icon && <item.icon />}
                                        <span>{item.title}</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        ))}
                    </SidebarMenu>
                </SidebarGroup>

                <SidebarGroup className="px-2 py-0">
                    <SidebarGroupLabel>Informations</SidebarGroupLabel>
                    <SidebarMenu>
                        {LEGAL_NAV.map((item) => (
                            <SidebarMenuItem key={item.title}>
                                <SidebarMenuButton asChild tooltip={item.title}>
                                    <Link href={item.href}>
                                        {item.icon && <item.icon />}
                                        <span>{item.title}</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        ))}
                    </SidebarMenu>
                </SidebarGroup>
            </SidebarContent>

            <SidebarFooter>
                <SidebarLogoutButton />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
