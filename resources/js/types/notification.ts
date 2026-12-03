export type NotificationItem = {
    id: string;
    read: boolean;
    created_at: string | null;
    data: {
        type?: string;
        title?: string;
        body?: string;
        contract_id?: string;
        contract_title?: string;
        worker_name?: string;
        has_cv?: boolean;
        [key: string]: unknown;
    };
};

export type NotificationCenter = {
    unread: number;
    items: NotificationItem[];
};
