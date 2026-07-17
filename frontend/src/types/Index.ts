import type { BackendListingResponse } from "../services/api";
export type Listing = BackendListingResponse;

export type UserRole = "USER" | "ADMIN"

export interface User {
    id: string
    name: string
    username: string
    firstName: string
    lastName: string
    email: string
    role: UserRole
    profilePicture?: string;
    status?: "ACTIVE" | "BLOCKED"
}

export interface Booking {
    id: string
    bookingId: string
    fromUserId: string
    toUserId: string
    stars: number
    comment?: string
}

export interface BookingRequest {
    bookingRequestId: number;
    startDate: string;
    endDate: string;
    timestamp: string;
    bookingStatus: string;
    requester: {
        userId: number;
        firstName: string;
        lastName: string;
        username: string;
        email: string;
        reviewCount: number;
        averageRating: number;
    };
    listing: {
        listingId: number;
        petName: string;
        district: {
        districtId: number;
        number: number;
        name: string;
    };
        image: string | null;
        traitList: { traitID: number, name: string }[];  
        breed: {
            breedId: number;
            name: string;
        } | null;
        customBreed: string | null;
        petType: {
            type: string;
        };
        owner: {
            userId: number;
            username: string;
            reviewCount: number;
            averageRating: number;
        };
    };
}

export interface ChatMessage {
    id: string
    fromUserId: string
    toUserId: string
    content: string
    read: boolean
    timestamp: string
}

export interface ReviewResponse {
    reviewId: number;
    authorId: number;
    authorName: string;
    recipientId: number;
    rating: number;
    comment: string;
    timestamp: string;
}

export interface District {
    districtId: number;
    number: number;
    name: string;
}