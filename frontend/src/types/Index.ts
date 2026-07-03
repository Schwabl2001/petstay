export type UserRole = "USER" | "ADMIN"

export interface User {
    id: string
    name: string
    username: string
    firstName: string
    lastName: string
    email: string
    role: UserRole
    profileImageUrl?: string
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
    petDescription: string;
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

