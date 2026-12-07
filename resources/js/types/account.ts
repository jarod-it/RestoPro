export type AccountTypeValue = 'worker' | 'company';

export type AccountTypeOption = {
    value: AccountTypeValue;
    label: string;
    description: string;
};

export type ClientAccount = {
    id: string;
    name: string;
    email: string;
    account_type: AccountTypeValue;
    account_type_label: string;
    email_verified: boolean;
    two_factor_enabled: boolean;
    member_since: string | null;
};

export type ApplicationSummary = {
    id: string;
    status: string;
    status_label: string;
    applied_at: string;
    contract: {
        id: string;
        title: string;
        restaurant_name: string;
        city: string;
        description: string;
        hourly_rate: number;
        contract_type: string;
        weekly_hours: number;
        starts_on: string;
        ends_on: string | null;
        image_url: string;
    };
};

export type SectionSummary = {
    key: string;
    title: string;
    headline: string;
    caption: string;
    tone: 'neutral' | 'accent' | 'warning' | 'danger';
    figures: { label: string; value: string }[];
};

export type OfferSlide = {
    id: string;
    title: string;
    city: string;
    contract_type: string;
    hourly_rate: number;
    weekly_hours: number;
    starts_on: string;
    is_published: boolean;
    applications_count: number;
    image_url: string;
};

export type StockLine = {
    id: string;
    name: string;
    quantity: number;
    selling_price: string;
    value: string;
};

export type Applicant = {
    id: string;
    name: string;
    contract_title: string;
    has_cv: boolean;
};
