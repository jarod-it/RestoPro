import { router, usePage } from '@inertiajs/react';
import { Bell, CheckCheck, Inbox } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAuthUser } from '@/hooks/use-auth';
import { cn } from '@/lib/utils';
import { index as hiringRequests } from '@/routes/company/hiring-requests';
import { read, readAll } from '@/routes/notifications';
import type { NotificationItem } from '@/types';

export function NotificationCenter() {
    const { notifications } = usePage().props;
    const user = useAuthUser();

    if (user === null) {
        return null;
    }

    const open = (notification: NotificationItem) => {
        if (!notification.read) {
            router.post(
                read(notification.id).url,
                {},
                { preserveScroll: true },
            );
        }

        if (
            notification.data.type === 'application_received' &&
            user.account_type === 'company'
        ) {
            router.visit(hiringRequests().url);
        }
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon"
                    className="relative"
                    aria-label={
                        notifications.unread > 0
                            ? `Notifications, ${notifications.unread} non lues`
                            : 'Notifications'
                    }
                >
                    <Bell />
                    {notifications.unread > 0 && (
                        <span className="absolute -top-0.5 -right-0.5 flex min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-semibold text-white">
                            {notifications.unread > 9
                                ? '9+'
                                : notifications.unread}
                        </span>
                    )}
                </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-96 p-0">
                <div className="flex items-center justify-between border-b border-border px-4 py-3">
                    <p className="text-sm font-semibold">Notifications</p>
                    {notifications.unread > 0 && (
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() =>
                                router.post(
                                    readAll().url,
                                    {},
                                    { preserveScroll: true },
                                )
                            }
                        >
                            <CheckCheck />
                            Tout marquer lu
                        </Button>
                    )}
                </div>

                {notifications.items.length === 0 ? (
                    <div className="flex flex-col items-center gap-2 px-4 py-10 text-center">
                        <Inbox className="size-6 text-muted-foreground" />
                        <p className="text-sm font-medium">
                            Aucune notification
                        </p>
                        <p className="text-xs text-muted-foreground">
                            Les demandes d embauche apparaîtront ici.
                        </p>
                    </div>
                ) : (
                    <ul className="max-h-96 divide-y divide-border overflow-y-auto">
                        {notifications.items.map((notification) => (
                            <li key={notification.id}>
                                <button
                                    type="button"
                                    onClick={() => open(notification)}
                                    className={cn(
                                        'flex w-full gap-3 px-4 py-3 text-left transition-colors hover:bg-accent',
                                        !notification.read && 'bg-accent/40',
                                    )}
                                >
                                    <span
                                        aria-hidden
                                        className={cn(
                                            'mt-1.5 size-2 shrink-0 rounded-full',
                                            notification.read
                                                ? 'bg-transparent'
                                                : 'bg-primary',
                                        )}
                                    />
                                    <span className="min-w-0">
                                        <span className="block text-sm font-medium">
                                            {notification.data.title ??
                                                'Notification'}
                                        </span>
                                        <span className="block text-sm text-muted-foreground">
                                            {notification.data.body}
                                        </span>
                                        {notification.created_at && (
                                            <span className="mt-1 block text-xs text-muted-foreground">
                                                {notification.created_at}
                                            </span>
                                        )}
                                    </span>
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
