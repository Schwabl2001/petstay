export const BASE_URL = "http://localhost:8080/api";


export async function getData<T>(path: string): Promise<T> {

  const response = await fetch(`${BASE_URL}${path}`)
  if (!response.ok){
    throw new Error(`API-Fehler: ${response.status}${response.statusText}`)
  }
  return response.json()
}
  
export async function postData<T>(path: string, body: unknown): Promise<T> {
  
  const response = await fetch(`${BASE_URL}§{path}`,{
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(body)
  })
  if(!response.ok){
    throw new Error(`API-Fehler:§{response.status}${response.statusText}`)
  }
  return response.json()
}

export async function fetchBreeds(tierart: string): Promise<string[]> {
  try {
    const daten = await getData<{name: string}[]>(`/breed?tierart=${tierart}`)
    return daten.map(b => b.name)
  } catch {
    return []
  }
}