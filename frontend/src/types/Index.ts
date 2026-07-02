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
    id: string
    ownerId: string
    tierart: string
    rasse: string
    charakterTags: string[]
    startDate: string
    endDate: string
    ort: string
    imageUrl?: string
    status: "OPEN" | "MATCHED"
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