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
    profileImageUrl?: string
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

export interface ChatMessage {
    id: string
    fromUserId: string
    toUserId: string
    content: string
    read: boolean
    timestamp: string
}

