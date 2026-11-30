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
