import { Link, router } from '@inertiajs/react';
import { LogOut } from 'lucide-react';
import {
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { useMobileNavigation } from '@/hooks/use-mobile-navigation';
import { logout } from '@/routes';

/**
 * Logging out is a one click action at the bottom of the sidebar, not an
 * entry buried in the account menu.
 */
export function SidebarLogoutButton() {
    const cleanup = useMobileNavigation();

    return (
        <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton
                    asChild
                    tooltip="Déconnexion"
                    className="bg-destructive text-white hover:bg-destructive/90 hover:text-white active:bg-destructive/90 active:text-white"
                >
                    <Link
                        href={logout()}
                        as="button"
                        onClick={() => {
                            cleanup();
                            router.flushAll();
                        }}
                        data-test="logout-button"
                    >
                        <LogOut />
                        <span className="font-medium">Déconnexion</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
    );
}
