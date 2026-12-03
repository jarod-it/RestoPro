export type Product = {
    id: string;
    name: string;
    quantity: number;
    purchase_price_cents: number;
    selling_price_cents: number;
    entered_on: string;
};

export type ProductTotals = {
    lines: number;
    units: number;
    purchase_cents: number;
    selling_cents: number;
};

export type InventoryFilters = {
    search: string | null;
    from: string | null;
    to: string | null;
};

export type ProductsPage = {
    data: Product[];
    meta: {
        current_page: number;
        last_page: number;
        total: number;
    };
    links: {
        previous: string | null;
        next: string | null;
    };
};
