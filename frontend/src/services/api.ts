import type { UserRole } from "../types/Index";

export const BASE_URL = "http://localhost:8080/api";


export async function getData<T>(path: string): Promise<T> {
  const token = localStorage.getItem("token");

  const response = await fetch(`${BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(token ? { "Authorization": `Bearer ${token}` } : {})
    }
  })
  if (!response.ok){
    throw new Error(`API-Fehler: ${response.status} ${response.statusText}`)
  }
  return response.json()
}
  
export async function postData<T>(path: string, body: unknown): Promise<T> {
  
  const response = await fetch(`${BASE_URL}${path}`,{
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(body)
  })
  if(!response.ok){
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

export async function fetchBreeds(tierart: string): Promise<string[]> {
  try {
    const daten = await getData<{name: string}[]>(`/breed?tierart=${tierart}`)
    return daten.map(b => b.name)
  } catch {
    return []
  }
}
interface BackendUserResonse{
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  profilePicture: string | null;
  userRole: "USER" | "ADMIN"
};

export async function fetchAllUsers(){
  const daten = await getData<BackendUserResonse[]>("/user");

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

export function deleteUserById(userId: string){
  return deleteData(`/user/${userId}`)
}

interface BackendListingResponse{
  listingId: number;
  startDate: string;
  endDate: string;
  createDate: string;
  location: string;
  isActive: boolean;
  isClosed: boolean;
  image: string | null;
  owner:{
    userId: number;
    firstName: string;
    lastName: string;
    email: string;
    userRole: string;
  };
  petType:{
    petTypeId: number;
    type: string;
  };
}

export async function fetchAllListings(): Promise<BackendListingResponse[]> {
  try {
    const daten = await getData<BackendListingResponse[]>("/listing");
    return daten;
  } catch {
    return [];
  }
}