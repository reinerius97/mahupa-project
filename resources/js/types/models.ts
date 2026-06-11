export interface SiteSetting {
    id: number;
    key: string;
    value: string | null;
    type: string;
}

export interface Division {
    id: number;
    name: string;
    description: string;
    icon: string | null;
    image: string | null;
    sort_order: number;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

export interface OrganizationMember {
    id: number;
    name: string;
    position: string;
    division_id: number | null;
    division?: Division;
    photo: string | null;
    period: string;
    sort_order: number;
    is_active: boolean;
    phone?: string | null;
    email?: string | null;
    instagram_url?: string | null;
    linkedin_url?: string | null;
    created_at: string;
    updated_at: string;
}

export interface Event {
    id: number;
    title: string;
    description: string;
    location: string | null;
    event_date: string;
    event_time: string | null;
    image: string | null;
    is_published: boolean;
    created_at: string;
    updated_at: string;
}

export interface Activity {
    id: number;
    title: string;
    description: string;
    activity_date: string;
    image: string | null;
    is_published: boolean;
    images?: ActivityImage[];
    created_at: string;
    updated_at: string;
}

export interface ActivityImage {
    id: number;
    activity_id: number;
    image_path: string;
    caption: string | null;
    sort_order: number;
}
