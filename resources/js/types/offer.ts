export type CompanyOffer = {
    id: string;
    title: string;
    city: string;
    description: string;
    hourly_rate: number;
    contract_type: string;
    contract_type_value: string;
    weekly_hours: number;
    starts_on: string;
    ends_on: string | null;
    is_published: boolean;
    applications_count: number;
    image_url: string;
};

export type OfferFormValues = {
    id: string;
    title: string;
    city: string;
    description: string;
    hourly_rate: number;
    contract_type: string;
    weekly_hours: number;
    starts_on: string;
    ends_on: string | null;
    is_published: boolean;
    image_url: string;
};
