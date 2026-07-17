import type { UserRole, ReviewResponse } from "../types/Index";

export const BASE_URL = "http://localhost:8080/api";


export async function getData<T>(path: string): Promise<T> {
  const token = localStorage.getItem("token");

  const response = await fetch(`${BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(token ? { "Authorization": `Bearer ${token}` } : {})
    }
  })
  if (!response.ok) {
    throw new Error(`API-Fehler: ${response.status} ${response.statusText}`)
  }
  return response.json()
}

export async function postData<T>(path: string, body: unknown): Promise<T> {

  const response = await fetch(`${BASE_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  })
  if (!response.ok) {
    throw new Error(`API-Fehler:${response.status}${response.statusText}`)
  }
  return response.json()
}

export async function deleteData(path: string): Promise<void> {
  const token = localStorage.getItem("token");

  const response = await fetch(`${BASE_URL}${path}`, {
    method: "DELETE",
    headers: {
      ...(token ? { "Authorization": `Bearer ${token}` } : {})
    }
  })
  if (!response.ok) {
    throw new Error(`API-Fehler: ${response.status} ${response.statusText}`)
  }
}

export async function fetchBreedsByPetType(petTypeId: number): Promise<{breedId: number, name: string}[]> {
    try {
        return await getData<{breedId: number, name: string}[]>(`/breed/pettype/${petTypeId}`);
    } catch {
        return [];
    }
}

interface BackendUserResponse {
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  profilePicture: string | null;
  userRole: "USER" | "ADMIN"
};

export async function fetchAllUsers() {
  const daten = await getData<BackendUserResponse[]>("/user");

  return daten.map(u => ({
    id: String(u.userId),
    name: `${u.firstName} ${u.lastName}`,
    username: u.username,
    firstName: u.firstName,
    lastName: u.lastName,
    email: u.email,
    role: u.userRole as UserRole,
    status: "ACTIVE" as const
  }))
}

export function deleteUserById(userId: string) {
  return deleteData(`/user/${userId}`)
}

export interface BackendListingResponse {
  listingId: number;
  petName: string;
  startDate: string;
  endDate: string;
  createDate: string;
   district: {
        districtId: number;
        number: number;
        name: string;
    };
  active: boolean;
  closed: boolean;
  image: string | null;
  customBreed: string | null;
  traitList: { traitID: number, name: string }[];
  owner: {
    userId: number;
    firstName: string;
    lastName: string;
    email: string;
    username: string;
    userRole: string;
    reviewCount: number;
    averageRating: number;
  };
  petType: {
    petTypeId: number;
    type: string;
  };
  breed: {
    breedId: number;
    name: string;
  } | null;
}

export async function fetchAllListings(): Promise<BackendListingResponse[]> {
  try {
    const daten = await getData<BackendListingResponse[]>("/listing");
    return daten;
  } catch {
    return [];
  }
}

export interface CreateReviewPayload {
  authorId: number;
  recipientId: number;
  rating: number;
  comment: string;
}

// Wirft eine Error mit der sprechenden Nachricht aus dem GlobalExceptionHandler
// (z.B. "Du hast diesen User bereits bewertet" statt nur "409 Conflict")
export async function createReview(payload: CreateReviewPayload) {
  const token = localStorage.getItem("token");

  const response = await fetch(`${BASE_URL}/reviews`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { "Authorization": `Bearer ${token}` } : {})
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const problem = await response.json().catch(() => null);
    throw new Error(problem?.detail ?? "Bewertung konnte nicht gespeichert werden.");
  }

  return response.json();
}

export function fetchReviewsForUser(userId: number) {
  return getData<ReviewResponse[]>(`/reviews/user/${userId}`);
}

export interface PublicUserResponse {
  userId: number;
  firstName: string;
  lastName: string;
  username: string;
  profilePicture: string | null;
  userRole: string;
  reviewCount: number;
  averageRating: number;
}

export function fetchUserById(userId: number) {
  return getData<PublicUserResponse>(`/users/${userId}`);
}