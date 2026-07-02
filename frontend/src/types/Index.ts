export type UserRole="Tierbesitzer" | "Tiersitter" | "ADMIN"

export interface User {
    id: string
    name: string
    email: string
    role: UserRole
    profilelmageUrl?: string
    status?: "ACTIVE" | "BLOCKED"
}

export interface Listing {
    listingId: number;
    petName: string;
    startDate: string;
    endDate: string;
    location: string;
    //breed: string;
    isActive: boolean;
    isClosed: boolean;
    image: string | null;
    //charakterTags: string[]
    owner: {
        userId: number;
        username: string;
        email: string;
    };
    petType: {
        petTypeId: number;
        type: string;
    };
}

export interface Booking {
    id: string
    bookingId: string
    fromUserId: string
    toUserId: string
    stars: number
    comment?: string
}

export interface ChatMessage {
    id: string
    fromUserId: string
    toUserId: string
    content: string
    read: boolean
    timestamp: string
}

